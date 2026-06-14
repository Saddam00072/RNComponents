import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { ButtonShowcaseScreen } from '../../../features/dashboard/ButtonShowcaseScreen';
import { HomeScreen } from '../../../features/dashboard/HomeScreen';
import { InputShowcaseScreen } from '../../../features/dashboard/InputShowcaseScreen';
import { useTheme } from '../../providers';
import { RootStackParamList } from '../types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootStack() {
  const { theme, isDark } = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: theme.colors.surface },
        headerTintColor: theme.colors.textPrimary,
        headerTitleStyle: { fontWeight: '600' },
        contentStyle: { backgroundColor: theme.colors.background },
        statusBarStyle: isDark ? 'light' : 'dark',
        statusBarBackgroundColor: theme.colors.background,
        headerBackButtonDisplayMode: 'minimal',
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'RNSkeleton', headerBackTitle: '' }}
      />
      <Stack.Screen
        name="ButtonShowcase"
        component={ButtonShowcaseScreen}
        options={{ title: 'Button Variants' }}
      />
      <Stack.Screen
        name="InputShowcase"
        component={InputShowcaseScreen}
        options={{ title: 'Input Variants' }}
      />
    </Stack.Navigator>
  );
}
