<?php

namespace App\Components\Budgets;

use App\Http\Controllers\Controller;
use App\Models\Budget;
use Carbon\Carbon;
use Carbon\CarbonInterface;
use Illuminate\Support\Collection;

abstract class BaseBudgetController extends Controller
{
    /** @return array{0: Carbon, 1: Carbon} current window [start, end] */
    protected function window(Budget $budget, ?CarbonInterface $today = null): array
    {
        $today = Carbon::instance($today ?? now())->startOfDay();
        $start = Carbon::instance($budget->start_date)->startOfDay();
        $end   = $budget->end_date ? Carbon::instance($budget->end_date)->startOfDay() : null;

        if ($budget->period_key === 'weekly') {
            $n  = $today->lt($start) ? 0 : (int) floor($start->diffInDays($today) / 7);
            $ws = $start->copy()->addDays($n * 7);
            $we = $ws->copy()->addDays(6);
        } elseif ($budget->period_key === 'monthly') {
            $n = $today->lt($start) ? 0 : max(0, (int) $start->diffInMonths($today));
            while ($start->copy()->addMonthsNoOverflow($n + 1)->lte($today)) $n++;
            while ($n > 0 && $start->copy()->addMonthsNoOverflow($n)->gt($today)) $n--;
            $ws = $start->copy()->addMonthsNoOverflow($n);
            $we = $start->copy()->addMonthsNoOverflow($n + 1)->subDay();
        } else { // one_time | custom
            $ws = $start;
            $we = $end ?? $start->copy()->endOfMonth()->startOfDay();
        }

        if ($end && $we->gt($end)) {
            $we = $end->copy();
        }

        return [$ws, $we];
    }

    /** upcoming | active | expired */
    protected function periodStatus(Budget $budget, ?CarbonInterface $today = null): string
    {
        $today = Carbon::instance($today ?? now())->startOfDay();
        if ($today->lt($budget->start_date)) return 'upcoming';

        [, $we] = $this->window($budget, $today);

        return $today->gt($we) ? 'expired' : 'active';
    }

    /** Sum of category budgets vs the overall budget (compared in cents). */
    protected function allocationSummary(Budget $overall): array
    {
        $overall->loadMissing('allocations');

        $budgeted  = (int) round((float) $overall->amount * 100);
        $allocated = (int) round($overall->allocations->sum(fn($a) => (float) $a->amount) * 100);

        return [
            'budget_amount'     => $budgeted / 100,
            'allocated_total'   => $allocated / 100,
            'difference'        => ($budgeted - $allocated) / 100,   // negative = over-allocated
            'percent_allocated' => $budgeted > 0 ? round($allocated / $budgeted * 100, 1) : 0,
            'status'            => match ($allocated <=> $budgeted) {
                -1 => 'within',
                0  => 'equal',
                1  => 'exceeding',
            },
        ];
    }

    /** Attaches the calculated fields BudgetResource reads (nothing here is persisted). */
    protected function present(Budget $budget): Budget
    {
        [$ws, $we] = $this->window($budget);

        $budget->setAttribute('current_window', ['start' => $ws->toDateString(), 'end' => $we->toDateString()]);
        $budget->setAttribute('status', $this->periodStatus($budget));

        if ($budget->relationLoaded('allocations')) {
            $budget->allocations->each(fn(Budget $child) => $this->present($child));

            if ($budget->isOverall()) {
                $budget->setAttribute('allocation_summary', $this->allocationSummary($budget));
            }
        }

        return $budget;
    }

    protected function presentMany(iterable $budgets): Collection
    {
        return collect($budgets)->each(fn(Budget $b) => $this->present($b));
    }
}
