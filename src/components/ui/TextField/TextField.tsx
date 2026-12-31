import type { InputHTMLAttributes } from 'react'
import { fieldStyle, inputStyle, labelStyle, wrapStyle } from './TextField.css.ts'
import { cn } from '@/utils/cn'

export type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
}

export function TextField({ label, id, className, ...props }: TextFieldProps) {
  const inputId = id ?? props.name

  return (
    <label className={wrapStyle} htmlFor={inputId}>
      <span className={labelStyle}>{label}</span>
      <span className={fieldStyle}>
        <input id={inputId} className={cn(inputStyle, className)} {...props} />
      </span>
    </label>
  )
}
