import { combineReducers, configureStore } from "@reduxjs/toolkit";
import TransactionSlice from "./transactions/transactionSlice";
import CurrencySlice from "./parameters/currencies/currencySlice";
import TransactionCategorySlice from "./parameters/transaction-categories/transactionCatSlice";
import TransactionTypeSlice from "./parameters/transaction-types/transactionTypeSlice";
import budgetSpendLevelSlice from "./parameters/budget-spendlvl/budgetSpendLevelSlice";
import budgetScopeSlice from "./parameters/budget-scope/budgetScopeSlice";
import budgetSlice from "./budgets/budgetSlice";
import recurrenceSlice from "./parameters/recurrence/recurrenceSlice";

const rootReducer = combineReducers({
  transaction: TransactionSlice,
  currency: CurrencySlice,
  transactionCategory: TransactionCategorySlice,
  transactionType: TransactionTypeSlice,
  budgetSpendLevel: budgetSpendLevelSlice,
  budgetScope: budgetScopeSlice,
  budget: budgetSlice,
  recurrence: recurrenceSlice,
});

export const makeStore = () =>
  configureStore({
    reducer: rootReducer,
  });

export type RootState = ReturnType<typeof rootReducer>;
export type AppStore = ReturnType<typeof makeStore>;
export type AppDispatch = AppStore["dispatch"];
