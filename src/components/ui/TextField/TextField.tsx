import { useId, type InputHTMLAttributes } from 'react'
import { errorStyle, fieldStyle, inputStyle, labelStyle, wrapStyle } from './TextField.css.ts'
import { cn } from '@/utils/cn'

export type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  error?: string
}

export function TextField({ label, id, className, error, ...props }: TextFieldProps) {
  const errorId = useId()
  const inputId = id ?? props.name ?? errorId + '-input'

  return (
    <div className={wrapStyle}>
      <label className={labelStyle} htmlFor={inputId}>
        {label}
      </label>
      <span className={fieldStyle}>
        <input
          id={inputId}
          className={cn(inputStyle, className)}
          {...props}
          aria-invalid={error ? true : props['aria-invalid']}
          aria-describedby={
            error ? cn(props['aria-describedby'], errorId) : props['aria-describedby']
          }
        />
      </span>
      {error && (
        <span id={errorId} className={errorStyle}>
          {error}
        </span>
      )}
    </div>
  )
}
