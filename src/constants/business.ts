import type { BusinessRegistrationForm } from "../types/business.ts";

export const INITIAL_BUSINESS_REGISTRATION_FORM: BusinessRegistrationForm = {
  shopName: "",
  businessType: "",
  phone: "",
  email: "",

  address: "",
  city: "",
  state: "",
  pincode: "",

  gstNumber: "",
  logo: "",

  ownerName: "",
  password: "",
  confirmPassword: "",
};

export const BUSINESS_CATEGORIES = [
  "Cafe / Coffee Shop",
  "Restaurant",
  "Retail Store",
  "Salon / Wellness",
  "Apparel / Fashion",
] as const;
