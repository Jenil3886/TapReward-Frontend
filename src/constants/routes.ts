import type { UserRole } from "../types/auth";

export const ROUTES = {
  HOME: "/",

  BUSINESS: {
    LOGIN: "/login/business",
    REGISTER: "/register/business",
    DASHBOARD: "/dashboard/business",
  },

  CUSTOMER: {
    LOGIN: "/login/customer",
    REGISTER: "/register/customer",
    DASHBOARD: "/dashboard/customer",
  },
} as const;

export const ROLE_ROUTES: Record<
  UserRole,
  {
    login: string;
    dashboard: string;
  }
> = {
  BUSINESS_OWNER: {
    login: ROUTES.BUSINESS.LOGIN,
    dashboard: ROUTES.BUSINESS.DASHBOARD,
  },

  CUSTOMER: {
    login: ROUTES.CUSTOMER.LOGIN,
    dashboard: ROUTES.CUSTOMER.DASHBOARD,
  },
};
