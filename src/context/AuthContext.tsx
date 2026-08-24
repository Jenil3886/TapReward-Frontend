import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../config/api';

export interface User {
  id: string;
  fullName: string;
  phone: string;
  email?: string;
  role: 'BUSINESS_OWNER' | 'CUSTOMER';
  avatarUrl?: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (accessToken: string, user: User) => void;
  logout: () => Promise<void>;
  updateUser: (user: User) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // Helper to set or delete Authorization header and sync with localStorage
  const setAuthHeader = (token: string | null) => {
    if (token) {
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      localStorage.setItem('accessToken', token);
    } else {
      delete api.defaults.headers.common['Authorization'];
      localStorage.removeItem('accessToken');
    }
  };

  const login = (accessToken: string, userData: User) => {
    setAuthHeader(accessToken);
    setUser(userData);
  };

  const logout = async () => {
    try {
      await api.post('/auth/logout');
    } catch (e) {
      console.error('Logout API call failed', e);
    } finally {
      setAuthHeader(null);
      setUser(null);
    }
  };

  const updateUser = (userData: User) => {
    setUser(userData);
  };

  useEffect(() => {
    const checkAuth = async () => {
      const storedToken = localStorage.getItem('accessToken');
      
      if (storedToken) {
        // If a token is in localStorage, set it in headers immediately before making any request
        api.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;
      }

      try {
        const response = await api.get('/auth/me');
        if (response.data?.success) {
          setUser(response.data.data);
        }
      } catch (error) {
        console.log('No active session found on startup.');
        // Clean up token if request fails and refresh rotation failed
        setAuthHeader(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();

    // Listen to force-logout event triggered from standard api client
    const handleForceLogout = () => {
      setAuthHeader(null);
      setUser(null);
    };

    window.addEventListener('auth:logout', handleForceLogout);
    return () => window.removeEventListener('auth:logout', handleForceLogout);
  }, []);

  return (
    <div className="w-full min-h-screen">
      <AuthContext.Provider value={{ user, loading, login, logout, updateUser }}>
        {children}
      </AuthContext.Provider>
    </div>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
export default AuthContext;
