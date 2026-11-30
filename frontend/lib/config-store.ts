import {
  fetchAllCurrencies,
  addNewCurrency,
  editCurrency,
  deleteCurrencyRecord,
} from "@/store/parameters/currencies/thunk";
import {
  getTransactionTypes,
  createTransactionType,
  updateTransactionType,
  removeTransactionType,
} from "@/store/parameters/transaction-types/thunk";
import {
  getTransactionCategories,
  createTransactionCategory,
  updateTransactionCategory,
  removeTransactionCategory,
} from "@/store/parameters/transaction-categories/thunk";

type Entry = {
  selectItems: (s: any) => unknown;
  selectLoading: (s: any) => boolean;
  selectError: (s: any) => string | null;
  fetchAll: () => any;
  create: (values: any) => any;
  update: (id: string, values: any) => any;
  remove: (id: string) => any;
};

export const CONFIG_STORE: Record<string, Entry> = {
  currencies: {
    selectItems: (s) => s.currency.currencies,
    selectLoading: (s) => s.currency.loading,
    selectError: (s) => s.currency.error,
    fetchAll: () => fetchAllCurrencies(),
    create: (v) => addNewCurrency(v),
    update: (id, v) => editCurrency({ id, currency: v }),
    remove: (id) => deleteCurrencyRecord({ id }),
  },
  "transaction-types": {
    selectItems: (s) => s.transactionType.transactionTypes,
    selectLoading: (s) => s.transactionType.loading,
    selectError: (s) => s.transactionType.error,
    fetchAll: () => getTransactionTypes(),
    create: (v) => createTransactionType(v),
    update: (id, v) => updateTransactionType({ id, transactionType: v }),
    remove: (id) => removeTransactionType({ id }),
  },
  "transaction-categories": {
    selectItems: (s) => s.transactionCategory.transactionCategories,
    selectLoading: (s) => s.transactionCategory.loading,
    selectError: (s) => s.transactionCategory.error,
    fetchAll: () => getTransactionCategories(),
    create: (v) => createTransactionCategory(v),
    update: (id, v) => updateTransactionCategory({ id, transactionCat: v }),
    remove: (id) => removeTransactionCategory({ id }),
  },
};
