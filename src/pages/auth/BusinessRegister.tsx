import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../config/api';
import Card from '../../components/Card';
import Input from '../../components/Input';
import Button from '../../components/Button';

export const BusinessRegister: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [step, setStep] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Unified Form State
  const [formData, setFormData] = useState({
    shopName: '',
    businessType: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    gstNumber: '',
    logo: '',
    ownerName: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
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
      setError('Please fill in all required shop details.');
      return;
    }

    setStep(2);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validations for Step 2
    if (!formData.ownerName || !formData.password || !formData.confirmPassword) {
      setError('Please fill in all owner account details.');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);

    try {
      const { confirmPassword, ...registrationData } = formData;
      const response = await api.post('/auth/business/register', registrationData);

      if (response.data?.success) {
        const { accessToken, user } = response.data.data;
        login(accessToken, user);
        navigate('/dashboard/business');
      }
    } catch (err: any) {
      setError(
        err.response?.data?.message || 'Registration failed. Please review your input.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-surface-container-low flex flex-col items-center justify-center p-4 lg:p-container-padding-desktop font-inter">
      <Card className="w-full max-w-2xl text-left">
        {/* Progress Tracker */}
        <div className="mb-8 border-b border-outline-variant pb-5 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-4 mb-2 text-label-sm text-secondary uppercase tracking-wider">
              <span className={step === 1 ? 'text-primary font-bold' : 'text-outline'}>
                1. Shop Details
              </span>
              <span className="w-8 h-px bg-outline-variant"></span>
              <span className={step === 2 ? 'text-primary font-bold' : 'text-outline'}>
                2. Owner Credentials
              </span>
            </div>
            <h2 className="text-headline-md font-semibold text-primary">
              {step === 1 ? 'Business Information Setup' : 'Create Owner Account'}
            </h2>
            <p className="text-body-md text-secondary mt-1">
              {step === 1
                ? 'Tell us about your business to get started.'
                : 'Set up your master sign-in details.'}
            </p>
          </div>
          <div className="text-label-sm bg-surface-container px-3 py-1.5 rounded-full font-bold">
            Step {step} of 2
          </div>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-error-container text-on-error-container text-label-md rounded-lg flex items-center gap-2 border border-[#f5c2c2]">
            <span className="material-symbols-outlined text-[20px]">error_outline</span>
            <span>{error}</span>
          </div>
        )}

        {/* Step 1 Form */}
        {step === 1 && (
          <form onSubmit={handleNextStep} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Input
                  label="Business Name *"
                  name="shopName"
                  placeholder="e.g. Blue Bottle Coffee"
                  value={formData.shopName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="block text-label-sm font-semibold text-on-surface-variant mb-2">
                  Category *
                </label>
                <select
                  name="businessType"
                  value={formData.businessType}
                  onChange={handleChange}
                  className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-3 text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  required
                >
                  <option value="">Select Category</option>
                  <option value="Cafe / Coffee Shop">Cafe / Coffee Shop</option>
                  <option value="Restaurant">Restaurant</option>
                  <option value="Retail Store">Retail Store</option>
                  <option value="Salon / Wellness">Salon / Wellness</option>
                  <option value="Apparel / Fashion">Apparel / Fashion</option>
                </select>
              </div>

              <div>
                <Input
                  label="Business Phone *"
                  name="phone"
                  placeholder="e.g. 9876543210"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <Input
                  label="Business Email *"
                  name="email"
                  type="email"
                  placeholder="hello@business.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-label-sm font-semibold text-on-surface-variant mb-2">
                  Street Address *
                </label>
                <textarea
                  name="address"
                  rows={2}
                  placeholder="Shop #12, Ground Floor, Central Mall..."
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-3 text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
                  required
                />
              </div>

              <div>
                <Input
                  label="City *"
                  name="city"
                  placeholder="Mumbai"
                  value={formData.city}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <Input
                  label="State *"
                  name="state"
                  placeholder="Maharashtra"
                  value={formData.state}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <Input
                  label="Pincode / ZIP *"
                  name="pincode"
                  placeholder="400001"
                  value={formData.pincode}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <Input
                  label="GSTIN Number (Optional)"
                  name="gstNumber"
                  placeholder="27AAAAA1111A1Z1"
                  value={formData.gstNumber}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="pt-6 flex items-center justify-between border-t border-outline-variant mt-8">
              <button
                type="button"
                className="text-label-md font-semibold text-secondary hover:text-primary transition-colors"
                onClick={() => navigate('/login/business')}
              >
                Back to Login
              </button>
              <Button type="submit" variant="primary" className="w-auto px-6">
                Continue
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </Button>
            </div>
          </form>
        )}

        {/* Step 2 Form */}
        {step === 2 && (
          <form onSubmit={handleRegister} className="space-y-6">
            <div className="space-y-6">
              <Input
                label="Full Name *"
                name="ownerName"
                placeholder="John Doe"
                value={formData.ownerName}
                onChange={handleChange}
                required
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
            </div>

            <div className="pt-6 flex items-center justify-between border-t border-outline-variant mt-8">
              <button
                type="button"
                className="text-label-md font-semibold text-secondary hover:text-primary transition-colors flex items-center gap-1"
                onClick={() => setStep(1)}
              >
                <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                Back
              </button>
              <Button type="submit" loading={loading} variant="primary" className="w-auto px-6">
                Register & Initialize
              </Button>
            </div>
          </form>
        )}
      </Card>
    </div>
  );
};

export default BusinessRegister;
