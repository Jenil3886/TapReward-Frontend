import type { ChangeEvent, FormEvent } from "react";
import Input from "../../../../components/Input.tsx";
import Button from "../../../../components/Button.tsx";
import type { BusinessRegisterFormData } from "../../../../types/auth.ts";

interface OwnerCredentialsFormProps {
  formData: BusinessRegisterFormData;

  loading: boolean;

  onChange: (
    event: ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => void;

  onSubmit: (event: FormEvent<HTMLFormElement>) => void;

  onBack: () => void;
}

const OwnerCredentialsForm = ({
  formData,
  loading,
  onChange,
  onSubmit,
  onBack,
}: OwnerCredentialsFormProps) => {
  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="space-y-6">
        <Input
          label="Full Name *"
          name="ownerName"
          placeholder="John Doe"
          value={formData.ownerName}
          onChange={onChange}
          required
        />

        <Input
          label="Password *"
          name="password"
          type="password"
          placeholder="••••••••"
          value={formData.password}
          onChange={onChange}
          required
        />

        <Input
          label="Confirm Password *"
          name="confirmPassword"
          type="password"
          placeholder="••••••••"
          value={formData.confirmPassword}
          onChange={onChange}
          required
        />
      </div>

      <div className="mt-8 flex items-center justify-between border-t border-outline-variant pt-6">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1 text-label-md font-semibold text-secondary transition-colors hover:text-primary"
        >
          <span className="material-symbols-outlined text-[18px]">
            arrow_back
          </span>
          Back
        </button>

        <Button
          type="submit"
          loading={loading}
          variant="primary"
          className="w-auto px-6"
        >
          Register & Initialize
        </Button>
      </div>
    </form>
  );
};

export default OwnerCredentialsForm;
