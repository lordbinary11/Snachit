type ThemeColorValues = { background: string; surface: string; field: string; ink: string; muted: string; divider: string; coral: string; subtle?: string; onAccent?: string };
let currentThemeColors: ThemeColorValues = { background: '#FFFFFF', surface: '#FFFEFA', field: '#F7F3EB', ink: '#222D40', muted: '#747985', divider: '#DDDCD5', coral: '#FC3844' };

export function setDesignThemeColors(nextColors: ThemeColorValues) { currentThemeColors = nextColors; }

export const colors = Object.defineProperties({}, {
  background: { enumerable: true, get: () => currentThemeColors.background },
  surface: { enumerable: true, get: () => currentThemeColors.surface },
  field: { enumerable: true, get: () => currentThemeColors.field },
  ink: { enumerable: true, get: () => currentThemeColors.ink },
  muted: { enumerable: true, get: () => currentThemeColors.muted },
  divider: { enumerable: true, get: () => currentThemeColors.divider },
  coral: { enumerable: true, get: () => currentThemeColors.coral },
}) as { readonly [K in keyof ThemeColorValues]-?: ThemeColorValues[K] };

export const fonts = {
  regular: 'Inter_400Regular',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
} as const;

// Reference sizes are scaled through useResponsiveMetrics().fontSize() so they
// remain legible while keeping the same typographic hierarchy on every device.
export const fontSizes = {
  label: 12,
  caption: 13,
  bodySmall: 13,
  body: 14,
  bodyLarge: 16,
  sectionTitle: 20,
  title: 23,
  display: 38,
} as const;
