import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/colors.css.ts'
import { vars } from '@/styles/vars.css.ts'

export const sidebarStyle = style({
  display: 'flex',
  flexDirection: 'column',
  width: '216px',
  minHeight: '100vh',
  flexShrink: 0,
  backgroundColor: colors.brand.card,
  borderRight: `1px solid ${colors.brand.line}`,
})

export const brandStyle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  padding: '22px 22px 20px',
})

export const brandLogoStyle = style({
  width: '34px',
  height: '33.5px',
  objectFit: 'contain',
})

export const brandNameStyle = style({
  fontSize: '22px',
  fontWeight: 900,
  lineHeight: '32px',
  color: colors.brand.ink,
})

export const navStyle = style({
  display: 'flex',
  flexDirection: 'column',
  paddingTop: '2px',
})

export const itemStyle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  height: '44px',
  padding: '0 22px 0 25px',
  color: colors.brand.muted,
  fontSize: vars.fontSize.sm,
  fontWeight: vars.fontWeight.medium,
  lineHeight: '20.5px',
  borderLeft: '3px solid transparent',
})

export const itemActiveStyle = style({
  color: colors.brand.accent,
  fontWeight: vars.fontWeight.bold,
  borderLeftColor: colors.brand.accent,
})

export const iconStyle = style({
  width: '19px',
  height: '19px',
  flexShrink: 0,
})

export const previewStyle = style({
  marginTop: 'auto',
  padding: vars.space[4],
  color: colors.brand.muted,
  fontSize: vars.fontSize.xs,
})

export const profileStyle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  marginTop: 'auto',
  selectors: { [`${previewStyle} + &`]: { marginTop: 0 } },
  minHeight: '53px',
  padding: '12px 22px',
  borderTop: `1px solid ${colors.brand.canvas}`,
})

export const avatarStyle = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '30px',
  height: '30px',
  borderRadius: vars.radius.buttonLg,
  backgroundColor: colors.brand.infoBg,
  color: '#0F4A34',
  fontSize: '13px',
  fontWeight: vars.fontWeight.bold,
  lineHeight: '19px',
})

export const profileTextStyle = style({
  display: 'flex',
  flexDirection: 'column',
})

export const profileNameStyle = style({
  fontSize: '13px',
  fontWeight: vars.fontWeight.bold,
  lineHeight: '19px',
  color: colors.brand.ink,
})

export const profileMetaStyle = style({
  fontSize: vars.fontSize.xs,
  lineHeight: '17.5px',
  color: colors.brand.muted,
})
