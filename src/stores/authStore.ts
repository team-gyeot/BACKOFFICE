import { createStore } from 'zustand/vanilla'
import { useStore } from 'zustand'

const SESSION_KEY = 'gyeot-backoffice-session'
const REMEMBER_KEY = 'gyeot-backoffice-remember'

export type AuthSession = {
  name: string
  role: string
}

type AuthState = {
  session: AuthSession | null
  signIn: (session: AuthSession, remember: boolean) => void
  signOut: () => void
}

function readStoredSession(): AuthSession | null {
  const raw = localStorage.getItem(SESSION_KEY) ?? sessionStorage.getItem(SESSION_KEY)
  if (!raw) return null

  try {
    const parsed = JSON.parse(raw) as AuthSession
    if (typeof parsed.name === 'string' && typeof parsed.role === 'string') {
      return parsed
    }
  } catch {
    return null
  }

  return null
}

function persistSession(session: AuthSession | null, remember: boolean) {
  localStorage.removeItem(SESSION_KEY)
  sessionStorage.removeItem(SESSION_KEY)
  localStorage.removeItem(REMEMBER_KEY)

  if (!session) return

  const payload = JSON.stringify(session)
  if (remember) {
    localStorage.setItem(SESSION_KEY, payload)
    localStorage.setItem(REMEMBER_KEY, '1')
    return
  }

  sessionStorage.setItem(SESSION_KEY, payload)
}

export const authStore = createStore<AuthState>((set) => ({
  session: typeof window === 'undefined' ? null : readStoredSession(),
  signIn: (session, remember) => {
    persistSession(session, remember)
    set({ session })
  },
  signOut: () => {
    persistSession(null, false)
    set({ session: null })
  },
}))

export function useAuthStore<T>(selector: (state: AuthState) => T) {
  return useStore(authStore, selector)
}
