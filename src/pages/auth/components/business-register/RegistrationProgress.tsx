interface RegistrationProgressProps {
  step: number;
}

const RegistrationProgress = ({ step }: RegistrationProgressProps) => {
  const title =
    step === 1 ? "Business Information Setup" : "Create Owner Account";

  const description =
    step === 1
      ? "Tell us about your business to get started."
      : "Set up your master sign-in details.";

  return (
    <div className="mb-8 flex items-center justify-between border-b border-outline-variant pb-5">
      <div>
        <div className="mb-2 flex items-center gap-4 text-label-sm uppercase tracking-wider text-secondary">
          <span
            className={step === 1 ? "font-bold text-primary" : "text-outline"}
          >
            1. Shop Details
          </span>

          <span className="h-px w-8 bg-outline-variant" />

          <span
            className={step === 2 ? "font-bold text-primary" : "text-outline"}
          >
            2. Owner Credentials
          </span>
        </div>

        <h2 className="text-headline-md font-semibold text-primary">{title}</h2>

        <p className="mt-1 text-body-md text-secondary">{description}</p>
      </div>

      <div className="rounded-full bg-surface-container px-3 py-1.5 text-label-sm font-bold">
        Step {step} of 2
      </div>
    </div>
  );
};

export default RegistrationProgress;
