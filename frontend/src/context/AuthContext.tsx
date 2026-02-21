import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { User, UserRole, ROLE_DEFAULT_ROUTE } from '@/types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<{ success: boolean; defaultRoute: string }>;
  logout: () => void;
  isAuthenticated: boolean;
  hasAccess: (allowedRoles: UserRole[]) => boolean;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

const API_BASE = 'http://localhost:5001/api';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('fleetflow-user');
    const token = localStorage.getItem('fleetflow-token');
    if (savedUser && token) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    try {
      const response = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        setUser(data.user);
        localStorage.setItem('fleetflow-user', JSON.stringify(data.user));
        localStorage.setItem('fleetflow-token', data.token);
        return { success: true, defaultRoute: ROLE_DEFAULT_ROUTE[data.user.role as UserRole] };
      }
      return { success: false, defaultRoute: '/login' };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, defaultRoute: '/login' };
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('fleetflow-user');
    localStorage.removeItem('fleetflow-token');
  }, []);

  const hasAccess = useCallback((allowedRoles: UserRole[]) => {
    if (!user) return false;
    return allowedRoles.includes(user.role);
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user, hasAccess, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
