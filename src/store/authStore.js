import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import axios from 'axios';
import toast from 'react-hot-toast';

const API_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      signup: async (userData) => {
        try {
          const response = await api.post('/signup', userData);
          const { access_token } = response.data;
          
          api.defaults.headers.common['Authorization'] = `Bearer ${access_token}`;
          
          set({
            token: access_token,
            isAuthenticated: true,
            user: { email: userData.email, name: userData.name }
          });
          
          localStorage.setItem('token', access_token);
          toast.success('Signup successful!');
          return true;
        } catch (error) {
          toast.error(error.response?.data?.detail || 'Signup failed');
          return false;
        }
      },

      login: async (credentials) => {
        try {
          const response = await api.post('/login', credentials);
          const { access_token } = response.data;
          
          api.defaults.headers.common['Authorization'] = `Bearer ${access_token}`;
          
          set({
            token: access_token,
            isAuthenticated: true,
            user: { email: credentials.email }
          });
          
          localStorage.setItem('token', access_token);
          toast.success('Login successful!');
          return true;
        } catch (error) {
          toast.error(error.response?.data?.detail || 'Login failed');
          return false;
        }
      },

      logout: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false
        });
        localStorage.removeItem('token');
        delete api.defaults.headers.common['Authorization'];
        toast.success('Logged out successfully');
      }
    }),
    {
      name: 'auth-storage'
    }
  )
);

export { api };