import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  addBudget,
  getBudget,
  fetchBudgets,
  editBudget,
  deleteBudget,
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

export const deleteBudgetThunk = createAsyncThunk(
  "budget/delete",
  async (id: string, { rejectWithValue }) => {
    try {
      await deleteBudget(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);
