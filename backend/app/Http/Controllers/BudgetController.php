<?php

namespace App\Http\Controllers;

use App\Components\Budgets\BaseBudgetController;
use App\Models\Budget;
use App\Http\Requests\StoreBudgetRequest;
use App\Http\Requests\UpdateBudgetRequest;
use App\Components\Budgets\Repositories\BudgetRepository;
use App\Components\Budgets\Requests\SyncAllocationsRequest as RequestsSyncAllocationsRequest;
use App\Http\Requests\SyncAllocationsRequest;
use App\Components\Budgets\Resources\BudgetResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class BudgetController extends BaseBudgetController
{
    public function __construct(private BudgetRepository $budgets) {}

    public function options(): JsonResponse
    {
        return response()->json(['data' => ['recurrences' => $this->budgets->periodOptions()]]);
    }

    public function index(Request $request)
    {
        return BudgetResource::collection(
            $this->presentMany($this->budgets->list($request->user()->id, $request->query('scope', 'overall')))
        );
    }

    public function store(StoreBudgetRequest $request): JsonResponse
    {
        $budget = $this->budgets->create($request->user()->id, $request->validated());

        return (new BudgetResource($this->present($budget)))->response()->setStatusCode(201);
    }

    public function show(Request $request, Budget $budget): BudgetResource
    {
        $this->owned($request, $budget);

        return new BudgetResource($this->present($budget->load(BudgetRepository::RELATIONS)));
    }

    public function update(UpdateBudgetRequest $request, Budget $budget): BudgetResource
    {
        return new BudgetResource(
            $this->present($this->budgets->update($budget, $request->validated(), $request->user()->id))
        );
    }
    public function destroy(Request $request, Budget $budget): JsonResponse
    {
        $this->owned($request, $budget);
        $this->budgets->delete($budget);

        return response()->json(['message' => 'Budget deleted.']);
    }

    public function allocation(Request $request, Budget $budget): JsonResponse
    {
        $this->owned($request, $budget);
        abort_unless($budget->isOverall(), 422, 'Only overall budgets have allocations.');

        return response()->json(['data' => $this->allocationSummary($budget)]);
    }

    public function syncAllocations(RequestsSyncAllocationsRequest $request, Budget $budget): BudgetResource
    {
        $this->owned($request, $budget);
        abort_unless($budget->isOverall(), 422, 'Only overall budgets have allocations.');

        $this->budgets->syncAllocations($budget, $request->validated()['allocations'], $request->user()->id);

        return new BudgetResource($this->present($budget->load(BudgetRepository::RELATIONS)));
    }

    private function owned(Request $request, Budget $budget): void
    {
        abort_unless($budget->isOwnedBy($request->user()), 404);
    }
}
