import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  addBudget,
  getBudget,
  fetchBudgets,
  editBudget,
  deleteBudget,
  budgetOverview,
  fetchAlerts,
  markRead,
} from "@/helpers/api_impl";

export const addBudgetThunk = createAsyncThunk(
  "budget/add",
  async (data: any, { rejectWithValue }) => {
    try {
      return await addBudget(data);
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const getBudgetThunk = createAsyncThunk(
  "budget/get",
  async (id: string, { rejectWithValue }) => {
    try {
      return await getBudget(id);
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const fetchBudgetsThunk = createAsyncThunk(
  "budget/fetch",
  async (_, { rejectWithValue }) => {
    try {
      return await fetchBudgets();
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const editBudgetThunk = createAsyncThunk(
  "budget/edit",
  async ({ id, data }: { id: string; data: any }, { rejectWithValue }) => {
    try {
      return await editBudget(id, data);
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const deleteBudgetThunk = createAsyncThunk<
  number,
  number,
  { rejectValue: any }
>("budget/delete", async (id, { rejectWithValue }) => {
  try {
    await deleteBudget(id);
    return id;
  } catch (error: any) {
    return rejectWithValue(error.response?.data || error.message);
  }
});

export const fetchOverview = createAsyncThunk(
  "budgets/overview",
  async (id: string, { rejectWithValue }) => {
    try {
      return await budgetOverview(id);
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const fetchBudgetAlerts = createAsyncThunk(
  "budgets/alerts",
  async (_, { rejectWithValue }) => {
    try {
      return await fetchAlerts();
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const markAlertRead = createAsyncThunk(
  "budgets/markRead",
  async (id: number) => {
    await markRead(id);
    return id;
  },
);
