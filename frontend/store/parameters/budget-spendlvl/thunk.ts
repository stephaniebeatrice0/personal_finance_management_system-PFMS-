import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  addBudgetSpendLevel,
  getBudgetSpendLevel,
  fetchBudgetSpendLevels,
  editBudgetSpendLevel,
  deleteBudgetSpendLevel,
} from "@/helpers/api_impl";

export const addBudgetSpendLevelThunk = createAsyncThunk(
  "budgetSpendLevel/add",
  async (data: any, { rejectWithValue }) => {
    try {
      return await addBudgetSpendLevel(data);
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const getBudgetSpendLevelThunk = createAsyncThunk(
  "budgetSpendLevel/get",
  async (id: string, { rejectWithValue }) => {
    try {
      return await getBudgetSpendLevel(id);
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const fetchBudgetSpendLevelsThunk = createAsyncThunk(
  "budgetSpendLevel/fetch",
  async (_, { rejectWithValue }) => {
    try {
      return await fetchBudgetSpendLevels();
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const editBudgetSpendLevelThunk = createAsyncThunk(
  "budgetSpendLevel/edit",
  async ({ id, data }: { id: string; data: any }, { rejectWithValue }) => {
    try {
      return await editBudgetSpendLevel(id, data);
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const deleteBudgetSpendLevelThunk = createAsyncThunk(
  "budgetSpendLevel/delete",
  async (id: string, { rejectWithValue }) => {
    try {
      await deleteBudgetSpendLevel(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);
