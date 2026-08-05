import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * Zustand UI store — theme toggle + global UI state.
 * Applies .dark / .light class to <html> on change.
 */
export const useUiStore = create(
  persist(
    (set, get) => ({
      theme: 'dark', // 'dark' | 'light'
      mobileMenuOpen: false,
      searchOpen: false,

      /** Toggle between dark and light, and update <html> class. */
      toggleTheme: () => {
        const next = get().theme === 'dark' ? 'light' : 'dark';
        document.documentElement.classList.remove('dark', 'light');
        document.documentElement.classList.add(next);
        set({ theme: next });
      },

      /** Apply stored theme on app mount. Called in main.jsx. */
      applyTheme: () => {
        const { theme } = get();
        document.documentElement.classList.remove('dark', 'light');
        document.documentElement.classList.add(theme);
      },

      setMobileMenuOpen: (val) => set({ mobileMenuOpen: val }),
      toggleMobileMenu: () => set({ mobileMenuOpen: !get().mobileMenuOpen }),

      setSearchOpen: (val) => set({ searchOpen: val }),
    }),
    { name: 'arobro-ui', partialize: (s) => ({ theme: s.theme }) }
  )
);
