export type UserRole = "BUSINESS_OWNER" | "CUSTOMER";

export interface AuthUser {
  id: string;
  username: string;
  email?: string;
  role: UserRole;
}

export interface BusinessRegisterFormData {
  shopName: string;
  businessType: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  gstNumber: string;
  logo: string;
  ownerName: string;
  password: string;
  confirmPassword: string;
}

export type BusinessRegisterStep = 1 | 2;

export type CustomerLoginStep = "landing" | "phone" | "otp" | "success";

export interface CustomerUser {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: "CUSTOMER";
  avatarUrl?: string;
}
