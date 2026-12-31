import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/colors.css.ts'
import { vars } from '@/styles/vars.css.ts'

export const pageStyle = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: vars.space[2],
  minHeight: '100vh',
  padding: vars.space[8],
})

export const titleStyle = style({
  fontSize: vars.fontSize.xl,
  fontWeight: vars.fontWeight.bold,
})

export const descriptionStyle = style({
  fontSize: vars.fontSize.sm,
  color: colors.brand.muted,
  marginBottom: vars.space[2],
})
