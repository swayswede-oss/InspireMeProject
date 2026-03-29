import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';
import { User } from '../types/UserRole'; // Import your specific User type here

interface Auth {
  token: string | null;
  user: User | null; // Changed from any to User
}

interface AuthContextType {
  auth: Auth;
  user: User | null; // Shortcut to match your Navbar's "const { user } = useAuth()"
  login: (token: string, user: User) => void;
  logout: () => void;
}

interface AuthProviderProps {
  children: ReactNode;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [auth, setAuth] = useState<Auth>({ token: null, user: null });

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userString = localStorage.getItem('user');
    
    if (token && userString) {
      try {
        const user: User = JSON.parse(userString);
        setAuth({ token, user });
      } catch (e) {
        console.error("Failed to parse user from storage", e);
      }
    }
  }, []);

  const login = (token: string, user: User) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    setAuth({ token, user });
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setAuth({ token: null, user: null });
  };

  return React.createElement(
    AuthContext.Provider,
    { value: { auth, user: auth.user, login, logout } }, // Added 'user' shortcut here
    children
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
