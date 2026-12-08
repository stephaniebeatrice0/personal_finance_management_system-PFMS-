<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\BudgetController;
use App\Http\Controllers\BudgetScopeController;
use App\Http\Controllers\BudgetSpendLevelController;
use App\Http\Controllers\CurrenciesController;
use App\Http\Controllers\MoneyTransactionsController;
use App\Http\Controllers\RecurrencesController;
use App\Http\Controllers\TransactionCategoriesController;
use App\Http\Controllers\TransactionTypesController;
use App\Http\Controllers\UsersController;

//Public
Route::post('login', [AuthController::class, 'login'])->middleware('throttle:5,1');
Route::post('/register', [AuthController::class, 'register'])->middleware('throttle:5,1');

// Authenticated
Route::middleware('auth:sanctum')->group(function () {

    // Auth
    Route::get('me', [AuthController::class, 'me']);
    Route::post('logout', [AuthController::class, 'logout']);

    // Users
    Route::apiResource('users', UsersController::class);

    // Transactions
    Route::apiResource('transaction-types', TransactionTypesController::class);
    Route::apiResource('transaction-categories', TransactionCategoriesController::class);
    Route::apiResource('transactions', MoneyTransactionsController::class);
    Route::apiResource('currencies', CurrenciesController::class);
    Route::apiResource('recurrences', RecurrencesController::class);
    Route::apiResource('budgets', BudgetController::class);
    Route::apiResource('budget-spend-level', BudgetSpendLevelController::class);
    Route::apiResource('budget-scope', BudgetScopeController::class);
});
