import { AppColors, DarkColors, LightColors } from './colors';
import { AppSpacing, spacing } from './spacing';
import { AppTypography, typography } from './typography';

// ─── Theme Mode ──────────────────────────────────────────────────────────────
// 'light'  → always light
// 'dark'   → always dark
// 'system' → follows the device setting
export type ThemeMode = 'light' | 'dark' | 'system';

// ─── Full Theme Shape ─────────────────────────────────────────────────────────
export interface AppTheme {
  colors: AppColors;
  spacing: AppSpacing;
  typography: AppTypography;
  /** Resolved boolean – true when the effective appearance is dark */
  isDark: boolean;
  /** The user-chosen mode */
  mode: ThemeMode;
}

// ─── Prebuilt themes ──────────────────────────────────────────────────────────
type ThemeBase = {
  colors: AppColors;
  spacing: AppSpacing;
  typography: AppTypography;
};

export const lightTheme: ThemeBase = {
  colors: LightColors,
  spacing,
  typography,
};

export const darkTheme: ThemeBase = {
  colors: DarkColors,
  spacing,
  typography,
};

export { DarkColors, LightColors, spacing, typography };
export type { AppColors, AppSpacing, AppTypography };
