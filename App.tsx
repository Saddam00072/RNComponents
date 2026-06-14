/**
 * RNSkeleton – App entry point
 *
 * ── Theme control ────────────────────────────────────────────────────────────
 *
 * DEV / testing  →  src/core/config/appConfig.ts
 *   Set DEV_THEME_OVERRIDE to 'light' | 'dark' | 'system' | null
 *   Only active in debug builds (__DEV__). Does NOT affect production.
 *
 * Production (user settings page)  →  call setThemeMode() from useTheme()
 *   setThemeMode('dark')    // user picks dark
 *   setThemeMode('light')   // user picks light
 *   setThemeMode('system')  // follow device
 *   The choice is automatically persisted via AsyncStorage.
 *
 * Default on first launch  →  DEFAULT_THEME_MODE in appConfig.ts
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootStack } from './src/app/navigation/stacks/RootStack';
import { ThemeProvider } from './src/app/providers';

function AppContent() {
  return (
    <NavigationContainer>
      <RootStack />
    </NavigationContainer>
  );
}

function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

export default App;
