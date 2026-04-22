import { create } from 'zustand';
import api from '../services/api';

interface User {
  id: string;
  name: string;
  email: string;
  role: { id: string; name: string } | null;
  theme_preference: string;
  email_notifications: boolean;
}

interface AppState {
  user: User | null;
  isAuthenticated: boolean;
  login: (token: string) => Promise<void>;
  logout: () => void;
  fetchUser: () => Promise<void>;
}

export const useStore = create<AppState>((set) => ({
  user: null,
  isAuthenticated: !!localStorage.getItem('token'),
  login: async (token) => {
    localStorage.setItem('token', token);
    set({ isAuthenticated: true });
    
    try {
      const res = await api.get('/users/me');
      set({ user: res.data });
    } catch (e) {
      localStorage.removeItem('token');
      set({ user: null, isAuthenticated: false });
    }
  },
  logout: () => {
    localStorage.removeItem('token');
    set({ user: null, isAuthenticated: false });
  },
  fetchUser: async () => {
    if (!localStorage.getItem('token')) return;
    try {
      const res = await api.get('/users/me');
      set({ user: res.data, isAuthenticated: true });
    } catch {
      localStorage.removeItem('token');
      set({ user: null, isAuthenticated: false });
    }
  }
}));
