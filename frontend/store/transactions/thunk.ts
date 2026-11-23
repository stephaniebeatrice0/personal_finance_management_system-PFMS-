import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  fetchTransaction,
  getTransactionRecord,
  createTransaction,
  updateTransaction,
  deleteTransaction,
} from "@/helpers/api_impl";

export const getMoneyTransactions = createAsyncThunk(
  "transactions/fetchTransaction",
  async () => fetchTransaction(),
);

export const fetchTransactionById = createAsyncThunk(
  "transactions/fetchTransactionById",
  async ({ id }: { id: string }) => getTransactionRecord(id),
);

export const addTransaction = createAsyncThunk(
  "transactions/createTransaction",
  async (transaction: any) => createTransaction(transaction),
);

export const editTransaction = createAsyncThunk(
  "transactions/updateTransaction",
  async ({ id, transaction }: { id: string; transaction: any }) =>
    updateTransaction(id, transaction),
);

export const deleteMoneyTransaction = createAsyncThunk(
  "transactions/deleteTransaction",
  async ({ id }: { id: string }) => deleteTransaction(id),
);
