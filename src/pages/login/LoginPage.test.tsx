import { describe, expect, it, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { RedirectIfAuthenticated } from '@/features/auth/RedirectIfAuthenticated'
import { RequireAuth } from '@/features/auth/RequireAuth'
import { AdminLayout } from '@/components/layout/AdminLayout/AdminLayout'
import { AssignmentsPage } from '@/pages/assignments/AssignmentsPage'
import { LoginPage } from '@/pages/login/LoginPage'
import { authStore } from '@/stores/authStore'

function renderApp(route = '/login') {
  const router = createMemoryRouter(
    [
      {
        path: '/login',
        Component: RedirectIfAuthenticated,
        children: [{ index: true, Component: LoginPage }],
      },
      {
        path: '/',
        Component: RequireAuth,
        children: [
          {
            Component: AdminLayout,
            children: [{ path: 'assignments', Component: AssignmentsPage }],
          },
        ],
      },
    ],
    { initialEntries: [route] },
  )

  return render(<RouterProvider router={router} />)
}

describe('LoginPage', () => {
  beforeEach(() => {
    localStorage.clear()
    sessionStorage.clear()
    authStore.getState().signOut()
  })

  it('로그인하면 과제 내기 화면으로 이동한다', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.type(screen.getByLabelText('이메일'), 'mate@gyeot.test')
    await user.type(screen.getByLabelText('비밀번호'), 'password')
    await user.click(screen.getByRole('button', { name: '로그인' }))

    expect(await screen.findByRole('heading', { name: '과제 내기' })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: '백오피스 메뉴' })).toBeInTheDocument()
  })
})
