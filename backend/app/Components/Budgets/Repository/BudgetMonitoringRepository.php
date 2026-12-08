<?php

namespace App\Components\Budgets\Repositories;

use App\Models\Budget;
use App\Models\BudgetScope;
use App\Models\ParBudgetScope;
use Carbon\Carbon;
use Carbon\CarbonInterface;
use Carbon\CarbonPeriod;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;

class BudgetMonitoringRepository
{
    public function __construct(private BudgetAlertRepository $alerts) {}

    public function currentOverall(int $userId): ?Budget
    {
        $all = Budget::ownedBy($userId)->ofScope(BudgetScope::OVERALL)->with('periodType')->get();

        return $all->first(fn($b) => $b->periodStatus() === 'active')
            ?? $all->sortByDesc('start_date')->first();
    }

    public function overview(Budget $budget, ?CarbonInterface $today = null): array
    {
        $today = Carbon::instance($today ?? now())->startOfDay();
        [$start, $end] = $budget->window($today);
        $budget->load('allocations.category', 'periodType');

        $byCategory = $this->spendByCategory($budget->user_id, $start, $end);
        $totalSpent = (float) $byCategory->sum();
        $win        = $this->windowStats($start, $end, $today);

        $overall = $this->metrics((float) $budget->amount, $totalSpent, $win);

        $categories = $budget->allocations->map(
            fn(Budget $c) =>
            $this->metrics((float) $c->amount, (float) ($byCategory[$c->trans_category_id] ?? 0), $win) + [
                'budget_id'         => $c->id,
                'trans_category_id' => $c->trans_category_id,
                'category_name'     => $c->category?->name ?? $c->name,
            ]
        )->sortByDesc('percent_used')->values();

        $budgetedSpend = $byCategory->only($budget->allocations->pluck('trans_category_id')->all())->sum();

        return [
            'budget' => [
                'id' => $budget->id,
                'name' => $budget->name,
                'period_type' => $budget->period_key,
                'amount' => (float) $budget->amount,
            ],
            'window'           => ['start' => $start->toDateString(), 'end' => $end->toDateString()] + $win,
            'overall'          => $overall,
            'categories'       => $categories,
            'unbudgeted_spend' => round($totalSpent - $budgetedSpend, 2),
            'allocation'       => $budget->allocationSummary(),
            'series'           => $this->series($budget, $start, $end, $today, $win),
            'alerts'           => $this->evaluateAlerts($budget, $start, $overall, $categories),
        ];
    }

    /* ---------- calculations ---------- */

    private function windowStats(Carbon $start, Carbon $end, Carbon $today): array
    {
        $total   = (int) $start->diffInDays($end) + 1;
        $elapsed = $today->lt($start) ? 0 : min($total, (int) $start->diffInDays($today) + 1);

        return ['total_days' => $total, 'elapsed_days' => $elapsed, 'remaining_days' => max(0, $total - $elapsed)];
    }

    private function metrics(float $amount, float $spent, array $win): array
    {
        $total         = max(1, $win['total_days']);
        $elapsed       = $win['elapsed_days'];
        $remainingDays = $win['remaining_days'];

        $percent   = $amount > 0 ? $spent / $amount * 100 : 0;
        $planned   = $amount / $total;
        $actual    = $elapsed > 0 ? $spent / $elapsed : 0;
        $projected = $remainingDays === 0 ? $spent : $actual * $total;
        $expected  = $planned * $elapsed;

        $status = $percent >= config('budget.exceeded_threshold') ? 'exceeded'
            : ($percent >= config('budget.warning_threshold') ? 'warning' : 'safe');

        return [
            'amount'             => round($amount, 2),
            'spent'              => round($spent, 2),
            'remaining'          => round($amount - $spent, 2),
            'percent_used'       => round($percent, 1),
            'planned_daily_rate' => round($planned, 2),      // proposed spending rate
            'actual_daily_rate'  => round($actual, 2),       // actual spending rate
            'expected_to_date'   => round($expected, 2),
            'pace'               => $spent > $expected * 1.1 ? 'over' : ($spent < $expected * 0.9 ? 'under' : 'on_track'),
            'safe_daily_spend'   => $remainingDays > 0 ? round(max(0, $amount - $spent) / $remainingDays, 2) : 0,
            'projected_spend'    => round($projected, 2),
            'projected_percent'  => $amount > 0 ? round($projected / $amount * 100, 1) : 0,
            'projected_overrun'  => round(max(0, $projected - $amount), 2),
            'status'             => $status,
        ];
    }

    /* ---------- transaction queries ---------- */

    private function baseQuery(int $userId, Carbon $start, Carbon $end)
    {
        $t = config('budget.transactions');

        return DB::table($t['table'])
            ->where($t['user_column'], $userId)
            ->where($t['type_column'], $t['expense_value'])
            ->whereDate($t['date_column'], '>=', $start->toDateString())
            ->whereDate($t['date_column'], '<=', $end->toDateString());
    }

    private function spendByCategory(int $userId, Carbon $start, Carbon $end): Collection
    {
        $t = config('budget.transactions');

        return $this->baseQuery($userId, $start, $end)
            ->selectRaw("{$t['category_column']} as category_id, SUM({$t['amount_column']}) as total")
            ->groupBy($t['category_column'])
            ->pluck('total', 'category_id')
            ->map(fn($v) => (float) $v);
    }

    /** Cumulative planned vs actual spend per day, for the chart. */
    private function series(Budget $budget, Carbon $start, Carbon $end, Carbon $today, array $win): array
    {
        $t = config('budget.transactions');

        $daily = $this->baseQuery($budget->user_id, $start, $end)
            ->selectRaw("DATE({$t['date_column']}) as d, SUM({$t['amount_column']}) as total")
            ->groupBy('d')->pluck('total', 'd');

        $planned = (float) $budget->amount / max(1, $win['total_days']);
        $running = 0.0;
        $out = [];

        foreach (CarbonPeriod::create($start, $end) as $i => $day) {
            $key = $day->toDateString();
            $running += (float) ($daily[$key] ?? 0);
            $out[] = [
                'date'    => $key,
                'planned' => round($planned * ($i + 1), 2),
                'actual'  => $day->gt($today) ? null : round($running, 2),
            ];
        }

        return $out;
    }

    /** Builds live alerts and records each one once per period as a notification. */
    private function evaluateAlerts(Budget $overall, Carbon $start, array $overallMetrics, Collection $categories): array
    {
        $alerts = [];

        $check = function (int $budgetId, string $label, array $m) use (&$alerts, $overall, $start) {
            $level = match (true) {
                $m['status'] === 'exceeded'                    => 'exceeded',
                $m['status'] === 'warning'                     => 'warning',
                $m['projected_overrun'] > 0 && $m['spent'] > 0 => 'projected',
                default                                        => null,
            };
            if (!$level) return;

            $message = match ($level) {
                'exceeded'  => "{$label} has exceeded its budget by " . number_format(abs($m['remaining'])) . ".",
                'warning'   => "{$label} has used {$m['percent_used']}% of its budget.",
                'projected' => "At the current pace, {$label} will exceed its budget by " . number_format($m['projected_overrun']) . ".",
            };

            $this->alerts->record($overall, $budgetId, $start, $level, $message);

            $alerts[] = ['budget_id' => $budgetId, 'label' => $label, 'level' => $level, 'message' => $message];
        };

        $check($overall->id, 'Overall budget', $overallMetrics);
        foreach ($categories as $c) {
            $check($c['budget_id'], $c['category_name'], $c);
        }

        return $alerts;
    }
}
