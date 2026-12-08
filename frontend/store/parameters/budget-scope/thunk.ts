import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  addBudgetScope,
  getBudgetScope,
  fetchBudgetScopes,
  editBudgetScope,
  deleteBudgetScope,
} from "@/helpers/api_impl";

export const addBudgetScopeThunk = createAsyncThunk(
  "budgetScope/add",
  async (data: any, { rejectWithValue }) => {
    try {
      return await addBudgetScope(data);
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const getBudgetScopeThunk = createAsyncThunk(
  "budgetScope/get",
  async (id: string, { rejectWithValue }) => {
    try {
      return await getBudgetScope(id);
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const fetchBudgetScopesThunk = createAsyncThunk(
  "budgetScope/fetch",
  async (_, { rejectWithValue }) => {
    try {
      return await fetchBudgetScopes();
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const editBudgetScopeThunk = createAsyncThunk(
  "budgetScope/edit",
  async ({ id, data }: { id: string; data: any }, { rejectWithValue }) => {
    try {
      return await editBudgetScope(id, data);
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const deleteBudgetScopeThunk = createAsyncThunk(
  "budgetScope/delete",
  async (id: string, { rejectWithValue }) => {
    try {
      await deleteBudgetScope(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);
