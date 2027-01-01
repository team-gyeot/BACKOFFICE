import { useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import gyeoti from '@/assets/brand/gyeoti.png'
import { APP_NAME, ROUTES } from '@/constants'
import { authStore } from '@/stores/authStore'
import { LoginForm } from './LoginForm'
import {
  brandCopyStyle,
  brandFootStyle,
  brandPanelStyle,
  brandStyle,
  gyeotiStyle,
  pageStyle,
  panelStyle,
  sloganStyle,
} from './LoginPage.css.ts'

export function LoginPage() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const isPreview = import.meta.env.DEV && params.get('preview') === '1'

  useEffect(() => {
    const { isPreview, signOut } = authStore.getState()
    if (isPreview) signOut()
  }, [])

  function openPreview() {
    authStore.getState().startPreview()
    navigate(ROUTES.assignments, { replace: true })
  }

  return (
    <div className={pageStyle}>
      <section className={brandPanelStyle}>
        <p className={brandStyle}>{APP_NAME}</p>
        <img src={gyeoti} alt="" width={150} height={148} className={gyeotiStyle} />
        <div>
          <p className={sloganStyle}>
            수업과 수업 사이,
            <br />
            청년의 한 달을 함께 봐요
          </p>
          <p className={brandCopyStyle}>청년의 뜰 시범 운영 · 재정메이트용</p>
        </div>
        <p className={brandFootStyle}>청년은 재정메이트가 보낸 초대 링크로만 들어올 수 있어요</p>
      </section>
      <section className={panelStyle}>
        <LoginForm onValidSubmit={isPreview ? openPreview : undefined} />
      </section>
    </div>
  )
}
