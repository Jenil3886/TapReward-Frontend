import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import PortalSelect from './pages/PortalSelect';
import BusinessLogin from './pages/auth/BusinessLogin';
import BusinessRegister from './pages/auth/BusinessRegister';
import CustomerLogin from './pages/auth/CustomerLogin';
import CustomerRegister from './pages/auth/CustomerRegister';
import BusinessDashboard from './pages/dashboard/BusinessDashboard';
import CustomerDashboard from './pages/dashboard/CustomerDashboard';

// Route guard for authenticated users (protected routes)
const ProtectedRoute: React.FC<{
  children: React.ReactNode;
  allowedRole: 'BUSINESS_OWNER' | 'CUSTOMER';
  redirectTo: string;
}> = ({ children, allowedRole, redirectTo }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen w-full bg-surface-container-low flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to={redirectTo} replace />;
  }

  if (user.role !== allowedRole) {
    const correctRedirect = user.role === 'CUSTOMER' ? '/dashboard/customer' : '/dashboard/business';
    return <Navigate to={correctRedirect} replace />;
  }

  return <>{children}</>;
};

// Route guard for unauthenticated users (auth screens)
const GuestRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen w-full bg-surface-container-low flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (user) {
    const correctRedirect = user.role === 'CUSTOMER' ? '/dashboard/customer' : '/dashboard/business';
    return <Navigate to={correctRedirect} replace />;
  }

  return <>{children}</>;
};

export const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        {/* Landing Portal Selector */}
        <Route path="/" element={<PortalSelect />} />

        {/* Business Authentication */}
        <Route
          path="/login/business"
          element={
            <GuestRoute>
              <BusinessLogin />
            </GuestRoute>
          }
        />
        <Route
          path="/register/business"
          element={
            <GuestRoute>
              <BusinessRegister />
            </GuestRoute>
          }
        />

        {/* Customer Authentication */}
        <Route
          path="/login/customer"
          element={
            <GuestRoute>
              <CustomerLogin />
            </GuestRoute>
          }
        />
        <Route
          path="/register/customer"
          element={
            <GuestRoute>
              <CustomerRegister />
            </GuestRoute>
          }
        />

        {/* Dashboards */}
        <Route
          path="/dashboard/business"
          element={
            <ProtectedRoute allowedRole="BUSINESS_OWNER" redirectTo="/login/business">
              <BusinessDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/customer"
          element={
            <ProtectedRoute allowedRole="CUSTOMER" redirectTo="/login/customer">
              <CustomerDashboard />
            </ProtectedRoute>
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;
