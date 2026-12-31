import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Button } from './Button'

describe('Button', () => {
  it('버튼을 렌더링한다', () => {
    render(<Button>로그인</Button>)
    expect(screen.getByRole('button', { name: '로그인' })).toBeInTheDocument()
  })
})
