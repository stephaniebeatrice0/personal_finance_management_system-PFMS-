import config from "../lib/config";

// AUTHENTICATION ROUTES
export const CORE_REGISTER = `${config.api.CORE_URL}/user`;
export const CORE_LOGIN = `${config.api.CORE_URL}/login`;

//Transaction API URLs
export const CREATE_TRANSACTION = `${config.api.CORE_URL}/transactions`;
export const EDIT_TRANSACTION = (transactionId: string) =>
  `${config.api.CORE_URL}/transactions/${transactionId}`;
export const GET_TRANSACTIONS = `${config.api.CORE_URL}/transactions`;
export const VIEW_TRANSACTION = (transactionId: string) =>
  `${config.api.CORE_URL}/transactions/${transactionId}`;
export const DELETE_TRANSACTION = (transactionId: string) =>
  `${config.api.CORE_URL}/transactions/${transactionId}`;

//Param-Currencies API URLs
export const ADD_CURRENCY = `${config.api.CORE_URL}/currencies`;
export const EDIT_CURRENCY = (currencyId: string) =>
  `${config.api.CORE_URL}/currencies/${currencyId}`;
export const GET_CURRENCIES = `${config.api.CORE_URL}/currencies`;
export const VIEW_CURRENCY = (currencyId: string) =>
  `${config.api.CORE_URL}/currencies/${currencyId}`;
export const DELETE_CURRENCY = (currencyId: string) =>
  `${config.api.CORE_URL}/currencies/${currencyId}`;

//Param-Transaction Types API URLs
export const ADD_TRANSACTION_TYPE = `${config.api.CORE_URL}/transaction-types`;
export const EDIT_TRANSACTION_TYPE = (transactionTypeId: string) =>
  `${config.api.CORE_URL}/transaction-types/${transactionTypeId}`;
export const GET_TRANSACTION_TYPES = `${config.api.CORE_URL}/transaction-types`;
export const GET_TRANSACTION_TYPE = (transactionTypeId: string) =>
  `${config.api.CORE_URL}/transaction-types/${transactionTypeId}`;
export const DELETE_TRANSACTION_TYPE = (transactionTypeId: string) =>
  `${config.api.CORE_URL}/transaction-types/${transactionTypeId}`;

//Param-Transaction Categories API URLs
export const ADD_TRANSACTION_CAT = `${config.api.CORE_URL}/transaction-categories`;
export const EDIT_TRANSACTION_CAT = (transactionCatId: string) =>
  `${config.api.CORE_URL}/transaction-categories/${transactionCatId}`;
export const GET_TRANSACTION_CATS = `${config.api.CORE_URL}/transaction-categories`;
export const VIEW_TRANSACTION_CAT = (transactionCatId: string) =>
  `${config.api.CORE_URL}/transaction-categories/${transactionCatId}`;
export const DELETE_TRANSACTION_CAT = (transactionCatId: string) =>
  `${config.api.CORE_URL}/transaction-categories/${transactionCatId}`;

//Budget Spend Level API
export const ADD_BUDGET_SPEND_LEVEL = `${config.api.CORE_URL}/budget-spend-level`;
export const EDIT_BUDGET_SPEND_LEVEL = (spendLevelId: string) =>
  `${config.api.CORE_URL}/budget-spend-level/${spendLevelId}`;
export const GET_BUDGET_SPEND_LEVEL = `${config.api.CORE_URL}/budget-spend-level`;
export const VIEW_BUDGET_SPEND_LEVEL = (spendLevelId: string) =>
  `${config.api.CORE_URL}/budget-spend-level/${spendLevelId}`;
export const DELETE_BUDGET_SPEND_LEVEL = (spendLevelId: string) =>
  `${config.api.CORE_URL}/budget-spend-level/${spendLevelId}`;

//Budget Scope API
export const ADD_BUDGET_SCOPE = `${config.api.CORE_URL}/budget-scope`;
export const EDIT_BUDGET_SCOPE = (scopeId: string) =>
  `${config.api.CORE_URL}/budget-scope/${scopeId}`;
export const GET_BUDGET_SCOPE = `${config.api.CORE_URL}/budget-scope`;
export const VIEW_BUDGET_SCOPE = (scopeId: string) =>
  `${config.api.CORE_URL}/budget-scope/${scopeId}`;
export const DELETE_BUDGET_SCOPE = (scopeId: string) =>
  `${config.api.CORE_URL}/budget-scope/${scopeId}`;

//Budget API
export const ADD_BUDGET = `${config.api.CORE_URL}/budgets`;
export const EDIT_BUDGET = (budgetId: string) =>
  `${config.api.CORE_URL}/budgets/${budgetId}`;
export const GET_BUDGET = `${config.api.CORE_URL}/budgets`;
export const VIEW_BUDGET = (budgetId: string) =>
  `${config.api.CORE_URL}/budgets/${budgetId}`;
export const DELETE_BUDGET = (budgetId: number) =>
  `${config.api.CORE_URL}/budgets/${budgetId}`;
export const BUDGET_OVERVIEW = (budgetId: string) =>
  `${config.api.CORE_URL}/budgets/overview/${budgetId}`;
export const FETCH_ALERTS = `${config.api.CORE_URL}/budgets/alerts`;
export const MARK_READ = (budgetId: number) =>
  `${config.api.CORE_URL}/budgets/alerts/${budgetId}/read`;

//Recurrence Parameter API
export const ADD_RECURRENCES = `${config.api.CORE_URL}/recurrences`;
export const EDIT_RECURRENCES = (recurrenceId: string) =>
  `${config.api.CORE_URL}/recurrences/${recurrenceId}`;
export const GET_RECURRENCES = `${config.api.CORE_URL}/recurrences`;
export const VIEW_RECURRENCES = (recurrenceId: string) =>
  `${config.api.CORE_URL}/recurrences/${recurrenceId}`;
export const DELETE_RECURRENCES = (recurrenceId: string) =>
  `${config.api.CORE_URL}/recurrences/${recurrenceId}`;
