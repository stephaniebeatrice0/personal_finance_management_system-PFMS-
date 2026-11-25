import { createSlice } from "@reduxjs/toolkit";
import {
  fetchAllCurrencies,
  addNewCurrency,
  editCurrency,
  deleteCurrencyRecord,
  getCurrency,
} from "./thunk";

export interface Currency {
  id: number;
  code: string;
  name: string;
  symbol?: string | null;
  rate?: number | string;
}

interface CurrencyState {
  currencies: Currency[];
  currency_object: any[] | null;
  selectedCurrency: null;
  error: any;
  isCurrencySuccess: boolean;
  isCurrencyFail: boolean;
  isCurrencyCreated: boolean;
  loading: boolean;
}

const initialState: CurrencyState = {
  currencies: [],
  currency_object: [],
  selectedCurrency: null,
  error: null,
  isCurrencySuccess: false,
  isCurrencyFail: false,
  isCurrencyCreated: false,
  loading: false,
};

const CurrencySlice = createSlice({
  name: "currencySlice",
  initialState: initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch all
      .addCase(
        fetchAllCurrencies.fulfilled,
        (state: CurrencyState, action: any) => {
          state.currencies = action.payload;
          state.isCurrencySuccess = true;
          state.isCurrencyFail = false;
          state.loading = false;
        },
      )
      .addCase(
        fetchAllCurrencies.rejected,
        (state: CurrencyState, action: any) => {
          state.error = action.payload?.error || action.error?.message || null;
          state.isCurrencySuccess = false;
          state.isCurrencyFail = true;
          state.loading = false;
        },
      )
      .addCase(fetchAllCurrencies.pending, (state: CurrencyState) => {
        state.loading = true;
        state.error = null;
      })

      // Delete
      .addCase(
        deleteCurrencyRecord.fulfilled,
        (state: CurrencyState, action: any) => {
          state.currencies = state.currencies.filter(
            (currency) => currency.id !== action.payload.id,
          );
          state.isCurrencySuccess = true;
          state.loading = false;
        },
      )
      .addCase(
        deleteCurrencyRecord.rejected,
        (state: CurrencyState, action: any) => {
          state.error = action.payload?.error || action.error?.message || null;
          state.isCurrencySuccess = false;
          state.loading = false;
        },
      )
      .addCase(deleteCurrencyRecord.pending, (state: CurrencyState) => {
        state.loading = true;
      })

      // Fetch by id
      .addCase(getCurrency.fulfilled, (state: CurrencyState, action: any) => {
        state.currency_object = action.payload;
        state.selectedCurrency = action.payload;
        state.isCurrencySuccess = true;
        state.loading = false;
      })
      .addCase(getCurrency.rejected, (state: CurrencyState, action: any) => {
        state.error = action.payload?.error || action.error?.message || null;
        state.isCurrencySuccess = false;
        state.loading = false;
      })
      .addCase(getCurrency.pending, (state: CurrencyState) => {
        state.loading = true;
      })

      // Create
      .addCase(
        addNewCurrency.fulfilled,
        (state: CurrencyState, action: any) => {
          state.currencies = action.payload;
          state.isCurrencySuccess = true;
          state.isCurrencyCreated = true;
          state.loading = false;
        },
      )
      .addCase(addNewCurrency.rejected, (state: CurrencyState, action: any) => {
        state.error = action.payload?.error || action.error?.message || null;
        state.isCurrencySuccess = false;
        state.isCurrencyCreated = false;
        state.loading = false;
      })
      .addCase(addNewCurrency.pending, (state: CurrencyState) => {
        state.loading = true;
        state.error = null; // Clear any previous error
      })

      // Update
      .addCase(editCurrency.fulfilled, (state: CurrencyState, action: any) => {
        state.currencies = state.currencies.map((currency) =>
          currency.id === action.payload?.id ? action.payload : currency,
        );
        state.isCurrencySuccess = true;
        state.loading = false;
      })
      .addCase(editCurrency.rejected, (state: CurrencyState, action: any) => {
        state.error = action.payload?.error || action.error?.message || null;
        state.isCurrencySuccess = false;
        state.loading = false;
      })
      .addCase(editCurrency.pending, (state: CurrencyState) => {
        state.loading = true;
        state.error = null;
      });
  },
});

export default CurrencySlice.reducer;
