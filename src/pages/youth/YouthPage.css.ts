import { style } from '@vanilla-extract/css'
import { colors, vars } from '@/styles'

export const page = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: vars.space[4],
})

export const header = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: vars.space[3],
  flexWrap: 'wrap',
})

const card = style({
  background: colors.brand.card,
  border: `1px solid ${colors.brand.cardLine}`,
  borderRadius: vars.radius.card,
})

export const metrics = style([
  card,
  {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    paddingBlock: vars.space[4],
    '@media': { '(max-width: 900px)': { gridTemplateColumns: 'repeat(2, 1fr)' } },
  },
])

export const metric = style({
  paddingInline: vars.space[4],
  fontSize: vars.fontSize.sm,
  color: colors.brand.muted,
  selectors: { '& + &': { borderLeft: `1px solid ${colors.brand.line}` } },
})

export const metricValue = style({ margin: 0 })

export const count = style({
  fontSize: vars.fontSize['2xl'],
  fontWeight: vars.fontWeight.bold,
  color: colors.brand.ink,
  marginRight: vars.space[1],
})

export const hint = style({ fontSize: vars.fontSize.xs, color: colors.brand.muted })

export const list = style([card, { overflowX: 'auto', paddingInline: vars.space[2] }])

export const table = style({
  width: '100%',
  minWidth: '960px',
  borderCollapse: 'collapse',
  textAlign: 'left',
  fontSize: vars.fontSize.sm,
  tableLayout: 'fixed',
})

export const column = style({
  padding: vars.space[3],
  color: colors.brand.muted,
  fontSize: vars.fontSize.xs,
  fontWeight: vars.fontWeight.medium,
})

export const personColumn = style([column, { width: '16%' }])
export const actionColumn = style([column, { width: '22%' }])

export const cell = style({
  padding: `${vars.space[2]} ${vars.space[3]}`,
  borderTop: `1px solid ${colors.brand.canvas}`,
})

export const actions = style({
  display: 'flex',
  gap: vars.space[2],
})

export const date = style({
  color: colors.brand.accent,
  textDecoration: 'underline',
  textUnderlineOffset: vars.space[1],
})

export const stale = style({ color: colors.brand.caution, fontWeight: vars.fontWeight.bold })

export const note = style({
  padding: vars.space[4],
  border: `1px solid ${colors.brand.line}`,
  borderRadius: vars.radius.card,
  background: colors.surface[3],
  fontSize: vars.fontSize.sm,
  color: colors.brand.muted,
})

export const noteTitle = style({
  fontSize: vars.fontSize.md,
  marginBottom: vars.space[1],
})

export const empty = style({
  display: 'grid',
  justifyItems: 'center',
  gap: vars.space[3],
  padding: vars.space[8],
})

export const dialog = style([
  card,
  {
    position: 'fixed',
    margin: 'auto',
    width: '360px',
    maxWidth: 'calc(100vw - 32px)',
    padding: vars.space[6],
    color: colors.brand.ink,
    boxShadow: vars.shadow.lg,
    selectors: { '&::backdrop': { background: vars.overlay } },
  },
])

export const dialogBody = style({
  display: 'grid',
  gap: vars.space[4],
  color: colors.brand.muted,
  fontSize: vars.fontSize.sm,
  overflowWrap: 'anywhere',
})

export const dialogTitle = style({ fontSize: vars.fontSize.lg })
export const buttons = style({ display: 'flex', gap: vars.space[3] })

export const linkBox = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: vars.space[2],
  padding: vars.space[2],
  borderRadius: vars.radius.md,
  backgroundColor: colors.brand.infoBg,
})

export const linkText = style({ overflowWrap: 'anywhere', color: colors.brand.ink })

export const error = style({ color: colors.error[500] })
