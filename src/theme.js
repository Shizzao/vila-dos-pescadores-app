export const COLORS = {
  primary: '#1a5276',
  primaryDark: '#0d1b2a',
  primaryLight: '#2980b9',
  primarySoft: '#d4e6f1',
  accent: '#c8922a',
  accentLight: '#e8c870',
  bg: '#f4f5f7',
  card: '#ffffff',
  text: '#1a1a2e',
  textSecondary: '#666666',
  textMuted: '#999999',
  border: '#eaeaea',
  success: '#1e8449',
  warning: '#d4ac0d',
  danger: '#cb4335',
  info: '#2471a3',
  white: '#ffffff',
  overlay: 'rgba(0,0,0,0.75)',
};

export const FONTS = {
  title: { fontSize: 24, fontWeight: '700', color: COLORS.text },
  subtitle: { fontSize: 18, fontWeight: '700', color: COLORS.text },
  body: { fontSize: 16, color: COLORS.text, lineHeight: 24 },
  bodySmall: { fontSize: 14, color: COLORS.textSecondary },
  caption: { fontSize: 12, color: COLORS.textMuted },
  button: { fontSize: 17, fontWeight: '800', color: COLORS.white },
};

export const SHADOWS = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
};
