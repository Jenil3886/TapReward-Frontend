import React from "react";

interface AuthErrorProps {
  message: string | null;
}

const AuthError: React.FC<AuthErrorProps> = ({ message }) => {
  if (!message) {
    return null;
  }

  return (
    <div className="mb-6 p-4 bg-error-container text-on-error-container text-label-md rounded-lg flex items-center gap-2 border border-[#f5c2c2]">
      <span className="material-symbols-outlined text-[20px]">
        error_outline
      </span>

      <span>{message}</span>
    </div>
  );
};

export default AuthError;
