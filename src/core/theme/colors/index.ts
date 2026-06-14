export interface AppColors {
  // Background
  background: string;
  surface: string;
  card: string;
  // Text
  textPrimary: string;
  textSecondary: string;
  textDisabled: string;
  textInverse: string;
  // Brand
  primary: string;
  primaryVariant: string;
  secondary: string;
  secondaryVariant: string;
  // Status
  success: string;
  warning: string;
  error: string;
  info: string;
  // Border
  border: string;
  divider: string;
  // Misc
  shadow: string;
  overlay: string;
  icon: string;
}

export const LightColors: AppColors = {
  // Background
  background: '#FFFFFF',
  surface: '#F5F5F5',
  card: '#FFFFFF',

  // Text
  textPrimary: '#1A1A1A',
  textSecondary: '#6B7280',
  textDisabled: '#9CA3AF',
  textInverse: '#FFFFFF',

  // Brand
  primary: '#6200EE',
  primaryVariant: '#3700B3',
  secondary: '#03DAC6',
  secondaryVariant: '#018786',

  // Status
  success: '#22C55E',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',

  // Border
  border: '#E5E7EB',
  divider: '#F3F4F6',

  // Misc
  shadow: '#000000',
  overlay: 'rgba(0,0,0,0.5)',
  icon: '#374151',
};

export const DarkColors: AppColors = {
  // Background
  background: '#121212',
  surface: '#1E1E1E',
  card: '#2C2C2C',

  // Text
  textPrimary: '#F9FAFB',
  textSecondary: '#9CA3AF',
  textDisabled: '#6B7280',
  textInverse: '#1A1A1A',

  // Brand
  primary: '#BB86FC',
  primaryVariant: '#3700B3',
  secondary: '#03DAC6',
  secondaryVariant: '#018786',

  // Status
  success: '#4ADE80',
  warning: '#FBBF24',
  error: '#F87171',
  info: '#60A5FA',

  // Border
  border: '#374151',
  divider: '#1F2937',

  // Misc
  shadow: '#000000',
  overlay: 'rgba(0,0,0,0.7)',
  icon: '#D1D5DB',
};
