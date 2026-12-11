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

// Budget Spend Level API
export const addBudgetSpendLevel = (spendLevel: any) =>
  api.create(url.ADD_BUDGET_SPEND_LEVEL, spendLevel);
export const getBudgetSpendLevel = (id: string) =>
  api.get(url.VIEW_BUDGET_SPEND_LEVEL(id));
export const fetchBudgetSpendLevels = () => api.get(url.GET_BUDGET_SPEND_LEVEL);
export const editBudgetSpendLevel = (id: string, spendLevel: any) =>
  api.put(url.EDIT_BUDGET_SPEND_LEVEL(id), spendLevel);
export const deleteBudgetSpendLevel = (id: string) =>
  api.delete(url.DELETE_BUDGET_SPEND_LEVEL(id));

// Budget Scope API
export const addBudgetScope = (budgetScope: any) =>
  api.create(url.ADD_BUDGET_SCOPE, budgetScope);
export const getBudgetScope = (id: string) =>
  api.get(url.VIEW_BUDGET_SCOPE(id));
export const fetchBudgetScopes = () => api.get(url.GET_BUDGET_SCOPE);
export const editBudgetScope = (id: string, budgetScope: any) =>
  api.put(url.EDIT_BUDGET_SCOPE(id), budgetScope);
export const deleteBudgetScope = (id: string) =>
  api.delete(url.DELETE_BUDGET_SCOPE(id));

// Budget API
export const addBudget = (budget: any) => api.create(url.ADD_BUDGET, budget);
export const getBudget = (id: string) => api.get(url.VIEW_BUDGET(id));
export const fetchBudgets = () => api.get(url.GET_BUDGET);
export const editBudget = (id: string, budget: any) =>
  api.put(url.EDIT_BUDGET(id), budget);
export const deleteBudget = (id: number) => api.delete(url.DELETE_BUDGET(id));
export const budgetOverview = (id: string) => api.get(url.BUDGET_OVERVIEW(id));
export const fetchAlerts = () => api.get(url.FETCH_ALERTS);
export const markRead = (budgetId: number) => api.put(url.MARK_READ(budgetId));

// Recurrence API
export const addRecurrence = (recurrence: any) =>
  api.create(url.ADD_RECURRENCES, recurrence);
export const getRecurrence = (id: string) => api.get(url.VIEW_RECURRENCES(id));
export const fetchRecurrences = () => api.get(url.GET_RECURRENCES);
export const editRecurrence = (id: string, recurrence: any) =>
  api.put(url.EDIT_RECURRENCES(id), recurrence);
export const deleteRecurrence = (id: string) =>
  api.delete(url.DELETE_RECURRENCES(id));
