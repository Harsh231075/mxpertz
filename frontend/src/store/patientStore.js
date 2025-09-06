import { create } from 'zustand';
import axios from 'axios';

const API_URL = 'http://localhost:8000';

export const usePatientStore = create((set, get) => ({
  // State
  user: null,
  patient: null,
  isLoading: false,
  error: null,

  // Actions
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  clearError: () => set({ error: null }),

  // Get patient profile
  getProfile: async () => {
    try {
      set({ isLoading: true, error: null });
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_URL}/api/patient/profile`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      set({
        user: response.data.user || null,
        patient: response.data.patient || null,
        isLoading: false,
        error: null
      });
      return { success: true, user: response.data.user, patient: response.data.patient };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to fetch profile';
      set({
        user: null,
        patient: null,
        isLoading: false,
        error: errorMessage
      });
      return { success: false, error: errorMessage };
    }
  },

  // Update patient profile
  updateProfile: async (profileData) => {
    try {
      set({ isLoading: true, error: null });

      const token = localStorage.getItem('token');
      const response = await axios.put(`${API_URL}/api/patient/profile`, profileData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      set({
        profile: response.data.patient,
        isLoading: false,
        error: null
      });

      return { success: true, profile: response.data.patient };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to update profile';
      set({
        isLoading: false,
        error: errorMessage
      });
      return { success: false, error: errorMessage };
    }
  },

  // Get patient appointments
  getAppointments: async () => {
    try {
      set({ isLoading: true, error: null });

      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_URL}/api/patient/appointments`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      set({ isLoading: false, error: null });
      return { success: true, appointments: response.data.appointments };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to fetch appointments';
      set({
        isLoading: false,
        error: errorMessage
      });
      return { success: false, error: errorMessage };
    }
  }
}));
