import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { api } from "../../config/api";
import Card from "../../components/Card";
import Input from "../../components/Input";
import Button from "../../components/Button";
import { ROUTES } from "../../constants/routes.ts";

export const CustomerRegister: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Simple validations
    if (
      !formData.fullName ||
      !formData.phone ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const { confirmPassword, ...registrationData } = formData;

      // Clean up empty email to let Zod handle optionality correctly
      if (!registrationData.email.trim()) {
        delete (registrationData as any).email;
      }

      const response = await api.post(
        "/auth/customer/register",
        registrationData,
      );

      if (response.data?.success) {
        const { accessToken, user } = response.data.data;
        login(accessToken, user);
        navigate(ROUTES.CUSTOMER.DASHBOARD);
      }
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          "Registration failed. Please check your inputs.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-surface-container-low flex flex-col items-center justify-center p-4 lg:p-container-padding-desktop font-inter">
      <Card className="w-full max-w-md text-left">
        <div className="text-center mb-8">
          <h1 className="text-display-lg font-bold text-primary mb-1">
            TapReward
          </h1>
          <p className="text-body-md text-secondary font-semibold">
            Join Loyalty Wallet
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-error-container text-on-error-container text-label-md rounded-lg flex items-center gap-2 border border-[#f5c2c2]">
            <span className="material-symbols-outlined text-[20px]">
              error_outline
            </span>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Full Name *"
            name="fullName"
            placeholder="Rahul Patel"
            value={formData.fullName}
            onChange={handleChange}
            required
          />

          <Input
            label="Phone Number *"
            name="phone"
            type="tel"
            placeholder="e.g. 9988776655"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <Input
            label="Email Address (Optional)"
            name="email"
            type="email"
            placeholder="rahul@example.com"
            value={formData.email}
            onChange={handleChange}
          />

          <Input
            label="Password *"
            name="password"
            type="password"
            placeholder="••••••••"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <Input
            label="Confirm Password *"
            name="confirmPassword"
            type="password"
            placeholder="••••••••"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />

          <div className="pt-4 space-y-3">
            <Button type="submit" loading={loading} variant="primary">
              Register Wallet
            </Button>

            <Button
              type="button"
              variant="secondary"
              onClick={() => navigate(ROUTES.CUSTOMER.LOGIN)}
            >
              Back to Login
            </Button>
          </div>
        </form>
      </Card>

      <button
        onClick={() => navigate("/")}
        className="mt-6 text-label-md text-secondary hover:text-primary transition-colors flex items-center gap-1.5"
      >
        <span className="material-symbols-outlined text-[18px]">
          arrow_back
        </span>
        Back to Portal Selector
      </button>
    </div>
  );
};

export default CustomerRegister;
