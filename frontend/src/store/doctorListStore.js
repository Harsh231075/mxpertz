import { create } from 'zustand';
import axios from 'axios';

const API_URL = 'http://localhost:8000';

export const useDoctorListStore = create((set) => ({
  doctors: [],
  isLoading: false,
  error: null,

  fetchDoctors: async () => {
    set({ isLoading: true, error: null });
    try {
      const res = await axios.get(`${API_URL}/api/doctor/all`);
      set({ doctors: res.data.doctors || [], isLoading: false });
    } catch (err) {
      set({ error: err.response?.data?.message || 'Failed to fetch doctors', isLoading: false });
    }
  },
}));
