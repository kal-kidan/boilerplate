import { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../../hooks/useAuth';
import { refreshAccessToken } from '../utils/auth-client';

export default function AuthGuard({ roles }: { roles?: string[] }) {
  const { isAuthenticated, isLoading, logout, setUser, user } = useAuth();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const check = async () => {
      if (!isAuthenticated) {
        try {
          const user = await refreshAccessToken();
          if (user && user._id) {
            setUser(user);
          } else {
            logout();
          }
        } catch (err) {
          console.error('Token refresh failed', err);
          logout();
        }
      }
      setIsChecking(false);
    };

    check();
  }, [isAuthenticated]);

  if (isLoading || isChecking) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to='/sign-in' replace />;
  }

  if (roles && (!user || !roles.includes(user.role || 'user'))) {
    return <Navigate to='/home' replace />;
  }

  return <Outlet />;
}
