import { axiosInstance, getAuthHeaders } from './axiosInstance';
import type { LoginResponse, ProfileResponse } from '../types/auth';

// Simple API functions
export const authApi = {
  // Register new user
  register: async (email: string, password: string) => {
    const response = await axiosInstance.post('/auth/register', { email, password });
    return response.data;
  },

  // Login user
  login: async (email: string, password: string) => {
    const response = await axiosInstance.post<LoginResponse>('/auth/login', { email, password });
    return response.data;
  },

  // Refresh access token
  refresh: async (refreshToken: string) => {
    const response = await axiosInstance.post('/auth/refresh', { refreshToken });
    return response.data;
  },

  // Logout user
  logout: async (refreshToken: string) => {
    const response = await axiosInstance.post('/auth/logout', { refreshToken });
    return response.data;
  },

  // Get user profile (protected route)
  getProfile: async () => {
    const response = await axiosInstance.get<ProfileResponse>('/profile', getAuthHeaders());
    return response.data;
  },
};
