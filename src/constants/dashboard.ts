import type { CustomerMobileTab } from "../types/customer";

export interface CustomerNavigationItem {
  id: CustomerMobileTab;
  label: string;
}

export const CUSTOMER_NAVIGATION: CustomerNavigationItem[] = [
  {
    id: "home",
    label: "Home",
  },

  {
    id: "history",
    label: "History",
  },

  {
    id: "profile",
    label: "Profile",
  },
];
