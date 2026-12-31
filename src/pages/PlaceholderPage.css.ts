import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/colors.css.ts'
import { vars } from '@/styles/vars.css.ts'

export const pageStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space[1],
})

export const titleStyle = style({
  fontSize: vars.fontSize['2xl'],
  fontWeight: 900,
  lineHeight: '35px',
  letterSpacing: '-0.5px',
})

export const descriptionStyle = style({
  fontSize: '13px',
  lineHeight: '19px',
  color: colors.brand.muted,
})
