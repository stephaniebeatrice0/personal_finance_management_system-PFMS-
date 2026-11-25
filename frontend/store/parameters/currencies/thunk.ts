import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  addCurrency,
  getCurrencyDetails,
  fetchCurrencies,
  updateCurrency,
  deleteCurrency,
} from "@/helpers/api_impl";

export const fetchAllCurrencies = createAsyncThunk(
  "currency/fetchAllCurrencies",
  async () => fetchCurrencies(),
);

export const getCurrency = createAsyncThunk(
  "currency/getCurrency",
  async ({ id }: { id: string }) => getCurrencyDetails(id),
);

export const addNewCurrency = createAsyncThunk(
  "currency/addNewCurrency",
  async (currency: any) => addCurrency(currency),
);

export const editCurrency = createAsyncThunk(
  "currency/editCurrency",
  async ({ id, currency }: { id: string; currency: any }) =>
    updateCurrency(id, currency),
);

export const deleteCurrencyRecord = createAsyncThunk(
  "currency/deleteCurrencyRecord",
  async ({ id }: { id: string }) => deleteCurrency(id),
);
