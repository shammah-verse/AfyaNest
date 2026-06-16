import { create } from 'zustand';
import { UserRole } from '@/types';
import { supabase } from '@/lib/supabaseClient';

export interface AuthState {
  accessToken: string | null;
  user: any | null; // Using Supabase User object, mapped with custom metadata
  isLoading: boolean;
  error: string | null;
  
  // Actions
  initialize: () => void;
  setAuth: (token: string, user: any) => void;
  setUser: (user: any) => void;
  logout: () => Promise<void>;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  isAuthenticated: () => boolean;
  isSpecialist: () => boolean;
  isClient: () => boolean;
  isAdmin: () => boolean;
}

export const authStore = create<AuthState>((set, get) => ({
  accessToken: null,
  user: null,
  isLoading: true,
  error: null,

  initialize: () => {
    // 1. Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        set({ accessToken: session.access_token, user: session.user, isLoading: false });
      } else {
        set({ accessToken: null, user: null, isLoading: false });
      }
    });

    // 2. Listen for auth changes (login, logout)
    supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        set({ accessToken: session.access_token, user: session.user });
      } else {
        // Don't clear if we are using a mock token
        if (get().accessToken !== 'mock-jwt-token') {
          set({ accessToken: null, user: null });
        }
      }
    });
  },

  setAuth: (token: string, user: any) => {
    set({ accessToken: token, user, error: null });
  },

  setUser: (user: any) => {
    set({ user });
  },

  logout: async () => {
    await supabase.auth.signOut();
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
    const role = get().user?.user_metadata?.role;
    return role === UserRole.SPECIALIST;
  },

  isClient: () => {
    const role = get().user?.user_metadata?.role;
    return role === UserRole.CLIENT || !role; // Default
  },

  isAdmin: () => {
    const role = get().user?.user_metadata?.role;
    return role === UserRole.ADMIN;
  },
}));
