import { createSlice } from "@reduxjs/toolkit";
import {
  addRecurrenceThunk,
  getRecurrenceThunk,
  fetchRecurrencesThunk,
  editRecurrenceThunk,
  deleteRecurrenceThunk,
} from "./thunk";

interface RecurrenceState {
  recurrences: any[];
  selectedRecurrence: any | null;
  loading: boolean;
  error: any;
}

const initialState: RecurrenceState = {
  recurrences: [],
  selectedRecurrence: null,
  loading: false,
  error: null,
};

const recurrenceSlice = createSlice({
  name: "recurrence",
  initialState,
  reducers: {
    clearSelectedRecurrence: (state) => {
      state.selectedRecurrence = null;
    },
    clearRecurrenceError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addRecurrenceThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addRecurrenceThunk.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(addRecurrenceThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })

      .addCase(fetchRecurrencesThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRecurrencesThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.recurrences = action.payload?.data ?? action.payload;
      })
      .addCase(fetchRecurrencesThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })

      .addCase(getRecurrenceThunk.fulfilled, (state, action) => {
        state.selectedRecurrence = action.payload?.data ?? action.payload;
      })

      .addCase(editRecurrenceThunk.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(deleteRecurrenceThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.recurrences = state.recurrences.filter(
          (item) => item.id !== action.payload,
        );
      });
  },
});

export const { clearSelectedRecurrence, clearRecurrenceError } =
  recurrenceSlice.actions;

export default recurrenceSlice.reducer;
