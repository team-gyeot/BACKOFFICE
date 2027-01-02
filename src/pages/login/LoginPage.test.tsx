import { afterEach, describe, expect, it, beforeEach, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { RedirectIfAuthenticated } from '@/features/auth/RedirectIfAuthenticated'
import { RequireAuth } from '@/features/auth/RequireAuth'
import { AdminLayout } from '@/components/layout/AdminLayout/AdminLayout'
import { AssignmentsPage } from '@/pages/assignments/AssignmentsPage'
import { SummaryPage } from '@/pages/summary/SummaryPage'
import { YouthPage } from '@/pages/youth/YouthPage'
import { LoginPage } from '@/pages/login/LoginPage'
import { LoginForm } from './LoginForm'
import { authStore } from '@/stores/authStore'
import { useYouthStore } from '@/stores/youthStore'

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
            children: [
              { path: 'assignments', Component: AssignmentsPage },
              { path: 'youth', Component: YouthPage },
              { path: 'summary', Component: SummaryPage },
            ],
          },
        ],
      },
    ],
    { initialEntries: [route] },
  )

  render(<RouterProvider router={router} />)
  return router
}

async function fillForm(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText('이메일'), 'mate@gyeot.test')
  await user.type(screen.getByLabelText('비밀번호'), 'password')
}

describe('LoginPage', () => {
  beforeEach(() => {
    localStorage.clear()
    sessionStorage.clear()
    authStore.getState().signOut()
  })

  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it('빈 입력과 잘못된 이메일을 안내하고 첫 오류에 초점을 둔다', async () => {
    const user = userEvent.setup()
    const router = renderApp('/login?preview=1')
    const email = screen.getByLabelText('이메일')
    const password = screen.getByLabelText('비밀번호')
    expect(password).toHaveAttribute('type', 'password')
    await user.click(screen.getByRole('button', { name: '로그인' }))
    expect(email).toHaveFocus()
    expect(email).toHaveAccessibleName('이메일')
    expect(password).toHaveAccessibleName('비밀번호')
    expect(email).toHaveAccessibleDescription()
    expect(password).toHaveAccessibleDescription()
    await user.type(email, 'invalid')
    await user.type(password, 'password{Enter}')
    expect(email).toHaveAttribute('aria-invalid', 'true')
    expect(password).not.toHaveAttribute('aria-invalid')
    expect(router.state.location.pathname).toBe('/login')
    await user.clear(email)
    await user.type(email, 'mate@gyeot.test{Enter}')
    expect(await screen.findByRole('heading', { name: '과제 내기' })).toBeInTheDocument()
  })

  it.each(['/login', '/login?preview=1'])(
    '일반 화면과 배포 환경에서는 %s 제출 후에도 로그인 화면에 머문다',
    async (route) => {
      if (route.includes('preview')) vi.stubEnv('DEV', false)
      const user = userEvent.setup()
      const router = renderApp(route)
      await fillForm(user)
      await user.click(screen.getByRole('button', { name: '로그인' }))
      expect(router.state.location.pathname).toBe('/login')
      expect(authStore.getState().isPreview).toBe(false)
      expect(authStore.getState().session).toBeNull()
    },
  )

  it.each([true, false])(
    '개발 미리보기에서만 과제 내기로 이동하고 프로필을 저장하지 않는다 (로그인 유지 %s)',
    async (remember) => {
      const user = userEvent.setup()
      const router = renderApp('/login?preview=1')
      const checkbox = screen.getByRole('checkbox', { name: '이 기기에서 로그인 유지' })
      expect(checkbox).toBeChecked()
      if (!remember) await user.click(checkbox)
      expect(checkbox).toHaveProperty('checked', remember)
      await fillForm(user)
      await user.click(screen.getByRole('button', { name: '로그인' }))
      expect(await screen.findByRole('heading', { name: '과제 내기' })).toBeInTheDocument()
      expect(screen.getByRole('navigation', { name: '백오피스 메뉴' })).toBeInTheDocument()
      expect(router.state.location.pathname).toBe('/assignments')
      expect(authStore.getState().session).toBeNull()
      expect(localStorage.length).toBe(0)
      expect(sessionStorage.length).toBe(0)
      expect(screen.queryByRole('link', { name: '수업 전 요약' })).not.toBeInTheDocument()
      await user.click(screen.getByRole('link', { name: '담당 청년' }))
      expect(await screen.findByRole('heading', { name: '담당 청년' })).toBeInTheDocument()
      expect(router.state.location.pathname).toBe('/youth')
      expect(authStore.getState().isPreview).toBe(true)
      await user.click(screen.getByRole('link', { name: '과제 내기' }))
      expect(await screen.findByRole('link', { name: /추가하기/ })).toBeInTheDocument()
      await user.click(screen.getByRole('link', { name: /추가하기/ }))
      expect(await screen.findByRole('heading', { name: '담당 청년' })).toBeInTheDocument()
      expect(authStore.getState().session).toBeNull()
      expect(localStorage.length).toBe(0)
      expect(sessionStorage.length).toBe(0)
    },
  )

  it('미리보기 중에도 구현 전인 요약 화면에 직접 접근하면 로그인을 요구한다', async () => {
    authStore.getState().startPreview()
    renderApp('/summary')
    expect(await screen.findByRole('heading', { name: '재정메이트 로그인' })).toBeInTheDocument()
    expect(authStore.getState().isPreview).toBe(false)
  })

  it('새 미리보기는 이전 명단 변경을 초기화한다', async () => {
    const user = userEvent.setup()
    useYouthStore.getState().stop('sky')
    renderApp('/login?preview=1')
    await fillForm(user)
    await user.click(screen.getByRole('button', { name: '로그인' }))
    expect(await screen.findByText('4명 참여 중')).toBeInTheDocument()
    expect(screen.queryByText('참여 중지')).not.toBeInTheDocument()
  })

  it.each(['/assignments', '/youth'])(
    '미리보기 없이 %s에 직접 접근하면 로그인으로 돌아간다',
    async (path) => {
      renderApp(path)
      expect(await screen.findByRole('heading', { name: '재정메이트 로그인' })).toBeInTheDocument()
    },
  )

  it('계정 오류를 표시하고 처리 중에는 중복 제출을 막는다', async () => {
    const user = userEvent.setup()
    const submit = vi.fn()
    const { rerender } = render(<LoginForm hasAccountError onValidSubmit={submit} />)
    expect(screen.getByRole('alert')).toHaveTextContent('이메일 또는 비밀번호를 확인해 주세요')
    await fillForm(user)
    rerender(<LoginForm isLoading onValidSubmit={submit} />)
    const button = screen.getByRole('button', { name: '처리 중…' })
    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('aria-busy', 'true')
    fireEvent.submit(button.closest('form')!)
    expect(submit).not.toHaveBeenCalled()
  })
})
