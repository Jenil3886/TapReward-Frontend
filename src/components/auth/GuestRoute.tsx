import React from "react";
import { Navigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

import { ROLE_ROUTES } from "../../constants/routes";

import LoadingScreen from "./LoadingScreen";

interface GuestRouteProps {
  children: React.ReactNode;
}

const GuestRoute: React.FC<GuestRouteProps> = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingScreen />;
  }

  if (user) {
    return <Navigate to={ROLE_ROUTES[user.role].dashboard} replace />;
  }

  return <>{children}</>;
};

export default GuestRoute;
