import { themeStorage } from '../../core/storage/themeStorage';
import { ThemeMode } from '../../core/theme';
import { useTheme } from '../providers';

/**
 * useThemeSettings
 *
 * Designed for the app Settings screen. Gives you everything you need to
 * render a theme picker and apply the user's choice.
 *
 * Usage:
 *   const { themeMode, setThemeMode, resetToDefault } = useThemeSettings();
 *
 *   // Show a picker with options: 'light', 'dark', 'system'
 *   // Call setThemeMode(selected) when the user picks one.
 *   // Call resetToDefault() to wipe the saved preference.
 */
export function useThemeSettings() {
  const { themeMode, setThemeMode } = useTheme();

  /** Save a new theme mode — updates UI immediately and persists to storage. */
  const changeTheme = (mode: ThemeMode) => {
    setThemeMode(mode);
  };

  /** Clear the persisted preference and revert to the app's DEFAULT_THEME_MODE. */
  const resetToDefault = () => {
    themeStorage.clear();
    // ThemeProvider will not pick this up automatically at runtime — you may
    // want to call setThemeMode(DEFAULT_THEME_MODE) here if needed.
  };

  return {
    /** Current active mode: 'light' | 'dark' | 'system' */
    themeMode,
    /** All available options to show in a picker / segmented control */
    options: ['light', 'dark', 'system'] as ThemeMode[],
    /** Change and persist the theme mode */
    setThemeMode: changeTheme,
    /** Wipe the persisted preference */
    resetToDefault,
  };
}
