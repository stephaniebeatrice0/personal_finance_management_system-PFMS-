export const ENDPOINTS = {
  auth: {
    register: "register",
    logout: "logout",
    me: "user",
    profile: "user/profile",
    password: "user/password",
  },
  transactions: "transactions",
  budgets: "budgets",
  categories: "categories",
  users: "users",
  reports: {
    summary: "reports/summary",
    monthly: "reports/monthly",
    byCategory: "reports/by-category",
  },
} as const;
