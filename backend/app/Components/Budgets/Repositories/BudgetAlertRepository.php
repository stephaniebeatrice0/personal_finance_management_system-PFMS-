<?php

namespace App\Components\Budgets\Repositories;

use App\Models\Budget;
use App\Models\BudgetAlert;
use App\Models\BudgetSpendLevel;
use App\Models\ParBudgetAlertLevel;
use Carbon\CarbonInterface;
use Illuminate\Support\Collection;

class BudgetAlertRepository
{
    public function latestFor(int $userId, int $limit = 30): Collection
    {
        return BudgetAlert::where('user_id', $userId)
            ->with(['budget:id,name', 'alertLevel'])
            ->orderByRaw('read_at is null desc')
            ->latest()
            ->limit($limit)
            ->get();
    }

    /** Records an alert once per budget, period and level. */
    public function record(Budget $overall, int $budgetId, CarbonInterface $windowStart, string $level, string $message): void
    {
        $levelId = BudgetSpendLevel::where('name', ucfirst($level))->firstOrFail()->id;

        BudgetAlert::firstOrCreate(
            [
                'budget_id'      => $budgetId,
                'window_start'   => $windowStart->toDateString(),
                'alert_level_id' => $levelId,
            ],
            ['user_id' => $overall->user_id, 'message' => $message]
        );
    }

    public function markRead(BudgetAlert $alert): BudgetAlert
    {
        $alert->update(['read_at' => now()]);

        return $alert->load('alertLevel');
    }

    public function markAllRead(int $userId): void
    {
        BudgetAlert::where('user_id', $userId)->whereNull('read_at')->update(['read_at' => now()]);
    }
}
