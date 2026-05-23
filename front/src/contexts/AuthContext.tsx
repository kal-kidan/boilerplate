import React, {
  createContext,
  useState,
  useEffect,
  type ReactNode,
  useContext,
} from 'react';
import {
  signOut,
  refreshAccessToken,
  verifyAuth,
} from '../features/auth/utils/auth-client';
import { logger } from '../utils/logger';
import { User as AuthClientUser } from '../features/auth/types/user';
import { AppLoader, useMinBootDisplay } from '../components/loaders/AppLoader';

export type User = AuthClientUser;

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
  setUser: (user: User) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export { AuthContext };

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const showBootLoader = useMinBootDisplay(isLoading);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const verified = await verifyAuth();
        setUser(verified && verified._id ? verified : null);
      } catch (error) {
        logger.error('Auth check failed:', error);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    void checkAuth();
  }, []);

  const logout = async () => {
    try {
      await signOut();
    } catch (error) {
      logger.error('Logout failed:', error);
    } finally {
      setUser(null);
    }
  };

  const refreshUser = async () => {
    if (!user?._id) return;

    try {
      const updatedUser = await refreshAccessToken();
      if (updatedUser && updatedUser._id) {
        setUser(updatedUser);
      } else {
        await logout();
      }
    } catch (error) {
      logger.error('Failed to refresh user:', error);
    }
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    logout,
    refreshUser,
    setUser,
  };

  if (showBootLoader) {
    return (
      <AuthContext.Provider value={value}>
        <AppLoader headline="Loading…" />
      </AuthContext.Provider>
    );
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
