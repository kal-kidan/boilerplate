import React, { useContext } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { AuthContext, AuthProvider } from '../contexts/AuthContext';
import { ThemeProvider } from '../contexts/ThemeContext';
import { AuthenticationPage } from '../features/auth';
import { ProtectedRoute } from '../features/auth/components/ProtectedRoute';
import { HomePage } from '../features/landing/pages/HomePage';
import PrivacyPolicyPage from '../features/landing/pages/PrivacyPolicyPage';
import TermsPage from '../features/landing/pages/TermsPage';
import { queryClient } from '../lib/queryClient';
import PlanPage from '../features/billing/pages/PlanPage';
import PlanSuccessPage from '../features/billing/pages/PlanSuccessPage';
import PaymentSettingsPage from '../features/billing/pages/PaymentSettingsPage';
import AccountSettingsPage from '../features/settings/pages/AccountSettingsPage';
import { ToastProvider } from '../components/ui/toast/ToastProvider';
import { AppLoader } from '../components/loaders/AppLoader';

const RootRedirect: React.FC = () => {
  const auth = useContext(AuthContext);
  if (!auth) {
    return <AppLoader headline="Loading…" />;
  }
  if (!auth.isAuthenticated) return <Navigate to="/home" replace />;
  return <Navigate to="/settings/account" replace />;
};

function AppRoutes() {
  return (
    <QueryClientProvider client={queryClient}>
      <ToastProvider>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<RootRedirect />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/privacy" element={<PrivacyPolicyPage />} />
            <Route path="/auth" element={<AuthenticationPage />} />

            <Route
              path="/plan"
              element={
                <ProtectedRoute>
                  <PlanPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/plan/success"
              element={
                <ProtectedRoute>
                  <PlanSuccessPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/settings/account"
              element={
                <ProtectedRoute>
                  <AccountSettingsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/settings/payment"
              element={
                <ProtectedRoute>
                  <PaymentSettingsPage />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AuthProvider>
      </ToastProvider>
    </QueryClientProvider>
  );
}

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
