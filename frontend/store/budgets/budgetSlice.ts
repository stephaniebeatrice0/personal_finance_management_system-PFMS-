import { createSlice } from "@reduxjs/toolkit";
import {
  addBudgetThunk,
  getBudgetThunk,
  fetchBudgetsThunk,
  editBudgetThunk,
  deleteBudgetThunk,
  fetchOverview,
  markAlertRead,
  fetchBudgetAlerts,
} from "./thunk";

interface BudgetState {
  budgets: any[];
  selectedBudget: any | null;
  budgetOverviewItem: any | null;
  overviewLoading: boolean;
  loading: boolean;
  error: any;
  alerts: any[];
}

const initialState: BudgetState = {
  budgets: [],
  selectedBudget: null,
  budgetOverviewItem: null,
  overviewLoading: false,
  loading: false,
  error: null,
  alerts: [],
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
      .addCase(fetchOverview.pending, (state) => {
        state.overviewLoading = true;
      })
      .addCase(fetchOverview.fulfilled, (state, action) => {
        state.overviewLoading = false;
        state.budgetOverviewItem = action.payload?.data ?? action.payload;
      })
      .addCase(fetchOverview.rejected, (state, action) => {
        state.overviewLoading = false;
        state.error = action.payload || action.error.message;
      })
      .addCase(editBudgetThunk.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(markAlertRead.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(deleteBudgetThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.budgets = state.budgets.filter(
          (item) => item.id !== action.payload,
        );
      })
      .addCase(fetchBudgetAlerts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBudgetAlerts.fulfilled, (state, action) => {
        state.loading = false;
        state.alerts = action.payload?.data ?? action.payload;
      })
      .addCase(fetchBudgetAlerts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      });
  },
});

export const { clearSelectedBudget, clearBudgetError } = budgetSlice.actions;

export default budgetSlice.reducer;
