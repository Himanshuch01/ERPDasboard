/**
 * Authentication Context
 * Manages authentication state globally
 */

import React, { createContext, useState, useContext, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext(null);

// DEMO MODE - Set to true to test without backend
const DEMO_MODE = true;

// Demo users for testing
const DEMO_USERS = {
  'admin@test.com': { email: 'admin@test.com', password: 'admin123', name: 'Admin User', role: 'admin', _id: '1' },
  'faculty@test.com': { email: 'faculty@test.com', password: 'faculty123', name: 'Dr. Smith', role: 'faculty', _id: '2' },
  'student@test.com': { email: 'student@test.com', password: 'student123', name: 'John Doe', role: 'student', _id: '3' },
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Initialize auth state on mount
  useEffect(() => {
    if (token) {
      fetchUserProfile();
    } else {
      setLoading(false);
    }
  }, [token]);

  const fetchUserProfile = async () => {
    try {
      // DEMO MODE: Load user from localStorage
      if (DEMO_MODE) {
        const demoUser = localStorage.getItem('demoUser');
        if (demoUser) {
          setUser(JSON.parse(demoUser));
          setError(null);
        } else {
          setToken(null);
          localStorage.removeItem('token');
          setUser(null);
        }
        setLoading(false);
        return;
      }

      // Real API call
      
      // DEMO MODE: Mock registration
      if (DEMO_MODE) {
        await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API delay
        
        const newUser = {
          ...userData,
          _id: 'demo-' + Date.now(),
        };
        delete newUser.password;

        const mockToken = 'demo-token-' + Date.now();
        
        setToken(mockToken);
        setUser(newUser);
        localStorage.setItem('token', mockToken);
        localStorage.setItem('demoUser', JSON.stringify(newUser));
        setError(null);

        return { success: true, data: { data: { token: mockToken, user: newUser } } };
      }

      // Real API call
      const response = await authAPI.getProfile();
      setUser(response.data.data);
      setError(null);
    } catch (err) {
      console.error('Failed to fetch profile:', err);
      setToken(null);
      localStorage.removeItem('token');
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    try {
      setLoading(true);
      const response = await authAPI.register(userData);
      const { token: newToken, user: newUser } = response.data.data;

      setToken(newToken);
      setUser(newUser);
      localStorage.setItem('token', newToken);
      setError(null);

      return { success: true, data: response.data };
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Registration failed';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      setLoading(true);
      
      // DEMO MODE: Use mock authentication
      if (DEMO_MODE) {
        await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API delay
        
        const demoUser = DEMO_USERS[email.toLowerCase()];
        if (demoUser && demoUser.password === password) {
          const mockToken = 'demo-token-' + Date.now();
          const { password: _, ...userWithoutPassword } = demoUser;
          
          setToken(mockToken);
          setUser(userWithoutPassword);
          localStorage.setItem('token', mockToken);
          localStorage.setItem('demoUser', JSON.stringify(userWithoutPassword));
          setError(null);

          return { success: true, data: { data: { token: mockToken, user: userWithoutPassword } } };
        } else {
          throw new Error('Invalid email or password');
        }
      }

    localStorage.removeItem('demoUser');
      // Real API call
      const response = await authAPI.login({ email, password });
      const { token: newToken, user: newUser } = response.data.data;

      setToken(newToken);
      setUser(newUser);
      localStorage.setItem('token', newToken);
      setError(null);

      return { success: true, data: response.data };
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Login failed';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
    setError(null);
  };

  const updateProfile = async (profileData) => {
    try {
      setLoading(true);
      const response = await authAPI.updateProfile(profileData);
      setUser(response.data.data);
      setError(null);
      return { success: true, data: response.data };
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Profile update failed';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const isAuthenticated = !!token && !!user;

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        error,
        isAuthenticated,
        register,
        login,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export default AuthContext;
