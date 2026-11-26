// Shared colours and styles used across the app.

export const colors = {
  text: '#18181B',
  muted: '#52525B',
  background: '#FFFFFF',
  surface: '#F4F4F5',
  border: '#E4E4E7',
  accent: '#1D4ED8',
  dark: '#18181B',
  amber: '#FBBF24',
  urgent: '#B91C1C',
  urgentBg: '#FEF2F2',
  moderate: '#9A3412',
  moderateBg: '#FFEDD5',
  good: '#15803D',
};

export function severityColors(severity) {
  return severity === 'Check soon'
    ? { text: colors.urgent, bg: colors.urgentBg }
    : { text: colors.moderate, bg: colors.moderateBg };
}
