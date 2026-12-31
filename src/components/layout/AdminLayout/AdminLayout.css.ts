import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/colors.css.ts'

export const layoutStyle = style({
  display: 'flex',
  minHeight: '100vh',
  backgroundColor: colors.brand.canvas,
})

export const mainStyle = style({
  flex: 1,
  minWidth: 0,
  overflow: 'auto',
})

export const contentStyle = style({
  minHeight: '100%',
  padding: '23px 28px 24px',
})
