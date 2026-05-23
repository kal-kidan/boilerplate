import { AuthContext } from '../../../contexts/AuthContext';
import React, { JSX, useContext } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { getProtectedRouteSkeleton } from '../../../components/skeletons';
import { needsBillingPlanChoice } from '../utils/onboarding-status';

interface ProtectedRouteProps {
  children: JSX.Element;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const auth = useContext(AuthContext);

  if (!auth) {
    throw new Error('ProtectedRoute must be used within AuthProvider');
  }

  const { isAuthenticated, isLoading, user } = auth;
  const location = useLocation();

  if (isLoading) {
    return getProtectedRouteSkeleton(location.pathname);
  }

  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />;
  }

  if (needsBillingPlanChoice(user)) {
    const allowed = ['/plan', '/plan/success'];
    if (!allowed.includes(location.pathname)) {
      return <Navigate to="/plan" replace />;
    }
  }

  return children;
};
