import { createSlice } from "@reduxjs/toolkit";
import {
  getTransactionTypes,
  createTransactionType,
  updateTransactionType,
  removeTransactionType,
  fetchTransactionTypeById,
} from "./thunk";

export interface TransactionType {
  id: number;
  name: string;
  description?: string | null;
}

interface TransactionTypeState {
  transactionTypes: TransactionType[];
  transactionType_object: any[] | null;
  selectedTransactionType: null;
  error: any;
  isTransactionTypeSuccess: boolean;
  isTransactionTypeFail: boolean;
  isTransactionTypeCreated: boolean;
  loading: boolean;
}

const initialState: TransactionTypeState = {
  transactionTypes: [],
  transactionType_object: [],
  selectedTransactionType: null,
  error: null,
  isTransactionTypeSuccess: false,
  isTransactionTypeFail: false,
  isTransactionTypeCreated: false,
  loading: false,
};

const TransactionTypeSlice = createSlice({
  name: "transactionTypeSlice",
  initialState: initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch all
      .addCase(
        getTransactionTypes.fulfilled,
        (state: TransactionTypeState, action: any) => {
          state.transactionTypes = action.payload;
          state.isTransactionTypeSuccess = true;
          state.isTransactionTypeFail = false;
          state.loading = false;
        },
      )
      .addCase(
        getTransactionTypes.rejected,
        (state: TransactionTypeState, action: any) => {
          state.error = action.payload?.error || action.error?.message || null;
          state.isTransactionTypeSuccess = false;
          state.isTransactionTypeFail = true;
          state.loading = false;
        },
      )
      .addCase(getTransactionTypes.pending, (state: TransactionTypeState) => {
        state.loading = true;
        state.error = null;
      })

      // Delete
      .addCase(
        removeTransactionType.fulfilled,
        (state: TransactionTypeState, action: any) => {
          state.transactionTypes = state.transactionTypes.filter(
            (item) => item.id !== action.payload.id,
          );
          state.isTransactionTypeSuccess = true;
          state.loading = false;
        },
      )
      .addCase(
        removeTransactionType.rejected,
        (state: TransactionTypeState, action: any) => {
          state.error = action.payload?.error || action.error?.message || null;
          state.isTransactionTypeSuccess = false;
          state.loading = false;
        },
      )
      .addCase(removeTransactionType.pending, (state: TransactionTypeState) => {
        state.loading = true;
      })

      // Fetch by id
      .addCase(
        fetchTransactionTypeById.fulfilled,
        (state: TransactionTypeState, action: any) => {
          state.transactionType_object = action.payload;
          state.selectedTransactionType = action.payload;
          state.isTransactionTypeSuccess = true;
          state.loading = false;
        },
      )
      .addCase(
        fetchTransactionTypeById.rejected,
        (state: TransactionTypeState, action: any) => {
          state.error = action.payload?.error || action.error?.message || null;
          state.isTransactionTypeSuccess = false;
          state.loading = false;
        },
      )
      .addCase(
        fetchTransactionTypeById.pending,
        (state: TransactionTypeState) => {
          state.loading = true;
        },
      )

      // Create
      .addCase(
        createTransactionType.fulfilled,
        (state: TransactionTypeState, action: any) => {
          state.transactionTypes = action.payload;
          state.isTransactionTypeSuccess = true;
          state.isTransactionTypeCreated = true;
          state.loading = false;
        },
      )
      .addCase(
        createTransactionType.rejected,
        (state: TransactionTypeState, action: any) => {
          state.error = action.payload?.error || action.error?.message || null;
          state.isTransactionTypeSuccess = false;
          state.isTransactionTypeCreated = false;
          state.loading = false;
        },
      )
      .addCase(createTransactionType.pending, (state: TransactionTypeState) => {
        state.loading = true;
        state.error = null; // Clear any previous error
      })

      // Update
      .addCase(
        updateTransactionType.fulfilled,
        (state: TransactionTypeState, action: any) => {
          state.transactionTypes = state.transactionTypes.map((item) =>
            item.id === action.payload?.id ? action.payload : item,
          );
          state.isTransactionTypeSuccess = true;
          state.loading = false;
        },
      )
      .addCase(
        updateTransactionType.rejected,
        (state: TransactionTypeState, action: any) => {
          state.error = action.payload?.error || action.error?.message || null;
          state.isTransactionTypeSuccess = false;
          state.loading = false;
        },
      )
      .addCase(updateTransactionType.pending, (state: TransactionTypeState) => {
        state.loading = true;
        state.error = null;
      });
  },
});

export default TransactionTypeSlice.reducer;
