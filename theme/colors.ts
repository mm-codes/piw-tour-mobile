export type ThemeMode = 'light' | 'dark';

export const sphfColors = {
  primary: {
    50: '#f8f8ff',
    100: '#f0f0ff',
    200: '#e8e8ff',
    300: '#d4d4ff',
    400: '#0f4ccc',
    500: '#203ea1',
    600: '#29378a',
    700: '#1f2960',
    800: '#1a2250',
    900: '#151b40',
  },
  secondary: {
    50: '#f0fdfa',
    100: '#ccfbf1',
    200: '#99f6e4',
    300: '#5eead4',
    400: '#2dd4bf',
    500: '#14b8a6',
    600: '#0d9488',
    700: '#0f766e',
    800: '#115e59',
    900: '#134e4a',
  },
  accent: {
    50: '#fffbeb',
    100: '#fef3c7',
    200: '#fde68a',
    300: '#fcd34d',
    400: '#fbbf24',
    500: '#f59e0b',
    600: '#d97706',
    700: '#b45309',
    800: '#92400e',
    900: '#78350f',
  },
  background: {
    light: '#f8fafc',
    dark: '#0f172a',
  },
  surface: {
    light: '#ffffff',
    dark: '#111827',
    raisedLight: '#ffffffee',
    raisedDark: '#1f2937ee',
  },
  text: {
    primaryLight: '#0f172a',
    secondaryLight: '#475569',
    mutedLight: '#6b7280',
    inverseLight: '#ffffff',
    primaryDark: '#f8fafc',
    secondaryDark: '#cbd5e1',
    mutedDark: '#94a3b8',
    inverseDark: '#0f172a',
  },
  border: {
    light: '#e5e7eb',
    strongLight: '#d1d5db',
    subtleLight: '#f1f5f9',
    dark: '#334155',
    strongDark: '#475569',
    subtleDark: '#1e293b',
  },
  status: {
    success: '#16a34a',
    warning: '#d97706',
    error: '#ef4444',
    info: '#0284c7',
  },
  // Signature brand gold from the live site (badges, dividers, hero rings).
  gold: '#FFD700',
} as const;

// Distinct hues used to color-code programs/categories, cycled by index so
// each card reads at a glance instead of blending into a single tint.
export const categoryPalette = [
  '#2563eb', // blue
  '#16a34a', // green
  '#9333ea', // purple
  '#ea580c', // orange
  '#0d9488', // teal
  '#4338ca', // indigo
] as const;

export const swahilipotFmColors = {
  primary: {
    50: '#ebf9ff',
    100: '#ccf1ff',
    200: '#99e3ff',
    300: '#5cd3ff',
    400: '#1fc2ff',
    500: '#00aeef',
    600: '#008bbf',
    700: '#006c94',
    800: '#004d69',
    900: '#003448',
  },
  secondary: {
    50: '#efeffb',
    100: '#d7d8f4',
    200: '#a6a9e8',
    300: '#656bd7',
    400: '#3038ba',
    500: '#242a8c',
    600: '#1b1f68',
    700: '#151851',
    800: '#10123c',
    900: '#0b0c2a',
  },
  accent: {
    50: '#fef2f2',
    100: '#fee2e2',
    200: '#fecaca',
    300: '#fca5a5',
    400: '#f87171',
    500: '#ef4444',
    600: '#dc2626',
    700: '#b91c1c',
    800: '#991b1b',
    900: '#7f1d1d',
  },
  highlight: {
    50: '#fff9f0',
    100: '#ffeed6',
    200: '#ffdaa8',
    300: '#ffbf66',
    400: '#f58320',
    500: '#f28c00',
    600: '#e75500',
    700: '#c27000',
    800: '#995900',
    900: '#704100',
  },
  player: {
    background: '#0b0c2a',
    backgroundActive: '#1b1f68',
    textOnPlayer: '#ffffff',
    panel: '#ffffff',
    panelBorder: '#e2e8f0',
    panelMuted: '#f8fafc',
    controlIcon: '#0f172a',
    liveBadge: '#fee2e2',
    liveDot: '#dc2626',
    liveText: '#b91c1c',
  },
  button: {
    primaryBackground: '#006c94',
    primaryBackgroundActive: '#004d69',
    primaryText: '#ffffff',
    secondaryBackground: '#f8fafc',
    secondaryBorder: '#e2e8f0',
    secondaryText: '#0f172a',
  },
} as const;

// Brand accent used for interactive/tinted UI (buttons, active chips, links),
// tuned per mode for contrast rather than reusing the raw primary scale.
export const accentTint = {
  light: sphfColors.primary[700],
  dark: '#93c5fd',
} as const;

// Success status pill (e.g. "Upcoming" events), tuned per mode for contrast.
export const successTint = {
  background: { light: '#dcfce7', dark: '#123f31' },
  text: { light: '#15803d', dark: '#4ade80' },
} as const;

// Error text on card/page surfaces, tuned per mode for contrast (raw
// sphfColors.status.error fails AA on light surfaces).
export const errorTint = {
  light: '#dc2626',
  dark: '#ef4444',
} as const;

export const appColors = {
  light: {
    text: sphfColors.text.primaryLight,
    textSecondary: sphfColors.text.secondaryLight,
    textMuted: sphfColors.text.mutedLight,
    background: sphfColors.background.light,
    surface: sphfColors.surface.light,
    surfaceRaised: sphfColors.surface.raisedLight,
    tint: sphfColors.primary[700],
    link: sphfColors.primary[700],
    tabIconDefault: '#94a3b8',
    tabIconSelected: sphfColors.primary[700],
    border: sphfColors.border.light,
    borderStrong: sphfColors.border.strongLight,
    borderSubtle: sphfColors.border.subtleLight,
    separator: '#eeeeee',
  },
  dark: {
    text: sphfColors.text.primaryDark,
    textSecondary: sphfColors.text.secondaryDark,
    textMuted: sphfColors.text.mutedDark,
    background: sphfColors.background.dark,
    surface: sphfColors.surface.dark,
    surfaceRaised: sphfColors.surface.raisedDark,
    tint: '#ffffff',
    link: '#7dd3fc',
    tabIconDefault: '#94a3b8',
    tabIconSelected: '#ffffff',
    border: sphfColors.border.dark,
    borderStrong: sphfColors.border.strongDark,
    borderSubtle: sphfColors.border.subtleDark,
    separator: 'rgba(255,255,255,0.1)',
  },
} as const;
