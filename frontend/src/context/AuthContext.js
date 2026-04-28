import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('pb_user')) || null;
    } catch { return null; }
  });
  const [loading, setLoading] = useState(false);
  const [initializing, setInitializing] = useState(true);

  // Verify token on mount
  useEffect(() => {
    const token = localStorage.getItem('pb_token');
    if (token) {
      authService.getMe()
        .then(res => setUser(res.data.user))
        .catch(() => { localStorage.removeItem('pb_token'); localStorage.removeItem('pb_user'); })
        .finally(() => setInitializing(false));
    } else {
      setInitializing(false);
    }
  }, []);

  const login = useCallback(async (email, password) => {
    setLoading(true);
    try {
      const res = await authService.login({ email, password });
      const { token, user } = res.data;
      localStorage.setItem('pb_token', token);
      localStorage.setItem('pb_user', JSON.stringify(user));
      setUser(user);
      return { success: true, message: res.data.message };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || 'Login failed' };
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (formData) => {
    setLoading(true);
    try {
      const res = await authService.register(formData);
      const { token, user } = res.data;
      localStorage.setItem('pb_token', token);
      localStorage.setItem('pb_user', JSON.stringify(user));
      setUser(user);
      return { success: true, message: res.data.message };
    } catch (err) {
      const data = err.response?.data;
      return {
        success: false,
        message: data?.message || 'Registration failed',
        errors: data?.errors || [],
      };
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    try { await authService.logout(); } catch {}
    localStorage.removeItem('pb_token');
    localStorage.removeItem('pb_user');
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, initializing, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
