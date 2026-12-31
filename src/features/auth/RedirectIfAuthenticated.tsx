import { Navigate, Outlet } from 'react-router'
import { ROUTES } from '@/constants'
import { useAuthStore } from '@/stores/authStore'

export function RedirectIfAuthenticated() {
  const session = useAuthStore((state) => state.session)

  if (session) {
    return <Navigate to={ROUTES.assignments} replace />
  }

  return <Outlet />
}
