import { createSlice } from "@reduxjs/toolkit";
import {
  addBudgetSpendLevelThunk,
  getBudgetSpendLevelThunk,
  fetchBudgetSpendLevelsThunk,
  editBudgetSpendLevelThunk,
  deleteBudgetSpendLevelThunk,
} from "./thunk";

interface BudgetSpendLevelState {
  budgetSpendLevels: any[];
  selectedBudgetSpendLevel: any | null;
  loading: boolean;
  error: any;
}

const initialState: BudgetSpendLevelState = {
  budgetSpendLevels: [],
  selectedBudgetSpendLevel: null,
  loading: false,
  error: null,
};

const budgetSpendLevelSlice = createSlice({
  name: "budgetSpendLevel",
  initialState,
  reducers: {
    clearSelectedBudgetSpendLevel: (state) => {
      state.selectedBudgetSpendLevel = null;
    },
    clearBudgetSpendLevelError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addBudgetSpendLevelThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addBudgetSpendLevelThunk.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(addBudgetSpendLevelThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })

      .addCase(fetchBudgetSpendLevelsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBudgetSpendLevelsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.budgetSpendLevels = action.payload?.data ?? action.payload;
      })
      .addCase(fetchBudgetSpendLevelsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })

      .addCase(getBudgetSpendLevelThunk.fulfilled, (state, action) => {
        state.selectedBudgetSpendLevel = action.payload?.data ?? action.payload;
      })

      .addCase(editBudgetSpendLevelThunk.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(deleteBudgetSpendLevelThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.budgetSpendLevels = state.budgetSpendLevels.filter(
          (item) => item.id !== action.payload,
        );
      });
  },
});

export const { clearSelectedBudgetSpendLevel, clearBudgetSpendLevelError } =
  budgetSpendLevelSlice.actions;

export default budgetSpendLevelSlice.reducer;
