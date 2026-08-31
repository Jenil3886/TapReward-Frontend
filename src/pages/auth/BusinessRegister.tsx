import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { api } from "../../config/api";
import Card from "../../components/Card";
import { ROUTES } from "../../constants/routes.ts";
import type {
  BusinessRegistrationForm,
  BusinessRegistrationStep,
} from "../../types/business.ts";
import { INITIAL_BUSINESS_REGISTRATION_FORM } from "../../constants/business.ts";
import RegistrationProgress from "./components/business-register/RegistrationProgress.tsx";
import BusinessDetailsForm from "./components/business-register/BusinessDetailsForm.tsx";
import OwnerCredentialsForm from "./components/business-register/OwnerCredentialsForm.tsx";
import AuthError from "../../components/auth/AuthError.tsx";

export const BusinessRegister: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [step, setStep] = useState<BusinessRegistrationStep>(1);
  const [formData, setFormData] = useState<BusinessRegistrationForm>(
    INITIAL_BUSINESS_REGISTRATION_FORM,
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Simple validation for Step 1
    if (
      !formData.shopName ||
      !formData.phone ||
      !formData.email ||
      !formData.address ||
      !formData.city ||
      !formData.state ||
      !formData.pincode
    ) {
      setError("Please fill in all required shop details.");
      return;
    }

    setStep(2);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validations for Step 2
    if (
      !formData.ownerName ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setError("Please fill in all owner account details.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const { confirmPassword, ...registrationData } = formData;
      const response = await api.post(
        "/auth/business/register",
        registrationData,
      );

      if (response.data?.success) {
        const { accessToken, user } = response.data.data;
        login(accessToken, user);
        navigate(ROUTES.BUSINESS.DASHBOARD);
      }
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          "Registration failed. Please review your input.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-surface-container-low flex flex-col items-center justify-center p-4 lg:p-container-padding-desktop font-inter">
      <Card>
        <RegistrationProgress step={step} />

        <AuthError message={error} />

        {step === 1 ? (
          <BusinessDetailsForm
            formData={formData}
            onChange={handleChange}
            onSubmit={handleNextStep}
            onBackToLogin={() => navigate(ROUTES.BUSINESS.LOGIN)}
          />
        ) : (
          <OwnerCredentialsForm
            formData={formData}
            loading={loading}
            onChange={handleChange}
            onBack={() => setStep(1)}
            onSubmit={handleRegister}
          />
        )}
      </Card>
    </div>
  );
};

export default BusinessRegister;
