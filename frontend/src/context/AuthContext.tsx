import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { authApi } from '../utils/api';

interface User {
  username: string;
  role: 'learner' | 'instructor' | 'admin';
  name: string;
  email: string;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    const loadUser = async () => {
      try {
        const storedToken = localStorage.getItem('armely_token');
        const storedUser = localStorage.getItem('armely_user');

        if (storedToken && storedUser) {
          // Verify token is still valid
          const result = await authApi.verify(storedToken);
          if (result.valid) {
            setToken(storedToken);
            setUser(JSON.parse(storedUser));
          } else {
            // Clear invalid data
            localStorage.removeItem('armely_token');
            localStorage.removeItem('armely_user');
          }
        }
      } catch (error) {
        console.error('Error loading user:', error);
        localStorage.removeItem('armely_token');
        localStorage.removeItem('armely_user');
      } finally {
        setIsLoading(false);
      }
    };

    loadUser();
  }, []);

  const login = async (username: string, password: string) => {
    try {
      const result = await authApi.login(username, password);

      if (result.success) {
        setUser(result.user);
        setToken(result.token);
        localStorage.setItem('armely_token', result.token);
        localStorage.setItem('armely_user', JSON.stringify(result.user));
        return { success: true };
      } else {
        return { success: false, error: result.error };
      }
    } catch (error: any) {
      const message = error.response?.data?.message || error.message || 'Login failed';
      return { success: false, error: message };
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('armely_token');
    localStorage.removeItem('armely_user');
  };

  const value = {
    user,
    token,
    isLoading,
    isAuthenticated: !!user,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

// HOC for protected routes
export function withAuth<P extends object>(
  Component: React.ComponentType<P>,
  allowedRoles?: ('learner' | 'instructor' | 'admin')[]
) {
  return function ProtectedRoute(props: P) {
    const { user, isLoading, isAuthenticated } = useAuth();

    if (isLoading) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-armely-blue border-t-transparent" />
        </div>
      );
    }

    if (!isAuthenticated) {
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
      return null;
    }

    if (allowedRoles && user && !allowedRoles.includes(user.role)) {
      if (typeof window !== 'undefined') {
        window.location.href = `/${user.role}`;
      }
      return null;
    }

    return <Component {...props} />;
  };
}
