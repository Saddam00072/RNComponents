import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { RootStackNavProp } from '../../app/navigation/types';
import { useTheme } from '../../app/providers';
import { PrimaryButton } from '../../shared/components/Button';

export function HomeScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<RootStackNavProp<'Home'>>();

  return (
    <View style={[styles.root, { backgroundColor: theme.colors.background }]}>
      <Text style={[styles.title, { color: theme.colors.textPrimary }]}>
        Welcome to RNSkeleton
      </Text>
      <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
        Tap below to explore all component variants.
      </Text>

      <PrimaryButton
        label="View Button Showcase"
        onPress={() => navigation.navigate('ButtonShowcase')}
        fullWidth
        marginHorizontal={24}
        marginTop={32}
        height={54}
        borderRadius={14}
      />
      <PrimaryButton
        label="View Input Showcase"
        onPress={() => navigation.navigate('InputShowcase')}
        fullWidth
        marginHorizontal={24}
        marginTop={12}
        height={54}
        borderRadius={14}
        backgroundColor={theme.colors.secondary}
        pressedColor={theme.colors.secondaryVariant}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'center',
    paddingBottom: 48,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    textAlign: 'center',
    marginHorizontal: 24,
  },
  subtitle: {
    fontSize: 15,
    textAlign: 'center',
    marginTop: 10,
    marginHorizontal: 32,
  },
});
