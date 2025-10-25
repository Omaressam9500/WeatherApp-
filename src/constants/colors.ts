

export const Colors = {
  primary: '#2196F3',
  secondary: '#FFC107',
  secondaryDark: '#FF8F00',
  secondaryLight: '#FFF59D',
  background: '#f5f5f5',
  backgroundLight: '#ffffff',
  backgroundDark: '#e0e0e0',
  white: '#fff',
  textPrimary: '#333333',
  textSecondary: '#666666',
  textTertiary: '#999999',
  textLight: '#ffffff',
  border: '#e0e0e0',
  borderLight: '#f0f0f0',
  borderDark: '#cccccc',
  shadow: '#000000',
  buttonDanger: '#f44336',
  cardBackground: '#ffffff',
  weatherStormy: '#424242',
} as const;

export type ColorKey = keyof typeof Colors;
