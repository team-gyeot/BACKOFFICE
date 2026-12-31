import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/colors.css.ts'
import { vars } from '@/styles/vars.css.ts'

export const wrapStyle = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
  cursor: 'pointer',
})

export const inputStyle = style({
  position: 'absolute',
  opacity: 0,
  width: '22px',
  height: '22px',
  margin: 0,
  cursor: 'pointer',
})

export const boxStyle = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '22px',
  height: '22px',
  borderRadius: vars.radius.sm,
  border: `1px solid ${colors.brand.line2}`,
  backgroundColor: colors.brand.card,
  flexShrink: 0,
  selectors: {
    [`${inputStyle}:checked + &`]: {
      backgroundColor: colors.brand.accent,
      borderColor: colors.brand.accent,
    },
    [`${inputStyle}:focus-visible + &`]: {
      outline: `2px solid ${colors.brand.accent}`,
      outlineOffset: '2px',
    },
  },
})

export const iconStyle = style({
  width: '14px',
  height: '14px',
})

export const labelStyle = style({
  fontSize: '13px',
  lineHeight: '19px',
  color: colors.brand.ink,
})
