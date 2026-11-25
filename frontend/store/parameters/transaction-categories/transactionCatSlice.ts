import { createSlice } from "@reduxjs/toolkit";
import {
  getTransactionCategories,
  createTransactionCategory,
  updateTransactionCategory,
  removeTransactionCategory,
  fetchTransactionCategoryById,
} from "./thunk";

export interface TransactionCategory {
  id: number;
  name: string;
  type?: number;
  description?: string | null;
}

interface TransactionCategoryState {
  transactionCategories: TransactionCategory[];
  transactionCategory_object: any[] | null;
  selectedTransactionCategory: null;
  error: any;
  isTransactionCategorySuccess: boolean;
  isTransactionCategoryFail: boolean;
  isTransactionCategoryCreated: boolean;
  loading: boolean;
}

const initialState: TransactionCategoryState = {
  transactionCategories: [],
  transactionCategory_object: [],
  selectedTransactionCategory: null,
  error: null,
  isTransactionCategorySuccess: false,
  isTransactionCategoryFail: false,
  isTransactionCategoryCreated: false,
  loading: false,
};

const TransactionCategorySlice = createSlice({
  name: "transactionCategorySlice",
  initialState: initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch all
      .addCase(
        getTransactionCategories.fulfilled,
        (state: TransactionCategoryState, action: any) => {
          state.transactionCategories = action.payload;
          state.isTransactionCategorySuccess = true;
          state.isTransactionCategoryFail = false;
          state.loading = false;
        },
      )
      .addCase(
        getTransactionCategories.rejected,
        (state: TransactionCategoryState, action: any) => {
          state.error = action.payload?.error || action.error?.message || null;
          state.isTransactionCategorySuccess = false;
          state.isTransactionCategoryFail = true;
          state.loading = false;
        },
      )
      .addCase(
        getTransactionCategories.pending,
        (state: TransactionCategoryState) => {
          state.loading = true;
          state.error = null;
        },
      )

      // Delete
      .addCase(
        removeTransactionCategory.fulfilled,
        (state: TransactionCategoryState, action: any) => {
          state.transactionCategories = state.transactionCategories.filter(
            (item) => item.id !== action.payload.id,
          );
          state.isTransactionCategorySuccess = true;
          state.loading = false;
        },
      )
      .addCase(
        removeTransactionCategory.rejected,
        (state: TransactionCategoryState, action: any) => {
          state.error = action.payload?.error || action.error?.message || null;
          state.isTransactionCategorySuccess = false;
          state.loading = false;
        },
      )
      .addCase(
        removeTransactionCategory.pending,
        (state: TransactionCategoryState) => {
          state.loading = true;
        },
      )

      // Fetch by id
      .addCase(
        fetchTransactionCategoryById.fulfilled,
        (state: TransactionCategoryState, action: any) => {
          state.transactionCategory_object = action.payload;
          state.selectedTransactionCategory = action.payload;
          state.isTransactionCategorySuccess = true;
          state.loading = false;
        },
      )
      .addCase(
        fetchTransactionCategoryById.rejected,
        (state: TransactionCategoryState, action: any) => {
          state.error = action.payload?.error || action.error?.message || null;
          state.isTransactionCategorySuccess = false;
          state.loading = false;
        },
      )
      .addCase(
        fetchTransactionCategoryById.pending,
        (state: TransactionCategoryState) => {
          state.loading = true;
        },
      )

      // Create
      .addCase(
        createTransactionCategory.fulfilled,
        (state: TransactionCategoryState, action: any) => {
          state.transactionCategories = action.payload;
          state.isTransactionCategorySuccess = true;
          state.isTransactionCategoryCreated = true;
          state.loading = false;
        },
      )
      .addCase(
        createTransactionCategory.rejected,
        (state: TransactionCategoryState, action: any) => {
          state.error = action.payload?.error || action.error?.message || null;
          state.isTransactionCategorySuccess = false;
          state.isTransactionCategoryCreated = false;
          state.loading = false;
        },
      )
      .addCase(
        createTransactionCategory.pending,
        (state: TransactionCategoryState) => {
          state.loading = true;
          state.error = null; // Clear any previous error
        },
      )

      // Update
      .addCase(
        updateTransactionCategory.fulfilled,
        (state: TransactionCategoryState, action: any) => {
          state.transactionCategories = state.transactionCategories.map(
            (item) => (item.id === action.payload?.id ? action.payload : item),
          );
          state.isTransactionCategorySuccess = true;
          state.loading = false;
        },
      )
      .addCase(
        updateTransactionCategory.rejected,
        (state: TransactionCategoryState, action: any) => {
          state.error = action.payload?.error || action.error?.message || null;
          state.isTransactionCategorySuccess = false;
          state.loading = false;
        },
      )
      .addCase(
        updateTransactionCategory.pending,
        (state: TransactionCategoryState) => {
          state.loading = true;
          state.error = null;
        },
      );
  },
});

export default TransactionCategorySlice.reducer;
