<?php

namespace App\Http\Controllers;

use App\Models\Currency;
use App\Http\Requests\StoreCurrenciesRequest;
use App\Http\Requests\UpdateCurrenciesRequest;
use Illuminate\Http\JsonResponse;

class CurrenciesController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): JsonResponse
    {
        return response()->json(
            Currency::where('is_enabled', 1)->orderBy('name')->get()
        );
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreCurrenciesRequest $request): JsonResponse
    {
        $currency = Currency::create(
            array_merge($request->validated(), ['created_by' => $request->user()->id])
        );

        return response()->json($currency, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Currency $currency): JsonResponse
    {
        return response()->json($currency);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateCurrenciesRequest $request, Currency $currency): JsonResponse
    {
        $currency->update(
            array_merge($request->validated(), ['altered_by' => $request->user()->id])
        );

        return response()->json($currency->fresh());
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Currency $currency): JsonResponse
    {
        $currency->delete();

        return response()->json(null, 204);
    }
}
