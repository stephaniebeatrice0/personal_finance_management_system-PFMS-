<?php

namespace App\Http\Controllers;

use App\Models\BudgetScope;
use App\Http\Requests\StoreBudgetScopeRequest;
use App\Http\Requests\UpdateBudgetScopeRequest;
use Illuminate\Http\JsonResponse;

class BudgetScopeController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): JsonResponse
    {
        return response()->json(BudgetScope::orderBy('name')->get());
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreBudgetScopeRequest $request): JsonResponse
    {
        $budgetScope = BudgetScope::create($request->validated());

        return response()->json([
            'message' => 'Budget Scope created successfully.',
            'data'    => $budgetScope
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(BudgetScope $budgetScope)
    {
        return response()->json($budgetScope);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateBudgetScopeRequest $request, BudgetScope $budgetScope): JsonResponse
    {
        $budgetScope->update($request->validated());

        return response()->json([
            'message' => 'Budget Scope details updated successfully.',
            'data' => $budgetScope,
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(BudgetScope $budgetScope)
    {
        $budgetScope->delete();

        return response()->json(null, 204);
    }
}
