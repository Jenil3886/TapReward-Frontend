export interface BusinessRegistrationForm {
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

export type BusinessRegistrationStep = 1 | 2;
