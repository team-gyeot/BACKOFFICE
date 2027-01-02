export const APP_NAME = '첫살림'

export const ROUTES = {
  login: '/login',
  assignments: '/assignments',
  summary: '/summary',
  youth: '/youth',
} as const

export const previewRoutes: readonly string[] = [ROUTES.assignments, ROUTES.youth]
