import { createStore } from 'zustand/vanilla'
import { useStore } from 'zustand'

export type AuthSession = {
  name: string
  role: string
}

type AuthState = {
  session: AuthSession | null
  isPreview: boolean
  startPreview: () => void
  signIn: (session: AuthSession) => void
  signOut: () => void
}

export const authStore = createStore<AuthState>((set) => ({
  session: null,
  isPreview: false,
  startPreview: () => set({ isPreview: true }),
  signIn: (session) => set({ session, isPreview: false }),
  signOut: () => set({ session: null, isPreview: false }),
}))

export function useAuthStore<T>(selector: (state: AuthState) => T) {
  return useStore(authStore, selector)
}
