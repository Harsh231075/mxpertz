import { create } from 'zustand';
import axios from 'axios';

const API_URL = 'http://localhost:8000';

export const useDoctorStore = create((set, get) => ({
  // State
  user: null,
  doctor: null,
  isLoading: false,
  error: null,

  // Actions
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  clearError: () => set({ error: null }),

  // Get doctor profile
  getProfile: async () => {
    try {
      set({ isLoading: true, error: null });

      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_URL}/api/doctor/profile`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      // Save both user and doctor objects
      set({
        user: response.data.user || null,
        doctor: response.data.doctor || null,
        isLoading: false,
        error: null
      });

      return { success: true, user: response.data.user, doctor: response.data.doctor };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to fetch profile';
      set({
        user: null,
        doctor: null,
        isLoading: false,
        error: errorMessage
      });
      return { success: false, error: errorMessage };
    }
  },

  // Update doctor profile
  updateProfile: async (profileData) => {
    try {
      set({ isLoading: true, error: null });

      const token = localStorage.getItem('token');
      const response = await axios.put(`${API_URL}/api/doctor/profile`, profileData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      set({
        profile: response.data.doctor,
        isLoading: false,
        error: null
      });

      return { success: true, profile: response.data.doctor };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to update profile';
      set({
        isLoading: false,
        error: errorMessage
      });
      return { success: false, error: errorMessage };
    }
  },

  // Get doctor appointments
  getAppointments: async () => {
    try {
      set({ isLoading: true, error: null });

      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_URL}/api/doctor/appointments`, {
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
