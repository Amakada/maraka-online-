import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      token: null,
      
      initializeAuth: () => {
        // Zustand persist middleware handles this automatically
        const state = get()
        if (state.token && state.user) {
          set({ isAuthenticated: true })
        }
      },
      
      login: (userData, token) => {
        set({
          user: userData,
          isAuthenticated: true,
          token: token
        })
      },
      
      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          token: null
        })
        // Clear localStorage
        localStorage.removeItem('auth-storage')
      },
      
      updateUser: (userData) => {
        set({ user: userData })
      }
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
)
