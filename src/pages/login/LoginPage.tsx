import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'
import gyeoti from '@/assets/brand/gyeoti.png'
import { Button } from '@/components/ui/Button/Button'
import { Checkbox } from '@/components/ui/Checkbox/Checkbox'
import { TextField } from '@/components/ui/TextField/TextField'
import { APP_NAME, ROUTES } from '@/constants'
import { authStore } from '@/stores/authStore'
import {
  brandCopyStyle,
  brandFootStyle,
  brandPanelStyle,
  brandStyle,
  cardStyle,
  cardTitleStyle,
  formStyle,
  gyeotiStyle,
  helpStyle,
  pageStyle,
  panelStyle,
  sloganStyle,
  subtitleStyle,
} from './LoginPage.css.ts'

export function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!email.trim() || !password.trim()) return

    // 로그인 API가 정해지기 전, 화면 이동만 확인하기 위한 임시 세션이다.
    authStore.getState().signIn({ name: '김OO', role: '재정메이트' }, remember)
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
        <form className={cardStyle} onSubmit={handleSubmit}>
          <div>
            <h1 className={cardTitleStyle}>재정메이트 로그인</h1>
            <p className={subtitleStyle}>팀 곁이 보내 드린 계정으로 들어와요</p>
          </div>
          <div className={formStyle}>
            <TextField
              label="이메일"
              name="email"
              type="email"
              autoComplete="username"
              placeholder="이메일 주소"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <TextField
              label="비밀번호"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="비밀번호"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            <Checkbox checked={remember} onChange={(event) => setRemember(event.target.checked)}>
              이 기기에서 로그인 유지
            </Checkbox>
            <Button type="submit" variant="primary" size="lg" fullWidth>
              로그인
            </Button>
          </div>
          <p className={helpStyle}>계정을 잊었다면 팀 곁 담당자에게 문의해 주세요</p>
        </form>
      </section>
    </div>
  )
}
