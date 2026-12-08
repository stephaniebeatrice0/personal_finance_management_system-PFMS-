import { createSlice } from "@reduxjs/toolkit";
import {
  addBudgetThunk,
  getBudgetThunk,
  fetchBudgetsThunk,
  editBudgetThunk,
  deleteBudgetThunk,
} from "./thunk";

interface BudgetState {
  budgets: any[];
  selectedBudget: any | null;
  loading: boolean;
  error: any;
}

const initialState: BudgetState = {
  budgets: [],
  selectedBudget: null,
  loading: false,
  error: null,
};

const budgetSlice = createSlice({
  name: "budget",
  initialState,
  reducers: {
    clearSelectedBudget: (state) => {
      state.selectedBudget = null;
    },
    clearBudgetError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addBudgetThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addBudgetThunk.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(addBudgetThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })

      .addCase(fetchBudgetsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBudgetsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.budgets = action.payload?.data ?? action.payload;
      })
      .addCase(fetchBudgetsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })

      .addCase(getBudgetThunk.fulfilled, (state, action) => {
        state.selectedBudget = action.payload?.data ?? action.payload;
      })

      .addCase(editBudgetThunk.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(deleteBudgetThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.budgets = state.budgets.filter(
          (item) => item.id !== action.payload,
        );
      });
  },
});

export const { clearSelectedBudget, clearBudgetError } = budgetSlice.actions;

export default budgetSlice.reducer;
