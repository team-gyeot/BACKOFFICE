import { style } from '@vanilla-extract/css'
import { colors, vars } from '@/styles'

export const identity = style({
  display: 'flex',
  alignItems: 'center',
  gap: vars.space[2],
  fontWeight: vars.fontWeight.bold,
  overflowWrap: 'anywhere',
})

export const avatar = style({
  display: 'grid',
  placeItems: 'center',
  width: '30px',
  height: '30px',
  flexShrink: 0,
  backgroundColor: colors.brand.infoBg,
  color: colors.brand.accent,
  borderRadius: vars.radius.buttonLg,
})

export const alias = style({
  display: 'block',
  color: colors.brand.muted,
  fontSize: vars.fontSize.xs,
  fontWeight: vars.fontWeight.regular,
})

const status = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: vars.space[1],
  whiteSpace: 'nowrap',
  fontSize: vars.fontSize.xs,
})

export const active = style([
  status,
  { color: colors.brand.accent, fontWeight: vars.fontWeight.bold },
])
export const inactive = style([status, { color: colors.brand.muted }])
