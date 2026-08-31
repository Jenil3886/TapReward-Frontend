import React from "react";

import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import { ROUTES } from "./constants/routes";

import GuestRoute from "./components/auth/GuestRoute";
import ProtectedRoute from "./components/auth/ProtectedRoute";

import PortalSelect from "./pages/PortalSelect";

import BusinessLogin from "./pages/auth/BusinessLogin";
import BusinessRegister from "./pages/auth/BusinessRegister";

import CustomerLogin from "./pages/auth/CustomerLogin";
import CustomerRegister from "./pages/auth/CustomerRegister";

import BusinessDashboard from "./pages/dashboard/BusinessDashboard";
import CustomerDashboard from "./pages/dashboard/CustomerDashboard";

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={ROUTES.HOME} element={<PortalSelect />} />

        {/* Business Authentication */}

        <Route
          path={ROUTES.BUSINESS.LOGIN}
          element={
            <GuestRoute>
              <BusinessLogin />
            </GuestRoute>
          }
        />

        <Route
          path={ROUTES.BUSINESS.REGISTER}
          element={
            <GuestRoute>
              <BusinessRegister />
            </GuestRoute>
          }
        />

        {/* Customer Authentication */}

        <Route
          path={ROUTES.CUSTOMER.LOGIN}
          element={
            <GuestRoute>
              <CustomerLogin />
            </GuestRoute>
          }
        />

        <Route
          path={ROUTES.CUSTOMER.REGISTER}
          element={
            <GuestRoute>
              <CustomerRegister />
            </GuestRoute>
          }
        />

        {/* Business Dashboard */}

        <Route
          path={ROUTES.BUSINESS.DASHBOARD}
          element={
            <ProtectedRoute allowedRole="BUSINESS_OWNER">
              <BusinessDashboard />
            </ProtectedRoute>
          }
        />

        {/* Customer Dashboard */}

        <Route
          path={ROUTES.CUSTOMER.DASHBOARD}
          element={
            <ProtectedRoute allowedRole="CUSTOMER">
              <CustomerDashboard />
            </ProtectedRoute>
          }
        />

        {/* Fallback */}

        <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
