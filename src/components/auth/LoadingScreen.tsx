import React from "react";

const LoadingScreen: React.FC = () => {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-surface-container-low">
      <div className="h-10 w-10 animate-spin rounded-full border-b-2 border-primary" />
    </div>
  );
};

export default LoadingScreen;
