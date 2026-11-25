import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  fetchTransactionTypes,
  getTransactionType,
  addTransactionType,
  editTransactionType,
  deleteTransactionType,
} from "@/helpers/api_impl";

export const getTransactionTypes = createAsyncThunk(
  "transactionTypes/fetchTransactionTypes",
  async () => fetchTransactionTypes(),
);

export const fetchTransactionTypeById = createAsyncThunk(
  "transactionTypes/fetchTransactionTypeById",
  async ({ id }: { id: string }) => getTransactionType(id),
);

export const createTransactionType = createAsyncThunk(
  "transactionTypes/createTransactionType",
  async (transactionType: any) => addTransactionType(transactionType),
);

export const updateTransactionType = createAsyncThunk(
  "transactionTypes/updateTransactionType",
  async ({ id, transactionType }: { id: string; transactionType: any }) =>
    editTransactionType(id, transactionType),
);

export const removeTransactionType = createAsyncThunk(
  "transactionTypes/deleteTransactionType",
  async ({ id }: { id: string }) => deleteTransactionType(id),
);