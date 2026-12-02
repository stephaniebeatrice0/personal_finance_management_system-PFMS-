<?php

namespace App\Http\Controllers;

use App\Models\Recurrence;
use App\Http\Requests\StoreRecurrencesRequest;
use App\Http\Requests\UpdateRecurrencesRequest;
use Illuminate\Http\JsonResponse;

class RecurrencesController extends Controller
{

    public function index(): JsonResponse
    {
        return response()->json(Recurrence::orderBy('name')->get());
    }

    public function store(StoreRecurrencesRequest $request): JsonResponse
    {
        $recurrence = Recurrence::create($request->validated());

        return response()->json([
            'message' => 'Recurrence Type created successfully.',
            'data'    => $recurrence
        ], 201);
    }

    public function show(Recurrence $recurrence)
    {
        return response()->json($recurrence);
    }

    public function update(UpdateRecurrencesRequest $request, Recurrence $recurrence): JsonResponse
    {
        $recurrence->update($request->validated());

        return response()->json([
            'message' => 'Recurrence details updated successfully.',
            'data' => $recurrence,
        ]);
    }

    public function destroy(Recurrence $recurrence)
    {
        $recurrence->delete();

        return response()->json(null, 204);
    }
}
