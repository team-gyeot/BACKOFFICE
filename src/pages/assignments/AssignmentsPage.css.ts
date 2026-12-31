import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/colors.css.ts'
import { vars } from '@/styles/vars.css.ts'

export const pageStyle = style({
  display: 'flex',
  flexDirection: 'column',
  minHeight: 'calc(100vh - 47px)',
})

export const headerStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0px',
})

export const headerRowStyle = style({
  display: 'flex',
  alignItems: 'flex-end',
  justifyContent: 'space-between',
  gap: vars.space[4],
})

export const titleStyle = style({
  fontSize: vars.fontSize['2xl'],
  fontWeight: 900,
  lineHeight: '35px',
  letterSpacing: '-0.5px',
})

export const headerMetaStyle = style({
  fontSize: '13px',
  fontWeight: vars.fontWeight.medium,
  lineHeight: '19px',
  color: colors.brand.muted,
})

export const subtitleStyle = style({
  marginTop: '0px',
  fontSize: '13px',
  lineHeight: '19px',
  color: colors.brand.muted,
})

export const layoutStyle = style({
  display: 'grid',
  gridTemplateColumns: '300px minmax(0, 1fr)',
  gap: '16px',
  marginTop: '16px',
  alignItems: 'start',
  '@media': {
    '(max-width: 1100px)': {
      gridTemplateColumns: '1fr',
    },
  },
})

export const leftColumnStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
})

export const rightColumnStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
})

export const cardStyle = style({
  padding: '16px 17px',
  border: `1px solid ${colors.brand.cardLine}`,
  borderRadius: vars.radius.card,
  backgroundColor: colors.brand.card,
})

export const cardTitleStyle = style({
  fontSize: '15px',
  fontWeight: vars.fontWeight.bold,
  lineHeight: '22px',
})

export const inviteBoxStyle = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  height: '42px',
  marginTop: '11px',
  padding: '0 15px',
  border: `1px solid ${colors.brand.line}`,
  borderRadius: vars.radius.md,
  fontSize: '13px',
  fontWeight: vars.fontWeight.medium,
  color: colors.brand.ink,
})

export const inviteLinkStyle = style({
  fontWeight: vars.fontWeight.bold,
  color: colors.brand.accent,
})

export const inviteHintStyle = style({
  marginTop: '8px',
  fontSize: '13px',
  lineHeight: '19px',
  color: colors.brand.muted,
})

export const listHeaderStyle = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginBottom: '8px',
})

export const listMetaStyle = style({
  fontSize: '13px',
  lineHeight: '19px',
  color: colors.brand.muted,
})

export const memberItemStyle = style({
  display: 'grid',
  gridTemplateColumns: '30px 1fr 6px auto',
  alignItems: 'center',
  columnGap: '10px',
  minHeight: '49px',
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
})

export const memberNameStyle = style({
  fontSize: vars.fontSize.sm,
  fontWeight: vars.fontWeight.bold,
  lineHeight: '21px',
})

export const statusDotStyle = style({
  width: '6px',
  height: '6px',
})

export const memberStatusStyle = style({
  fontSize: '12.5px',
  fontWeight: vars.fontWeight.bold,
  lineHeight: '18px',
  color: colors.brand.accent,
})

export const memberStatusPendingStyle = style({
  fontSize: '12.5px',
  fontWeight: vars.fontWeight.medium,
  lineHeight: '18px',
  color: '#8A958E',
})

export const sectionTitleStyle = style({
  fontSize: vars.fontSize.md,
  fontWeight: vars.fontWeight.bold,
  lineHeight: '23px',
})

export const assignmentListStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
})

export const assignmentCardStyle = style({
  display: 'grid',
  gridTemplateColumns: '26px 1fr auto',
  alignItems: 'center',
  gap: '14px',
  minHeight: '78.5px',
  padding: '16px 18px',
  border: `1px solid ${colors.brand.cardLine}`,
  borderRadius: vars.radius.card,
  backgroundColor: colors.brand.card,
  cursor: 'pointer',
})

export const assignmentCardActiveStyle = style({
  borderColor: colors.brand.accent,
})

export const assignmentIconStyle = style({
  width: '26px',
  height: '26px',
})

export const assignmentBodyStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0px',
})

export const assignmentTitleStyle = style({
  fontSize: '15px',
  fontWeight: vars.fontWeight.bold,
  lineHeight: '22px',
})

export const assignmentDescStyle = style({
  fontSize: '13px',
  lineHeight: '19px',
  color: colors.brand.muted,
})

export const fieldLabelStyle = style({
  display: 'block',
  marginBottom: '7px',
  fontSize: '13px',
  fontWeight: vars.fontWeight.medium,
  lineHeight: '19px',
  color: colors.brand.muted,
})

export const messageBoxStyle = style({
  width: '100%',
  minHeight: '58px',
  padding: '10px 15px',
  border: `1px solid ${colors.brand.line}`,
  borderRadius: vars.radius.md,
  resize: 'vertical',
  fontSize: '13.5px',
  lineHeight: '19.5px',
  color: colors.brand.ink,
})

export const actionRowStyle = style({
  display: 'grid',
  gridTemplateColumns: '230px 230px 1fr',
  gap: '14px',
  alignItems: 'end',
  '@media': {
    '(max-width: 1100px)': {
      gridTemplateColumns: '1fr',
    },
  },
})

export const selectStyle = style({
  width: '100%',
  height: '44px',
  padding: '0 15px',
  border: `1px solid ${colors.brand.line}`,
  borderRadius: vars.radius.md,
  backgroundColor: colors.brand.card,
  fontSize: vars.fontSize.sm,
  fontWeight: vars.fontWeight.bold,
})

export const footerNoteStyle = style({
  fontSize: '13px',
  lineHeight: '19px',
  color: colors.brand.muted,
})
