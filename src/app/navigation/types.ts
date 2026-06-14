import { NativeStackNavigationProp } from '@react-navigation/native-stack';

// ─── Root Stack ───────────────────────────────────────────────────────────────

export type RootStackParamList = {
  Home: undefined;
  ButtonShowcase: undefined;
  InputShowcase: undefined;
};

export type RootStackNavProp<T extends keyof RootStackParamList> =
  NativeStackNavigationProp<RootStackParamList, T>;
