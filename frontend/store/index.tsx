import { combineReducers, configureStore } from "@reduxjs/toolkit";
import TransactionSlice from "./transactions/transactionSlice";
import CurrencySlice from "./parameters/currencies/currencySlice";
import TransactionCategorySlice from "./parameters/transaction-categories/transactionCatSlice";
import TransactionTypeSlice from "./parameters/transaction-types/transactionTypeSlice";

const rootReducer = combineReducers({
  transaction: TransactionSlice,
  currency: CurrencySlice,
  transactionCategory: TransactionCategorySlice,
  transactionType: TransactionTypeSlice,
});

export const makeStore = () =>
  configureStore({
    reducer: rootReducer,
  });

export type RootState = ReturnType<typeof rootReducer>;
export type AppStore = ReturnType<typeof makeStore>;
export type AppDispatch = AppStore["dispatch"];
