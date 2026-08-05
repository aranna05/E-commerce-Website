import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Authentication state is persisted locally; credentials are sent only to the
// Express API, which returns a safe user profile (never a password hash).
export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
          const response = await fetch('/api/auth/login', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
          });
          const result = await response.json();
          if (!response.ok) throw new Error(result.message || 'Login failed');
          set({ user: result.user, token: result.token, isAuthenticated: true, isLoading: false });
          return { success: true };
        } catch (error) {
          set({ error: error.message, isLoading: false });
          return { success: false, error: error.message };
        }
      },

      signup: async (name, email, password) => {
        set({ isLoading: true, error: null });
        try {
          const response = await fetch('/api/auth/signup', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password }),
          });
          const result = await response.json();
          if (!response.ok) throw new Error(result.message || 'Registration failed');
          set({ user: result.user, token: result.token, isAuthenticated: true, isLoading: false });
          return { success: true };
        } catch (error) {
          set({ error: error.message, isLoading: false });
          return { success: false, error: error.message };
        }
      },

      logout: () => set({ user: null, token: null, isAuthenticated: false, error: null }),
      clearError: () => set({ error: null }),
    }),
    { name: 'arobro-auth' }
  )
);
