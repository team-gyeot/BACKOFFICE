import type { InputHTMLAttributes, ReactNode } from 'react'
import checkIcon from '@/assets/icons/check.svg'
import { boxStyle, iconStyle, inputStyle, labelStyle, wrapStyle } from './Checkbox.css.ts'
import { cn } from '@/utils/cn'

export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  children?: ReactNode
}

export function Checkbox({ children, className, checked, ...props }: CheckboxProps) {
  return (
    <label className={cn(wrapStyle, className)}>
      <input type="checkbox" className={inputStyle} checked={checked} {...props} />
      <span className={boxStyle} aria-hidden="true">
        {checked ? (
          <img src={checkIcon} alt="" width={14} height={14} className={iconStyle} />
        ) : null}
      </span>
      {children ? <span className={labelStyle}>{children}</span> : null}
    </label>
  )
}
