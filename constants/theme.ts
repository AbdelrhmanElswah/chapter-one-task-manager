const light = {
  background: '#F5F6F4',
  surface: '#FFFFFF',
  border: '#DDE2DE',
  text: '#14201D',
  textMuted: '#5A6763',
  primary: '#0F6B5C',
  onPrimary: '#FFFFFF',
  primarySoft: '#DDEFEA',
  track: '#E5E9E6',
  tabSelected: '#FFFFFF',
  hero: '#103F38',
  onHero: '#F2FBF8',
  heroMuted: '#B2D3CB',
  heroTrack: '#2B5A52',
  heroAccent: '#7FE0CA',
  danger: '#B3261E',
  high: '#B3261E',
  medium: '#8A5200',
  low: '#2F5FA8',
  scrim: 'rgba(0, 0, 0, 0.5)',
  snackbar: '#1E2B28',
  onSnackbar: '#F2FBF8',
  snackbarAction: '#7FE0CA',
};

export type Colors = typeof light;
export type ColorToken = keyof Colors;

const dark: Colors = {
  background: '#0D1412',
  surface: '#17211E',
  border: '#2A3733',
  text: '#EEF4F1',
  textMuted: '#A0B0AA',
  primary: '#6FD6BF',
  onPrimary: '#06241E',
  primarySoft: '#1D3A34',
  track: '#1A2421',
  tabSelected: '#34443F',
  hero: '#133B34',
  onHero: '#F2FBF8',
  heroMuted: '#B2D3CB',
  heroTrack: '#2B5A52',
  heroAccent: '#7FE0CA',
  danger: '#FF9A90',
  high: '#FF9A90',
  medium: '#F2BC6B',
  low: '#9CC0FF',
  scrim: 'rgba(0, 0, 0, 0.6)',
  snackbar: '#E6EEEB',
  onSnackbar: '#14201D',
  snackbarAction: '#0F6B5C',
};

export const colors = { light, dark };

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 32 };

export const radius = { sm: 10, md: 14, lg: 22, full: 999 };

export const typography = {
  display: { fontSize: 40, lineHeight: 46, fontWeight: '700' },
  heading: { fontSize: 28, lineHeight: 34, fontWeight: '700' },
  title: { fontSize: 18, lineHeight: 24, fontWeight: '700' },
  bodyStrong: { fontSize: 16, lineHeight: 23, fontWeight: '600' },
  body: { fontSize: 15, lineHeight: 22, fontWeight: '400' },
  label: { fontSize: 14, lineHeight: 20, fontWeight: '600' },
  caption: { fontSize: 13, lineHeight: 18, fontWeight: '500' },
} as const;

export const layout = { maxWidth: 680, touchTarget: 44 };
