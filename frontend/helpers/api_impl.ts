import { APIClient } from "./api_helper";
import * as url from "./url_helper";

const api = new APIClient();

//LOC Products
export const createTransaction = (transaction: any) =>
  api.create(url.CREATE_TRANSACTION, transaction);
export const getTransactionRecord = () => api.get(url.VIEW_TRANSACTION);
export const fetchTransaction = () => api.get(url.GET_TRANSACTIONS);
export const updateTransaction = (id: string, transaction: any) =>
  api.put(url.EDIT_TRANSACTION(id), transaction);
export const deleteTransaction = (id: string) =>
  api.delete(url.DELETE_TRANSACTION(id));
