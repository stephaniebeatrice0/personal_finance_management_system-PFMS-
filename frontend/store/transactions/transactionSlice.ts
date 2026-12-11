import { createSlice } from "@reduxjs/toolkit";
import {
  getMoneyTransactions,
  addTransaction,
  editTransaction,
  deleteMoneyTransaction,
  fetchTransactionById,
} from "./thunk";

export interface Transactions {
  id: number;
  type: number;
  amount: number | string;
  category: string;
  description?: string | null;
  date: string;
}

interface TransactionState {
  transactions: Transactions[];
  transaction_object: any[] | null;
  selectedTransaction: null;
  error: any;
  isTransactionSuccess: boolean;
  isTransactionFail: boolean;
  isTransactionCreated: boolean;
  loading: boolean;
}

const initialState: TransactionState = {
  transactions: [],
  transaction_object: [],
  selectedTransaction: null,
  error: null,
  isTransactionSuccess: false,
  isTransactionFail: false,
  isTransactionCreated: false,
  loading: false,
};

const TransactionSlice = createSlice({
  name: "transactionSlice",
  initialState: initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(
        getMoneyTransactions.fulfilled,
        (state: TransactionState, action: any) => {
          const p = action.payload;
          state.transactions = Array.isArray(p) ? p : (p?.data ?? []);
          state.isTransactionSuccess = true;
          state.isTransactionFail = false;
          state.loading = false;
        },
      )

      .addCase(
        getMoneyTransactions.rejected,
        (state: TransactionState, action: any) => {
          state.error = action.payload.error || null;
          state.isTransactionSuccess = false;
          state.isTransactionFail = true;
          state.loading = false;
        },
      )
      .addCase(getMoneyTransactions.pending, (state: TransactionState) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        deleteMoneyTransaction.fulfilled,
        (state: TransactionState, action: any) => {
          state.transactions = state.transactions.filter(
            (transaction) => transaction.id !== action.payload.id,
          );
          state.isTransactionSuccess = true;
          state.loading = false;
        },
      )
      .addCase(
        deleteMoneyTransaction.rejected,
        (state: TransactionState, action: any) => {
          state.error = action.payload.error || action.error.message;
          state.isTransactionSuccess = false;
          state.loading = false;
        },
      )
      .addCase(deleteMoneyTransaction.pending, (state: TransactionState) => {
        state.loading = true;
      })
      .addCase(
        fetchTransactionById.fulfilled,
        (state: TransactionState, action: any) => {
          state.transaction_object = action.payload;
          state.selectedTransaction = action.payload;
          state.isTransactionSuccess = true;
          state.loading = false;
        },
      )
      .addCase(
        fetchTransactionById.rejected,
        (state: TransactionState, action: any) => {
          state.error = action.payload.error || action.error.message;
          state.isTransactionSuccess = false;
          state.loading = false;
        },
      )
      .addCase(fetchTransactionById.pending, (state: TransactionState) => {
        state.loading = true;
      })

      .addCase(
        addTransaction.fulfilled,
        (state: TransactionState, action: any) => {
          state.transactions = action.payload;
          state.isTransactionSuccess = true;
          state.isTransactionCreated = false;
        },
      )

      .addCase(
        addTransaction.rejected,
        (state: TransactionState, action: any) => {
          state.error = action.payload.error || null;
          state.isTransactionSuccess = false;
          state.isTransactionCreated = false;
        },
      )
      .addCase(addTransaction.pending, (state: TransactionState) => {
        state.loading = true;
        state.error = null; // Clear any previous error
      });
  },
});

export default TransactionSlice.reducer;
