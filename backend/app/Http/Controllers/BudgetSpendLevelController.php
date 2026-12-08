<?php

namespace App\Http\Controllers;

use App\Models\BudgetSpendLevel;
use App\Http\Requests\StoreBudgetSpendLevelRequest;
use App\Http\Requests\UpdateBudgetSpendLevelRequest;
use Illuminate\Http\JsonResponse;

class BudgetSpendLevelController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): JsonResponse
    {
        return response()->json(BudgetSpendLevel::orderBy('name')->get());
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreBudgetSpendLevelRequest $request): JsonResponse
    {
        $budget_level = BudgetSpendLevel::create($request->validated());

        return response()->json([
            'message' => 'Budget Level created successfully.',
            'data'    => $budget_level
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(BudgetSpendLevel $budgetSpendLevel)
    {
        return response()->json($budgetSpendLevel);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateBudgetSpendLevelRequest $request, BudgetSpendLevel $budgetSpendLevel): JsonResponse
    {
        $budgetSpendLevel->update($request->validated());

        return response()->json([
            'message' => 'Budget Spend Level details updated successfully.',
            'data' => $budgetSpendLevel,
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(BudgetSpendLevel $budgetSpendLevel)
    {
        $budgetSpendLevel->delete();

        return response()->json(null, 204);
    }
}
