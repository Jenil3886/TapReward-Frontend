import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', id, ...props }, ref) => {
    const inputId = id || `input-${label.toLowerCase().replace(/\s+/g, '-')}`;
    
    return (
      <div className="w-full text-left">
        <label htmlFor={inputId} className="block text-label-sm font-semibold text-on-surface-variant mb-2">
          {label}
        </label>
        <input
          id={inputId}
          ref={ref}
          className={`w-full bg-surface-container-lowest border rounded-lg px-4 py-3 text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200 ${
            error ? 'border-error focus:border-error focus:ring-error' : 'border-outline-variant'
          } ${className}`}
          {...props}
        />
        {error && (
          <p className="mt-1.5 text-[13px] text-error font-medium flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px] align-middle">error</span>
            <span className="align-middle">{error}</span>
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
export default Input;
