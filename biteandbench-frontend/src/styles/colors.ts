/**
 * Converts a hex color string (e.g. '#2E7D32' or '2E7D32') to an rgba string with alpha channel.
 */
export function hexToRgba(hex: string, alpha = 1): string {
  const cleanHex = hex.replace('#', '');
  const r = parseInt(cleanHex.substring(0, 2), 16);
  const g = parseInt(cleanHex.substring(2, 4), 16);
  const b = parseInt(cleanHex.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

const baseColors = {
  primary: '#2E7D32', // Natural leaf/forest green signifying healthy living and vitality
  primaryLight: '#4CAF50',
  primaryDark: '#1B5E20',
  primaryMuted: '#E8F5E9',
  background: '#FFFFFF',
  surface: '#F9FAFB',
  text: '#1F2937',
  textSecondary: '#6B7280',
  border: '#E5E7EB',
  card: '#FFFFFF',
  tabBarActive: '#2E7D32',
  tabBarInactive: '#9CA3AF',
  white: '#FFFFFF',
  shadow: '#000000',
  transparent: 'transparent',
  error: '#EF4444',
} as const;

export const colors = {
  ...baseColors,
  backdrop: hexToRgba(baseColors.shadow, 0.4),
  shadowCard: hexToRgba(baseColors.shadow, 0.04),
  shadowPrimary: hexToRgba(baseColors.primaryDark, 0.2),
  shadowDropdown: hexToRgba(baseColors.shadow, 0.12),
} as const;

export type Colors = typeof colors;

export default colors;
