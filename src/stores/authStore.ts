import { create } from 'zustand';
import { User, UserRole } from '@/types';

export interface AuthState {
  accessToken: string | null;
  user: User | null;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  setAuth: (token: string, user: User) => void;
  setUser: (user: User) => void;
  logout: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  isAuthenticated: () => boolean;
  isSpecialist: () => boolean;
  isClient: () => boolean;
  isAdmin: () => boolean;
}

export const authStore = create<AuthState>((set, get) => ({
  accessToken: localStorage.getItem('accessToken'),
  user: localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')!) : null,
  isLoading: false,
  error: null,

  setAuth: (token: string, user: User) => {
    localStorage.setItem('accessToken', token);
    localStorage.setItem('user', JSON.stringify(user));
    set({ accessToken: token, user, error: null });
  },

  setUser: (user: User) => {
    localStorage.setItem('user', JSON.stringify(user));
    set({ user });
  },

  logout: () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('user');
    set({ accessToken: null, user: null, error: null });
  },

  setLoading: (loading: boolean) => {
    set({ isLoading: loading });
  },

  setError: (error: string | null) => {
    set({ error });
  },

  isAuthenticated: () => {
    return get().accessToken !== null && get().user !== null;
  },

  isSpecialist: () => {
    return get().user?.role === UserRole.SPECIALIST;
  },

  isClient: () => {
    return get().user?.role === UserRole.CLIENT;
  },

  isAdmin: () => {
    return get().user?.role === UserRole.ADMIN;
  },
}));
