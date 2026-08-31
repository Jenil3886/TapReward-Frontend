import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { api } from "../../config/api";
import Card from "../../components/Card";
import Input from "../../components/Input";
import Button from "../../components/Button";
import { ROUTES } from "../../constants/routes.ts";

export const BusinessLogin: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await api.post("/auth/business/login", {
        email,
        password,
      });

      if (response.data?.success) {
        const { accessToken, user } = response.data.data;
        login(accessToken, user);
        navigate(ROUTES.BUSINESS.DASHBOARD);
      }
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          "Invalid email or password. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-surface-container-low flex flex-col items-center justify-center p-4 lg:p-container-padding-desktop font-inter">
      <Card className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-display-lg font-bold text-primary mb-1">
            TapReward
          </h1>
          <p className="text-body-md text-secondary font-semibold">
            Business Owner Portal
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
            label="Email Address"
            type="email"
            placeholder="owner@business.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary"
              />
              <span className="text-label-md text-on-surface-variant">
                Remember me
              </span>
            </label>
            <a
              href="#"
              className="text-label-md font-semibold text-primary hover:underline"
            >
              Forgot password?
            </a>
          </div>

          <div className="pt-4 space-y-3">
            <Button type="submit" loading={loading} variant="primary">
              Sign In
            </Button>

            <Button
              type="button"
              variant="secondary"
              onClick={() => navigate(ROUTES.BUSINESS.REGISTER)}
            >
              Create Business Account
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

export default BusinessLogin;
