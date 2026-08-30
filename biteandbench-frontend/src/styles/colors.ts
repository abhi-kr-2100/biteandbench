export const colors = {
  primary: '#2E7D32', // Natural leaf/forest green signifying healthy living and vitality
  primaryLight: '#4CAF50',
  primaryDark: '#1B5E20',
  primaryMuted: '#E8F5E9',
  background: '#FFFFFF',
  surface: '#F9FAFB',
  text: '#1F2937',
  textSecondary: '#6B7280',
  border: '#E5E7EB',
  tabBarActive: '#2E7D32',
  tabBarInactive: '#9CA3AF',
} as const;

export type Colors = typeof colors;

export default colors;
