import { clientApi as api } from "./api_helper.client";
import * as url from "./url_helper";

//Transactions API
export const createTransaction = (transaction: any) =>
  api.create(url.CREATE_TRANSACTION, transaction);
export const getTransactionRecord = (id: string) =>
  api.get(url.VIEW_TRANSACTION(id));
export const fetchTransaction = () => api.get(url.GET_TRANSACTIONS);
export const updateTransaction = (id: string, transaction: any) =>
  api.put(url.EDIT_TRANSACTION(id), transaction);
export const deleteTransaction = (id: string) =>
  api.delete(url.DELETE_TRANSACTION(id));

//Currencies
export const addCurrency = (currency: any) =>
  api.create(url.ADD_CURRENCY, currency);
export const getCurrencyDetails = (id: string) =>
  api.get(url.VIEW_CURRENCY(id));
export const fetchCurrencies = () => api.get(url.GET_CURRENCIES);
export const updateCurrency = (id: string, currency: any) =>
  api.put(url.EDIT_CURRENCY(id), currency);
export const deleteCurrency = (id: string) =>
  api.delete(url.DELETE_CURRENCY(id));

//Transaction Types
export const addTransactionType = (transactionType: any) =>
  api.create(url.ADD_TRANSACTION_TYPE, transactionType);
export const getTransactionType = (id: string) =>
  api.get(url.GET_TRANSACTION_TYPE(id));
export const fetchTransactionTypes = () => api.get(url.GET_TRANSACTION_TYPES);
export const editTransactionType = (id: string, transactionType: any) =>
  api.put(url.EDIT_TRANSACTION_TYPE(id), transactionType);
export const deleteTransactionType = (id: string) =>
  api.delete(url.DELETE_TRANSACTION_TYPE(id));

//Transaction Categories
export const addTransactionCategory = (transactionCat: any) =>
  api.create(url.ADD_TRANSACTION_CAT, transactionCat);
export const getTransactionCategory = (id: string) =>
  api.get(url.VIEW_TRANSACTION_CAT(id));
export const fetchTransactionCats = () => api.get(url.GET_TRANSACTION_CATS);
export const editTransactionCat = (id: string, transactionCat: any) =>
  api.put(url.EDIT_TRANSACTION_CAT(id), transactionCat);
export const deleteTransactionCat = (id: string) =>
  api.delete(url.DELETE_TRANSACTION_CAT(id));
