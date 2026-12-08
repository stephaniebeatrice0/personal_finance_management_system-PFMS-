import { createSlice } from "@reduxjs/toolkit";
import {
  addBudgetScopeThunk,
  getBudgetScopeThunk,
  fetchBudgetScopesThunk,
  editBudgetScopeThunk,
  deleteBudgetScopeThunk,
} from "./thunk";

interface BudgetScopeState {
  budgetScopes: any[];
  selectedBudgetScope: any | null;
  loading: boolean;
  error: any;
}

const initialState: BudgetScopeState = {
  budgetScopes: [],
  selectedBudgetScope: null,
  loading: false,
  error: null,
};

const budgetScopeSlice = createSlice({
  name: "budgetScope",
  initialState,
  reducers: {
    clearSelectedBudgetScope: (state) => {
      state.selectedBudgetScope = null;
    },
    clearBudgetScopeError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addBudgetScopeThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addBudgetScopeThunk.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(addBudgetScopeThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })

      .addCase(fetchBudgetScopesThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBudgetScopesThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.budgetScopes = action.payload?.data ?? action.payload;
      })
      .addCase(fetchBudgetScopesThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })

      .addCase(getBudgetScopeThunk.fulfilled, (state, action) => {
        state.selectedBudgetScope = action.payload?.data ?? action.payload;
      })

      .addCase(editBudgetScopeThunk.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(deleteBudgetScopeThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.budgetScopes = state.budgetScopes.filter(
          (item) => item.id !== action.payload,
        );
      });
  },
});

export const { clearSelectedBudgetScope, clearBudgetScopeError } =
  budgetScopeSlice.actions;

export default budgetScopeSlice.reducer;
