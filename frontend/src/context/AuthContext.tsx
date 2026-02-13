import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { authApi } from '../api/authApi';
import type { ProfileUser } from '../types/auth';

interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: ProfileUser | null;
}

interface AuthContextValue extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    isAuthenticated: false,
    isLoading: true,
    user: null,
  });

  // Check if user is logged in on app start
  useEffect(() => {
    checkAuth();
  }, []);

  async function checkAuth() {
    const accessToken = localStorage.getItem('accessToken');
    const refreshToken = localStorage.getItem('refreshToken');

    // If we have neither token, user is logged out
    if (!accessToken && !refreshToken) {
      setState({ isAuthenticated: false, isLoading: false, user: null });
      return;
    }

    // First, try to use the current access token
    try {
      const data = await authApi.getProfile();
      setState({
        isAuthenticated: true,
        isLoading: false,
        user: data.user,
      });
      return;
    } catch {
      // Access token might be expired; we'll try to refresh below
    }

    // If we get here, access token failed. Try to use refresh token.
    if (!refreshToken) {
      // No refresh token available, clear everything
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      setState({ isAuthenticated: false, isLoading: false, user: null });
      return;
    }

    try {
      // Ask backend for a new access token
      const refreshData = await authApi.refresh(refreshToken as string);
      const newAccessToken = (refreshData as { accessToken: string }).accessToken;

      // Save new access token
      localStorage.setItem('accessToken', newAccessToken);

      // Try profile call again with the new access token
      const data = await authApi.getProfile();
      setState({
        isAuthenticated: true,
        isLoading: false,
        user: data.user,
      });
    } catch {
      // Refresh failed -> log the user out completely
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      setState({ isAuthenticated: false, isLoading: false, user: null });
    }
  }

  async function login(email: string, password: string) {
    try {
      const data = await authApi.login(email, password);
      // Save tokens
      localStorage.setItem('accessToken', data.accessToken);
      localStorage.setItem('refreshToken', data.refreshToken);
      // Get user profile
      const profileData = await authApi.getProfile();
      setState({
        isAuthenticated: true,
        isLoading: false,
        user: profileData.user,
      });
    } catch (error: any) {
      throw error;
    }
  }

  async function register(email: string, password: string) {
    try {
      await authApi.register(email, password);
      // After registration, automatically log in
      await login(email, password);
    } catch (error: any) {
      throw error;
    }
  }

  async function logout() {
    try {
      const refreshToken = localStorage.getItem('refreshToken');
      if (refreshToken) {
        await authApi.logout(refreshToken);
      }
    } catch (error) {
      // Ignore errors on logout
    } finally {
      // Clear tokens and state
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      setState({ isAuthenticated: false, isLoading: false, user: null });
    }
  }

  const value: AuthContextValue = {
    ...state,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
