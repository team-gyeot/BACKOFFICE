import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/colors.css.ts'
import { vars } from '@/styles/vars.css.ts'

export const pageStyle = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(320px, 560px) 1fr',
  minHeight: '100vh',
  backgroundColor: colors.brand.canvas,
  '@media': {
    '(max-width: 900px)': {
      gridTemplateColumns: '1fr',
    },
  },
})

export const brandPanelStyle = style({
  display: 'flex',
  flexDirection: 'column',
  minHeight: '100vh',
  padding: '52px 56px 53px',
  backgroundColor: colors.brand.accent,
  color: colors.brand.accentInk,
})

export const brandStyle = style({
  fontSize: vars.fontSize['2xl'],
  fontWeight: 900,
  lineHeight: '35px',
})

export const gyeotiStyle = style({
  width: '150px',
  height: '147.5px',
  marginTop: '159px',
  objectFit: 'contain',
})

export const sloganStyle = style({
  marginTop: '42px',
  fontSize: '30px',
  fontWeight: 900,
  lineHeight: '40.5px',
  letterSpacing: '-0.5px',
})

export const brandCopyStyle = style({
  marginTop: '12px',
  fontSize: '15px',
  lineHeight: '22px',
  color: colors.brand.accentMuted,
})

export const brandFootStyle = style({
  marginTop: 'auto',
  fontSize: '13px',
  lineHeight: '19px',
  color: colors.brand.accentMuted,
})

export const panelStyle = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '40px 24px',
})

export const cardStyle = style({
  display: 'flex',
  flexDirection: 'column',
  width: '400px',
  maxWidth: '100%',
  padding: '32px 33px 34px',
  border: `1px solid ${colors.brand.cardLine}`,
  borderRadius: vars.radius.card,
  backgroundColor: colors.brand.card,
})

export const cardTitleStyle = style({
  fontSize: vars.fontSize['2xl'],
  fontWeight: 900,
  lineHeight: '35px',
  letterSpacing: '-0.5px',
})

export const subtitleStyle = style({
  marginTop: '4px',
  fontSize: '13px',
  lineHeight: '19px',
  color: colors.brand.muted,
})

export const formStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '15px',
  marginTop: '16px',
})

export const helpStyle = style({
  marginTop: '16px',
  fontSize: '12.5px',
  lineHeight: '18px',
  textAlign: 'center',
  color: colors.brand.muted,
})
