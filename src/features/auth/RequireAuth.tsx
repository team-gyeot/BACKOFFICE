import { Navigate, Outlet, useLocation } from 'react-router'
import { ROUTES } from '@/constants'
import { useAuthStore } from '@/stores/authStore'

export function RequireAuth() {
  const session = useAuthStore((state) => state.session)
  const isPreview = useAuthStore((state) => state.isPreview)
  const location = useLocation()

  const canPreview = import.meta.env.DEV && isPreview && location.pathname === ROUTES.assignments
  if (!session && !canPreview) {
    return <Navigate to={ROUTES.login} replace state={{ from: location.pathname }} />
  }

  return <Outlet />
}
