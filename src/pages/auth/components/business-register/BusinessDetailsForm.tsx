import type { ChangeEvent, FormEvent } from "react";
import Input from "../../../../components/Input.tsx";
import { BUSINESS_CATEGORIES } from "../../../../constants/business.ts";
import Button from "../../../../components/Button.tsx";
import type { BusinessRegisterFormData } from "../../../../types/auth.ts";

interface BusinessDetailsFormProps {
  formData: BusinessRegisterFormData;
  onChange: (
    event: ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onBackToLogin: () => void;
}

const BusinessDetailsForm = ({
  formData,
  onChange,
  onSubmit,
  onBackToLogin,
}: BusinessDetailsFormProps) => {
  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Input
          label="Business Name *"
          name="shopName"
          placeholder="e.g. Blue Bottle Coffee"
          value={formData.shopName}
          onChange={onChange}
          required
        />

        <div>
          <label className="mb-2 block text-label-sm font-semibold text-on-surface-variant">
            Category *
          </label>

          <select
            name="businessType"
            value={formData.businessType}
            onChange={onChange}
            required
            className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-3 text-body-md text-on-surface transition-all focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="">Select Category</option>

            {BUSINESS_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <Input
          label="Business Phone *"
          name="phone"
          placeholder="e.g. 9876543210"
          value={formData.phone}
          onChange={onChange}
          required
        />

        <Input
          label="Business Email *"
          name="email"
          type="email"
          placeholder="hello@business.com"
          value={formData.email}
          onChange={onChange}
          required
        />

        <div className="md:col-span-2">
          <label className="mb-2 block text-label-sm font-semibold text-on-surface-variant">
            Street Address *
          </label>

          <textarea
            name="address"
            rows={2}
            placeholder="Shop #12, Ground Floor, Central Mall..."
            value={formData.address}
            onChange={onChange}
            required
            className="w-full resize-none rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-3 text-body-md text-on-surface transition-all focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        <Input
          label="City *"
          name="city"
          placeholder="Mumbai"
          value={formData.city}
          onChange={onChange}
          required
        />

        <Input
          label="State *"
          name="state"
          placeholder="Maharashtra"
          value={formData.state}
          onChange={onChange}
          required
        />

        <Input
          label="Pincode / ZIP *"
          name="pincode"
          placeholder="400001"
          value={formData.pincode}
          onChange={onChange}
          required
        />

        <Input
          label="GSTIN Number (Optional)"
          name="gstNumber"
          placeholder="27AAAAA1111A1Z1"
          value={formData.gstNumber}
          onChange={onChange}
        />
      </div>

      <div className="mt-8 flex items-center justify-between border-t border-outline-variant pt-6">
        <button
          type="button"
          onClick={onBackToLogin}
          className="text-label-md font-semibold text-secondary transition-colors hover:text-primary"
        >
          Back to Login
        </button>

        <Button type="submit" variant="primary" className="w-auto px-6">
          Continue
          <span className="material-symbols-outlined text-[18px]">
            arrow_forward
          </span>
        </Button>
      </div>
    </form>
  );
};

export default BusinessDetailsForm;
