import { createBrowserRouter, Navigate } from 'react-router'
import { AdminLayout, type RouteHandle } from '@/components/layout/AdminLayout/AdminLayout'
import { RedirectIfAuthenticated } from '@/features/auth/RedirectIfAuthenticated'
import { RequireAuth } from '@/features/auth/RequireAuth'
import { ROUTES } from '@/constants'
import { AssignmentsPage } from '@/pages/assignments/AssignmentsPage'
import { LoginPage } from '@/pages/login/LoginPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { SummaryPage } from '@/pages/summary/SummaryPage'
import { YouthPage } from '@/pages/youth/YouthPage'

export type { RouteHandle }

export const router = createBrowserRouter([
  {
    path: ROUTES.login,
    Component: RedirectIfAuthenticated,
    children: [
      {
        index: true,
        Component: LoginPage,
        handle: { title: '재정메이트 로그인' } satisfies RouteHandle,
      },
    ],
  },
  {
    path: '/',
    Component: RequireAuth,
    children: [
      {
        Component: AdminLayout,
        children: [
          {
            index: true,
            element: <Navigate to={ROUTES.assignments} replace />,
          },
          {
            path: 'assignments',
            Component: AssignmentsPage,
            handle: { title: '과제 내기' } satisfies RouteHandle,
          },
          {
            path: 'summary',
            Component: SummaryPage,
            handle: { title: '수업 전 요약' } satisfies RouteHandle,
          },
          {
            path: 'youth',
            Component: YouthPage,
            handle: { title: '담당 청년' } satisfies RouteHandle,
          },
        ],
      },
    ],
  },
  {
    path: '*',
    Component: NotFoundPage,
    handle: { title: '첫살림' } satisfies RouteHandle,
  },
])
