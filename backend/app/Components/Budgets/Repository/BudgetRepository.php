<?php

namespace App\Components\Budgets\Repositories;

use App\Models\Budget;
use App\Models\BudgetScope;
use App\Models\Recurrence;
use App\Models\TransactionCategory;
use Carbon\Carbon;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class BudgetRepository
{
    public const RELATIONS = ['category', 'scope', 'periodType', 'allocations.category'];

    public function list(int $userId, string $scope): Collection
    {
        $query = Budget::ownedBy($userId)
            ->ofScope(ucfirst($scope))
            ->with(self::RELATIONS)
            ->orderByDesc('start_date');

        if (strtolower($scope) === 'category') {
            $query->whereNull('parent_id'); // standalone category budgets only
        }

        return $query->get();
    }

    /** Recurrences a budget may use, in display order. */
    public function periodOptions(): Collection
    {
        $order = array_flip(Budget::PERIODS);

        return Recurrence::all()
            ->map(fn($r) => ['id' => $r->id, 'key' => Str::slug($r->name, '_'), 'name' => $r->name])
            ->filter(fn($r) => isset($order[$r['key']]))
            ->sortBy(fn($r) => $order[$r['key']])
            ->values();
    }

    public function create(int $actorId, array $data): Budget
    {
        return DB::transaction(function () use ($actorId, $data) {
            $allocations = $data['allocations'] ?? null;
            $scope       = $data['scope'] ?? 'overall';
            unset($data['allocations'], $data['scope']);

            $data['scope_id'] = $this->scopeId($scope);
            $data = $this->inheritPeriod($data);

            $budget = Budget::create($this->normalise($data) + [
                'user_id'    => $actorId,
                'created_by' => $actorId,
            ]);

            if ($budget->isOverall() && $allocations) {
                $this->syncAllocations($budget, $allocations, $actorId);
            }

            return $budget->load(self::RELATIONS);
        });
    }

    public function update(Budget $budget, array $data, int $actorId): Budget
    {
        return DB::transaction(function () use ($budget, $data, $actorId) {
            $allocations = $data['allocations'] ?? null;
            unset($data['allocations'], $data['scope']); // scope is immutable

            $data = $this->inheritPeriod($data + ['parent_id' => $budget->parent_id]);
            $budget->update($this->normalise($data) + ['updated_by' => $actorId]);

            if ($budget->isOverall()) {
                // keep category budgets on the same period as their overall budget
                $budget->allocations()->update($this->periodOf($budget));

                if ($allocations !== null) {
                    $this->syncAllocations($budget, $allocations, $actorId);
                }
            }

            return $budget->fresh(self::RELATIONS);
        });
    }

    public function syncAllocations(Budget $overall, array $rows, int $actorId): void
    {
        $names = TransactionCategory::whereIn('id', collect($rows)->pluck('trans_category_id'))
            ->pluck('name', 'id');
        $categoryScopeId = $this->scopeId('category');

        $keep = [];
        foreach ($rows as $row) {
            $child = Budget::firstOrNew([
                'parent_id'         => $overall->id,
                'trans_category_id' => $row['trans_category_id'],
            ]);

            $child->fill([
                'user_id'  => $overall->user_id,
                'scope_id' => $categoryScopeId,
                'name'     => $names[$row['trans_category_id']] ?? 'Category budget',
                'amount'   => $row['amount'],
            ] + $this->periodOf($overall));

            $child->exists ? $child->updated_by = $actorId : $child->created_by = $actorId;
            $child->save();

            $keep[] = $child->id;
        }

        $overall->allocations()->whereNotIn('id', $keep)->delete();
        $overall->unsetRelation('allocations');
    }

    public function delete(Budget $budget): void
    {
        $budget->delete(); // category budgets cascade
    }

    public function scopeId(string $scope): int
    {
        return BudgetScope::where('name', ucfirst($scope))->firstOrFail()->id;
    }

    /* ---------- internals ---------- */

    private function periodOf(Budget $b): array
    {
        return [
            'period_type_id'  => $b->period_type_id,
            'start_date'      => $b->start_date->toDateString(),
            'end_date'        => $b->end_date?->toDateString(),
            'duration_months' => $b->duration_months,
        ];
    }

    private function inheritPeriod(array $data): array
    {
        if (empty($data['parent_id'])) return $data;

        return array_merge($data, $this->periodOf(Budget::findOrFail($data['parent_id'])));
    }

    private function normalise(array $d): array
    {
        $key   = Budget::periodKeyFor((int) $d['period_type_id']);
        $start = Carbon::parse($d['start_date'])->startOfDay();
        $d['start_date'] = $start->toDateString();

        if ($key === 'custom') {
            if (!empty($d['duration_months'])) {
                $d['end_date'] = $start->copy()->addMonthsNoOverflow((int) $d['duration_months'])->subDay()->toDateString();
            }
        } else {
            $d['duration_months'] = null;
            if ($key === 'one_time' && empty($d['end_date'])) {
                $d['end_date'] = $start->copy()->endOfMonth()->toDateString();
            }
        }

        $d['end_date'] = $d['end_date'] ?? null;

        return $d;
    }
}
