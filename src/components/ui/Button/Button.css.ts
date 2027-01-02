import { recipe } from '@vanilla-extract/recipes'
import { colors } from '@/styles/colors.css.ts'
import { vars } from '@/styles/vars.css.ts'

export const buttonRecipe = recipe({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: vars.space[2],
    border: '1px solid transparent',
    fontFamily: vars.fontFamily.sans,
    whiteSpace: 'nowrap',
    cursor: 'pointer',
    userSelect: 'none',
    selectors: {
      '&:disabled': {
        cursor: 'not-allowed',
        opacity: 0.45,
      },
    },
  },
  variants: {
    variant: {
      primary: {
        backgroundColor: colors.brand.accent,
        borderColor: colors.brand.accent,
        color: colors.brand.accentInk,
      },
      secondary: {
        backgroundColor: colors.brand.infoBg,
        borderColor: colors.brand.infoBg,
        color: colors.brand.accent,
      },
      outline: {
        backgroundColor: colors.brand.card,
        borderColor: colors.brand.line,
        color: colors.brand.ink,
      },
      caution: {
        backgroundColor: colors.brand.caution,
        color: colors.brand.accentInk,
      },
    },
    size: {
      lg: {
        height: '52px',
        padding: '0 24px',
        borderRadius: vars.radius.button,
        fontSize: vars.fontSize.md,
        fontWeight: vars.fontWeight.bold,
        lineHeight: '23px',
      },
      md: {
        height: '44px',
        padding: '0 20px',
        borderRadius: vars.radius.md,
        fontSize: '15px',
        fontWeight: vars.fontWeight.bold,
        lineHeight: '22px',
      },
      sm: {
        height: '40px',
        padding: '0 16px',
        borderRadius: vars.radius.md,
        fontSize: vars.fontSize.sm,
        fontWeight: vars.fontWeight.bold,
        lineHeight: '21px',
      },
    },
    fullWidth: {
      true: {
        width: '100%',
      },
    },
  },
  defaultVariants: {
    variant: 'primary',
    size: 'md',
    fullWidth: false,
  },
})
