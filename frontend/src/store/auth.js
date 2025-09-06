import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import axios from 'axios';

const API_URL = 'http://localhost:8000'; // Change if your backend runs elsewhere

// API functions
export const registerAPI = async (formData) => {
  try {
    const res = await axios.post(`${API_URL}/api/auth/register`, formData);
    console.log("Registration response:", res.data);
    return res.data;
  } catch (error) {
    throw error.response?.data || { message: 'Registration failed' };
  }
};

export const loginAPI = async (formData) => {
  try {
    const res = await axios.post(`${API_URL}/api/auth/login`, formData);
    const { token, user } = res.data;
    if (token) {
      localStorage.setItem('token', token);
    }
    return { token, user };
  } catch (error) {
    throw error.response?.data || { message: 'Login failed' };
  }
};

export const verifyTokenAPI = async (token) => {
  try {
    const res = await axios.get(`${API_URL}/api/auth/verify`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    return res.data;
  } catch (error) {
    throw error.response?.data || { message: 'Token verification failed' };
  }
};

// Zustand Auth Store
export const useAuthStore = create(
  persist(
    (set, get) => ({
      // State
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      // Actions
      setUser: (user) => set({ user, isAuthenticated: !!user }),
      
      setLoading: (isLoading) => set({ isLoading }),
      
      setError: (error) => set({ error }),
      
      clearError: () => set({ error: null }),

      // Login action
      login: async (email, password) => {
        try {
          set({ isLoading: true, error: null });
          
          const { token, user } = await loginAPI({ email, password });
          
          set({ 
            user, 
            isAuthenticated: true, 
            isLoading: false,
            error: null 
          });
          
          return { success: true, user };
        } catch (error) {
          const errorMessage = error.message || 'Login failed';
          set({ 
            user: null, 
            isAuthenticated: false, 
            isLoading: false,
            error: errorMessage 
          });
          return { success: false, error: errorMessage };
        }
      },

      // Register action
      register: async (userData) => {
        try {
          set({ isLoading: true, error: null });
          
          const { token, user } = await registerAPI(userData);
          
          if (token) {
            localStorage.setItem('token', token);
          }
          
          set({ 
            user, 
            isAuthenticated: true, 
            isLoading: false,
            error: null 
          });
          
          return { success: true, user };
        } catch (error) {
          const errorMessage = error.message || 'Registration failed';
          set({ 
            user: null, 
            isAuthenticated: false, 
            isLoading: false,
            error: errorMessage 
          });
          return { success: false, error: errorMessage };
        }
      },

      // Verify token on app start
      verifyToken: async () => {
        try {
          const token = localStorage.getItem('token');
          if (!token) {
            set({ isLoading: false });
            return;
          }

          set({ isLoading: true });
          
          const user = await verifyTokenAPI(token);
          
          set({ 
            user, 
            isAuthenticated: true, 
            isLoading: false,
            error: null 
          });
        } catch (error) {
          localStorage.removeItem('token');
          set({ 
            user: null, 
            isAuthenticated: false, 
            isLoading: false,
            error: null 
          });
        }
      },

      // Logout action
      logout: () => {
        localStorage.removeItem('token');
        set({ 
          user: null, 
          isAuthenticated: false, 
          isLoading: false,
          error: null 
        });
      },

      // Helper functions
      getDashboardPath: () => {
        const { user } = get();
        if (!user) return '/login';
        return user.role === 'doctor' ? '/doctor/dashboard' : '/patient/dashboard';
      },

      getProfilePath: () => {
        const { user } = get();
        if (!user) return '/login';
        return user.role === 'doctor' ? '/doctor/profile' : '/patient/profile';
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ 
        user: state.user, 
        isAuthenticated: state.isAuthenticated 
      }),
    }
  )
);
