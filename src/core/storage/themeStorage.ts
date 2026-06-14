import AsyncStorage from '@react-native-async-storage/async-storage';
import { ThemeMode } from '../theme';

const KEY = '@app/theme_mode';

export const themeStorage = {
  /** Returns the persisted ThemeMode, or null if never saved. */
  get: async (): Promise<ThemeMode | null> => {
    try {
      const value = await AsyncStorage.getItem(KEY);
      if (value === 'light' || value === 'dark' || value === 'system') {
        return value;
      }
      return null;
    } catch {
      return null;
    }
  },

  /** Persists the user's chosen ThemeMode. */
  set: async (mode: ThemeMode): Promise<void> => {
    try {
      await AsyncStorage.setItem(KEY, mode);
    } catch {
      // storage errors are non-fatal
    }
  },

  /** Clears the persisted preference (resets to app default). */
  clear: async (): Promise<void> => {
    try {
      await AsyncStorage.removeItem(KEY);
    } catch {
      // storage errors are non-fatal
    }
  },
};
