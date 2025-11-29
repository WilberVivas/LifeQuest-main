import { UI_CONFIG } from './constants';

export const theme = {
  colors: UI_CONFIG.COLORS,
  typography: UI_CONFIG.TYPOGRAPHY,
  spacing: UI_CONFIG.SPACING,
  borderRadius: UI_CONFIG.BORDER_RADIUS,
  shadows: UI_CONFIG.SHADOWS,
  animations: UI_CONFIG.ANIMATIONS,
} as const;

export type Theme = typeof theme;

// Utility functions for styling
export const getSpacing = (...values: (keyof typeof theme.spacing)[]): number[] => {
  return values.map(value => theme.spacing[value]);
};

export const getTypography = (size: keyof typeof theme.typography.fontSizes, weight: keyof typeof theme.typography.fontFamily = 'REGULAR') => {
  return {
    fontSize: theme.typography.fontSizes[size],
    fontFamily: theme.typography.fontFamily[weight],
  };
};

export const getShadow = (shadow: keyof typeof theme.shadows) => {
  return theme.shadows[shadow];
};

export const getBorderRadius = (radius: keyof typeof theme.borderRadius) => {
  return theme.borderRadius[radius];
};

// Preset styles
export const presetStyles = {
  container: {
    flex: 1,
    backgroundColor: theme.colors.BACKGROUND,
  },
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.BACKGROUND,
  },
  card: {
    backgroundColor: theme.colors.SURFACE,
    borderRadius: theme.borderRadius.DEFAULT,
    ...theme.shadows.DEFAULT,
  },
  button: {
    borderRadius: theme.borderRadius.MD,
    paddingVertical: theme.spacing.MD,
    paddingHorizontal: theme.spacing.LG,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textInput: {
    backgroundColor: theme.colors.SURFACE,
    borderRadius: theme.borderRadius.DEFAULT,
    borderWidth: 1,
    borderColor: theme.colors.BORDER,
    paddingHorizontal: theme.spacing.MD,
    paddingVertical: theme.spacing.SM,
    fontSize: theme.typography.fontSizes.BASE,
    color: theme.colors.TEXT_PRIMARY,
  },
} as const;

// Component variants
export const buttonVariants = {
  primary: {
    backgroundColor: theme.colors.PRIMARY,
    color: theme.colors.SURFACE,
  },
  secondary: {
    backgroundColor: theme.colors.SECONDARY,
    color: theme.colors.SURFACE,
  },
  success: {
    backgroundColor: theme.colors.SUCCESS,
    color: theme.colors.SURFACE,
  },
  warning: {
    backgroundColor: theme.colors.WARNING,
    color: theme.colors.SURFACE,
  },
  error: {
    backgroundColor: theme.colors.ERROR,
    color: theme.colors.SURFACE,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: theme.colors.PRIMARY,
    color: theme.colors.PRIMARY,
  },
  ghost: {
    backgroundColor: 'transparent',
    color: theme.colors.PRIMARY,
  },
} as const;

export type ButtonVariant = keyof typeof buttonVariants;