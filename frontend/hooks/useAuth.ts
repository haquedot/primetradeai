'use client';

import { useDispatch, useSelector } from 'react-redux';
import { useCallback } from 'react';
import { authAPI } from '@/services/api';
import {
  setUser,
  setLoading,
  setError,
  clearUser,
  clearError,
} from '@/redux/authSlice';
import { RootState, AppDispatch } from '@/redux/store';
import { getToken, setToken, removeToken, isAuthenticated as checkAuth } from '@/lib/auth';

export const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { user, loading, error } = useSelector(
    (state: RootState) => state.auth
  );
  
  const isAuthenticated = checkAuth();

  const register = useCallback(
    async (data: {
      name: string;
      email: string;
      password: string;
      confirmPassword: string;
    }) => {
      dispatch(setLoading(true));
      try {
        const response = await authAPI.register(data);
        setToken(response.data.token);
        dispatch(setUser(response.data.user));
        return response.data;
      } catch (err: any) {
        const errorMsg =
          err.response?.data?.message || 'Registration failed';
        dispatch(setError(errorMsg));
        throw err;
      } finally {
        dispatch(setLoading(false));
      }
    },
    [dispatch]
  );

  const login = useCallback(
    async (data: { email: string; password: string }) => {
      dispatch(setLoading(true));
      try {
        const response = await authAPI.login(data);
        setToken(response.data.token);
        dispatch(setUser(response.data.user));
        return response.data;
      } catch (err: any) {
        const errorMsg =
          err.response?.data?.message || 'Login failed';
        dispatch(setError(errorMsg));
        throw err;
      } finally {
        dispatch(setLoading(false));
      }
    },
    [dispatch]
  );

  const getMe = useCallback(async () => {
    dispatch(setLoading(true));
    try {
      const response = await authAPI.getMe();
      dispatch(setUser(response.data.user));
      return response.data.user;
    } catch (err: any) {
      dispatch(setError(err.response?.data?.message || 'Failed to fetch user'));
      throw err;
    } finally {
      dispatch(setLoading(false));
    }
  }, [dispatch]);

  const updateProfile = useCallback(
    async (data: { name?: string; email?: string }) => {
      dispatch(setLoading(true));
      try {
        const response = await authAPI.updateProfile(data);
        dispatch(setUser(response.data.user));
        return response.data;
      } catch (err: any) {
        const errorMsg =
          err.response?.data?.message || 'Failed to update profile';
        dispatch(setError(errorMsg));
        throw err;
      } finally {
        dispatch(setLoading(false));
      }
    },
    [dispatch]
  );

  const logoutUser = useCallback(async () => {
    try {
      await authAPI.logout();
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      removeToken();
      dispatch(clearUser());
    }
  }, [dispatch]);

  const handleClearError = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  return {
    user,
    token: getToken(),
    loading,
    error,
    isAuthenticated,
    register,
    login,
    getMe,
    updateProfile,
    logout: logoutUser,
    clearError: handleClearError,
  };
};
