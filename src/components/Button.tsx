import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  loading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  loading = false,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyle = 'w-full rounded-lg py-3 px-4 text-label-md font-semibold transition-all focus:outline-none flex items-center justify-center gap-2';
  
  const variants = {
    primary: 'bg-[#0F172A] text-white hover:-translate-y-0.5 active:translate-y-0 shadow-[0_2px_4px_rgba(15,23,42,0.05)] hover:shadow-[0_4px_6px_rgba(15,23,42,0.1)]',
    secondary: 'bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container-low active:translate-y-0',
    ghost: 'bg-transparent text-on-surface-variant hover:bg-surface-container-low active:bg-surface-container-high',
  };

  return (
    <button
      disabled={disabled || loading}
      className={`${baseStyle} ${variants[variant]} ${className} ${(disabled || loading) ? 'opacity-65 cursor-not-allowed transform-none' : ''}`}
      {...props}
    >
      {loading ? (
        <svg className="animate-spin h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      ) : children}
    </button>
  );
};
export default Button;
