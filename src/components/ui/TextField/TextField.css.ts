import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/colors.css.ts'
import { vars } from '@/styles/vars.css.ts'

export const wrapStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '7px',
})

export const labelStyle = style({
  fontSize: '13px',
  fontWeight: vars.fontWeight.medium,
  lineHeight: '19px',
  color: colors.brand.muted,
})

export const fieldStyle = style({
  display: 'flex',
  alignItems: 'center',
  height: '48px',
  padding: '0 15px',
  border: `1px solid ${colors.brand.line}`,
  borderRadius: vars.radius.md,
  backgroundColor: colors.brand.card,
  selectors: {
    '&:focus-within': {
      outline: `2px solid ${colors.brand.accent}`,
      outlineOffset: '2px',
    },
    '&:has(input[aria-invalid="true"])': {
      borderColor: colors.error[300],
    },
  },
})

export const errorStyle = style({
  color: colors.error[300],
  fontSize: vars.fontSize.xs,
})

export const inputStyle = style({
  width: '100%',
  border: 'none',
  background: 'transparent',
  fontSize: '15px',
  lineHeight: '22px',
  color: colors.brand.ink,
  selectors: {
    '&::placeholder': {
      color: '#8A958E',
    },
  },
})
