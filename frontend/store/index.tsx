import { combineReducers, configureStore } from "@reduxjs/toolkit";
import TransactionSlice from "./transactions/transactionSlice";

const rootReducer = combineReducers({
  transaction: TransactionSlice,
});

export const makeStore = () =>
  configureStore({
    reducer: rootReducer,
  });

export type RootState = ReturnType<typeof rootReducer>;
export type AppStore = ReturnType<typeof makeStore>;
export type AppDispatch = AppStore["dispatch"];
