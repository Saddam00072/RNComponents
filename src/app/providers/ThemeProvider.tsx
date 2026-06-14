import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useColorScheme } from 'react-native';
import {
  DEFAULT_THEME_MODE,
  DEV_THEME_OVERRIDE,
} from '../../core/config/appConfig';
import { themeStorage } from '../../core/storage/themeStorage';
import { AppTheme, ThemeMode, darkTheme, lightTheme } from '../../core/theme';

// ─── Context Types ────────────────────────────────────────────────────────────

interface ThemeContextValue {
  theme: AppTheme;
  /** The user-chosen mode: 'light' | 'dark' | 'system' */
  themeMode: ThemeMode;
  /**
   * Single boolean that drives the resolved appearance.
   * true  → effective dark mode is ON
   * false → effective dark mode is OFF
   */
  isDark: boolean;
  /** true while the persisted preference is being loaded on first mount */
  isThemeReady: boolean;
  /** Set theme mode — automatically persisted to storage (ignored in DEV override) */
  setThemeMode: (mode: ThemeMode) => void;
  /** Toggle light ↔ dark (leaves 'system' mode and resolves first) */
  toggleDark: () => void;
}

// ─── Context ──────────────────────────────────────────────────────────────────

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

// ─── Provider ─────────────────────────────────────────────────────────────────

interface ThemeProviderProps {
  children: React.ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const systemScheme = useColorScheme();

  /**
   * Priority order:
   *   1. DEV_THEME_OVERRIDE (only in __DEV__, when non-null)
   *   2. User's persisted preference (loaded from AsyncStorage)
   *   3. DEFAULT_THEME_MODE (first launch / no saved preference)
   */
  const devOverride = __DEV__ ? DEV_THEME_OVERRIDE : null;

  const [themeMode, setThemeModeState] = useState<ThemeMode>(
    devOverride ?? DEFAULT_THEME_MODE,
  );
  const [isThemeReady, setIsThemeReady] = useState<boolean>(!!devOverride);

  // Load persisted user preference on mount (skipped when DEV override is active)
  useEffect(() => {
    if (devOverride) {
      return; // dev override wins — skip storage read
    }
    themeStorage.get().then(saved => {
      if (saved) {
        setThemeModeState(saved);
      }
      setIsThemeReady(true);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync immediately when DEV_THEME_OVERRIDE changes (Fast Refresh preserves
  // useState, so the initial value alone won't update after a file save).
  useEffect(() => {
    if (devOverride) {
      setThemeModeState(devOverride);
    }
  }, [devOverride]);

  const isDark = useMemo<boolean>(() => {
    if (themeMode === 'system') {
      return systemScheme === 'dark';
    }
    return themeMode === 'dark';
  }, [themeMode, systemScheme]);

  const theme = useMemo<AppTheme>(
    () => ({
      ...(isDark ? darkTheme : lightTheme),
      isDark,
      mode: themeMode,
    }),
    [isDark, themeMode],
  );

  const setThemeMode = useCallback(
    (mode: ThemeMode) => {
      setThemeModeState(mode);
      // In dev override mode, don't persist — it would confuse the next
      // non-override launch. In production, always persist.
      if (!devOverride) {
        themeStorage.set(mode);
      }
    },
    [devOverride],
  );

  const toggleDark = useCallback(() => {
    setThemeMode(
      themeMode === 'dark'
        ? 'light'
        : themeMode === 'light'
        ? 'dark'
        : systemScheme === 'dark'
        ? 'light'
        : 'dark',
    );
  }, [themeMode, systemScheme, setThemeMode]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      themeMode,
      isDark,
      isThemeReady,
      setThemeMode,
      toggleDark,
    }),
    [theme, themeMode, isDark, isThemeReady, setThemeMode, toggleDark],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used inside <ThemeProvider>');
  }
  return ctx;
}
