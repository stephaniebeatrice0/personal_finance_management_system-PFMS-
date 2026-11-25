import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  fetchTransactionCats,
  getTransactionCategory,
  addTransactionCategory,
  editTransactionCat,
  deleteTransactionCat,
} from "@/helpers/api_impl";

export const getTransactionCategories = createAsyncThunk(
  "transactionCategories/fetchTransactionCategories",
  async () => fetchTransactionCats(),
);

export const fetchTransactionCategoryById = createAsyncThunk(
  "transactionCategories/fetchTransactionCategoryById",
  async ({ id }: { id: string }) => getTransactionCategory(id),
);

export const createTransactionCategory = createAsyncThunk(
  "transactionCategories/createTransactionCategory",
  async (transactionCat: any) => addTransactionCategory(transactionCat),
);

export const updateTransactionCategory = createAsyncThunk(
  "transactionCategories/updateTransactionCategory",
  async ({ id, transactionCat }: { id: string; transactionCat: any }) =>
    editTransactionCat(id, transactionCat),
);

export const removeTransactionCategory = createAsyncThunk(
  "transactionCategories/deleteTransactionCategory",
  async ({ id }: { id: string }) => deleteTransactionCat(id),
);
