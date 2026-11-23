import config from "../lib/config";

// AUTHENTICATION ROUTES
export const CORE_REGISTER = `${config.api.CORE_URL}/user`;
export const CORE_LOGIN = `${config.api.CORE_URL}/login`;

//Transaction API URLs
export const CREATE_TRANSACTION = `${config.api.CORE_URL}/transactions`;
export const EDIT_TRANSACTION = (transactionId: string) =>
  `${config.api.CORE_URL}/transactions/${transactionId}`;
export const GET_TRANSACTIONS = `${config.api.CORE_URL}/transactions`;
export const VIEW_TRANSACTION = (transactionId: string) => `${config.api.CORE_URL}/transactions/${transactionId}`;
export const DELETE_TRANSACTION = (transactionId: string) =>
  `${config.api.CORE_URL}/transactions/${transactionId}`;
