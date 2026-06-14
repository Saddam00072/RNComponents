import { ThemeMode } from '../theme';

// ─── Development Override ─────────────────────────────────────────────────────
/**
 * DEV_THEME_OVERRIDE — only active when __DEV__ is true (Metro / debug builds).
 *
 * Use this to force a specific theme during development/testing WITHOUT
 * touching the user's persisted preference or the production code path.
 *
 *   'light'  → force light for this dev session
 *   'dark'   → force dark for this dev session
 *   'system' → follow device setting for this dev session
 *   null     → disabled; ThemeProvider uses the user's saved preference instead
 */
export const DEV_THEME_OVERRIDE: ThemeMode | null = 'light';

// ─── Production Defaults ──────────────────────────────────────────────────────
/**
 * DEFAULT_THEME_MODE — the mode applied on first launch (before the user
 * has ever saved a preference in the Settings screen).
 *
 * This is the production fallback for both Android and iOS.
 */
export const DEFAULT_THEME_MODE: ThemeMode = 'system';
