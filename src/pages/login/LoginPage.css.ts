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
      gridTemplateColumns: 'minmax(0, 1fr)',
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
  '@media': {
    '(max-width: 900px)': {
      minHeight: 'auto',
      padding: vars.space[6],
    },
  },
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
  '@media': {
    '(max-width: 900px)': {
      marginTop: vars.space[4],
      height: '80px',
      width: '80px',
    },
  },
})

export const sloganStyle = style({
  marginTop: '42px',
  fontSize: '30px',
  fontWeight: 900,
  lineHeight: '40.5px',
  letterSpacing: '-0.5px',
  '@media': {
    '(max-width: 900px)': {
      marginTop: vars.space[4],
      fontSize: vars.fontSize.xl,
      lineHeight: vars.lineHeight.tight,
    },
  },
})

export const brandCopyStyle = style({
  marginTop: vars.space[3],
  fontSize: '15px',
  lineHeight: '22px',
  color: colors.brand.accentMuted,
})

export const brandFootStyle = style({
  marginTop: 'auto',
  '@media': {
    '(max-width: 900px)': {
      marginTop: vars.space[4],
    },
  },
  fontSize: '13px',
  lineHeight: '19px',
  color: colors.brand.accentMuted,
})

export const panelStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space[3],
  alignItems: 'center',
  justifyContent: 'center',
  padding: `${vars.space[10]} ${vars.space[6]}`,
  '@media': {
    '(max-width: 900px)': {
      padding: vars.space[4],
    },
  },
})

export const cardStyle = style({
  display: 'flex',
  flexDirection: 'column',
  minWidth: 0,
  width: '400px',
  maxWidth: '100%',
  padding: vars.space[8],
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
  marginTop: vars.space[1],
  fontSize: '13px',
  lineHeight: '19px',
  color: colors.brand.muted,
})

export const formStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space[4],
  marginTop: vars.space[4],
})

export const accountErrorStyle = style({
  color: colors.error[300],
  fontSize: vars.fontSize.sm,
})

export const helpStyle = style({
  marginTop: vars.space[4],
  fontSize: '12.5px',
  lineHeight: '18px',
  textAlign: 'center',
  color: colors.brand.muted,
})
