import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  addRecurrence,
  getRecurrence,
  fetchRecurrences,
  editRecurrence,
  deleteRecurrence,
} from "@/helpers/api_impl";

export const addRecurrenceThunk = createAsyncThunk(
  "recurrence/add",
  async (data: any, { rejectWithValue }) => {
    try {
      return await addRecurrence(data);
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const getRecurrenceThunk = createAsyncThunk(
  "recurrence/get",
  async (id: string, { rejectWithValue }) => {
    try {
      return await getRecurrence(id);
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const fetchRecurrencesThunk = createAsyncThunk(
  "recurrence/fetch",
  async (_, { rejectWithValue }) => {
    try {
      return await fetchRecurrences();
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const editRecurrenceThunk = createAsyncThunk(
  "recurrence/edit",
  async ({ id, data }: { id: string; data: any }, { rejectWithValue }) => {
    try {
      return await editRecurrence(id, data);
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const deleteRecurrenceThunk = createAsyncThunk(
  "recurrence/delete",
  async (id: string, { rejectWithValue }) => {
    try {
      await deleteRecurrence(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);
