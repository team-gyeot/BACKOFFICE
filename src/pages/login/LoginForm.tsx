import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/Button/Button'
import { Checkbox } from '@/components/ui/Checkbox/Checkbox'
import { TextField } from '@/components/ui/TextField/TextField'
import {
  accountErrorStyle,
  cardStyle,
  cardTitleStyle,
  formStyle,
  helpStyle,
  subtitleStyle,
} from './LoginPage.css.ts'

type LoginFormProps = {
  onValidSubmit?: () => void
  isLoading?: boolean
  hasAccountError?: boolean
}

export function LoginForm({ onValidSubmit, isLoading, hasAccountError }: LoginFormProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)
  const [errors, setErrors] = useState<Record<string, string>>({})

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (isLoading) return

    const invalid = event.currentTarget.querySelectorAll<HTMLInputElement>('input:invalid')
    setErrors(
      Object.fromEntries(Array.from(invalid, (input) => [input.name, input.validationMessage])),
    )
    if (invalid.length) {
      invalid[0].focus()
      return
    }
    onValidSubmit?.()
  }

  function clearError(name: string) {
    if (errors[name]) setErrors({ ...errors, [name]: '' })
  }

  return (
    <form className={cardStyle} onSubmit={handleSubmit} noValidate>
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
          required
          value={email}
          error={errors.email}
          onChange={(event) => {
            setEmail(event.target.value)
            clearError('email')
          }}
        />
        <TextField
          label="비밀번호"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="비밀번호"
          required
          pattern=".*\S.*"
          value={password}
          error={errors.password}
          onChange={(event) => {
            setPassword(event.target.value)
            clearError('password')
          }}
        />
        <Checkbox checked={remember} onChange={(event) => setRemember(event.target.checked)}>
          이 기기에서 로그인 유지
        </Checkbox>
        {hasAccountError && (
          <p className={accountErrorStyle} role="alert">
            이메일 또는 비밀번호를 확인해 주세요
          </p>
        )}
        <Button type="submit" variant="primary" size="lg" fullWidth isLoading={isLoading}>
          로그인
        </Button>
      </div>
      <p className={helpStyle}>계정을 잊었다면 팀 곁 담당자에게 문의해 주세요</p>
    </form>
  )
}
