import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../app/providers';
import { PrimaryButton } from '../../shared/components/Button';

function Section({ title, color }: { title: string; color: string }) {
  return <Text style={[styles.section, { color }]}>{title}</Text>;
}

export function ButtonShowcaseScreen() {
  const { theme, isDark, toggleDark } = useTheme();
  const [loading, setLoading] = useState(false);

  const simulateLoad = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <ScrollView
      style={{ backgroundColor: theme.colors.background }}
      contentContainerStyle={styles.content}
    >
      {/* ── Sizing ──────────────────────────────────────────────────────── */}
      <Section title="Sizing" color={theme.colors.textSecondary} />

      <PrimaryButton
        label="Full Width (default height 52)"
        onPress={() => Alert.alert('Full Width')}
        fullWidth
        marginHorizontal={16}
        marginTop={8}
      />

      <PrimaryButton
        label="Tall  (height 64)"
        onPress={() => Alert.alert('Tall')}
        fullWidth
        marginHorizontal={16}
        marginTop={10}
        height={64}
      />

      <PrimaryButton
        label="Fixed 200 × 40"
        onPress={() => Alert.alert('Fixed')}
        width={200}
        height={40}
        alignSelf="center"
        marginTop={10}
      />

      {/* ── Corner radius ────────────────────────────────────────────────── */}
      <Section title="Corner Radius" color={theme.colors.textSecondary} />

      <PrimaryButton
        label="Sharp  (radius 4)"
        onPress={() => Alert.alert('Sharp')}
        fullWidth
        marginHorizontal={16}
        marginTop={8}
        borderRadius={4}
      />
      <PrimaryButton
        label="Rounded  (radius 14)"
        onPress={() => Alert.alert('Rounded')}
        fullWidth
        marginHorizontal={16}
        marginTop={10}
        borderRadius={14}
      />
      <PrimaryButton
        label="Pill  (radius 999)"
        onPress={() => Alert.alert('Pill')}
        fullWidth
        marginHorizontal={16}
        marginTop={10}
        borderRadius={999}
      />

      {/* ── Colors ──────────────────────────────────────────────────────── */}
      <Section title="Colors" color={theme.colors.textSecondary} />

      <PrimaryButton
        label="Theme Primary (default)"
        onPress={() => Alert.alert('Primary')}
        fullWidth
        marginHorizontal={16}
        marginTop={8}
      />
      <PrimaryButton
        label="Success  #22C55E"
        onPress={() => Alert.alert('Success')}
        fullWidth
        marginHorizontal={16}
        marginTop={10}
        backgroundColor={theme.colors.success}
        pressedColor="#16a34a"
      />
      <PrimaryButton
        label="Warning  #F59E0B"
        onPress={() => Alert.alert('Warning')}
        fullWidth
        marginHorizontal={16}
        marginTop={10}
        backgroundColor={theme.colors.warning}
        pressedColor="#d97706"
        textColor="#1a1a1a"
      />
      <PrimaryButton
        label="Error  #EF4444"
        onPress={() => Alert.alert('Error')}
        fullWidth
        marginHorizontal={16}
        marginTop={10}
        backgroundColor={theme.colors.error}
        pressedColor="#dc2626"
      />
      <PrimaryButton
        label="Custom Orange"
        onPress={() => Alert.alert('Custom')}
        fullWidth
        marginHorizontal={16}
        marginTop={10}
        backgroundColor="#FF6B00"
        pressedColor="#cc5500"
        borderRadius={28}
      />

      {/* ── Outlined / ghost ────────────────────────────────────────────── */}
      <Section title="Outlined / Ghost" color={theme.colors.textSecondary} />

      <PrimaryButton
        label="Outlined Primary"
        onPress={() => Alert.alert('Outlined')}
        fullWidth
        marginHorizontal={16}
        marginTop={8}
        backgroundColor="transparent"
        pressedColor={theme.colors.primary + '22'}
        borderColor={theme.colors.primary}
        borderWidth={2}
        textColor={theme.colors.primary}
      />
      <PrimaryButton
        label="Ghost (no border)"
        onPress={() => Alert.alert('Ghost')}
        fullWidth
        marginHorizontal={16}
        marginTop={10}
        backgroundColor="transparent"
        pressedColor={theme.colors.primary + '15'}
        textColor={theme.colors.primary}
      />

      {/* ── Text styling ────────────────────────────────────────────────── */}
      <Section title="Text Styling" color={theme.colors.textSecondary} />

      <PrimaryButton
        label="Large  fontSize 20  bold"
        onPress={() => Alert.alert('Large text')}
        fullWidth
        marginHorizontal={16}
        marginTop={8}
        fontSize={20}
        fontWeight="800"
      />
      <PrimaryButton
        label="uppercase + spacing"
        onPress={() => Alert.alert('Uppercase')}
        fullWidth
        marginHorizontal={16}
        marginTop={10}
        textTransform="uppercase"
        letterSpacing={2}
        fontSize={13}
      />

      {/* ── States ──────────────────────────────────────────────────────── */}
      <Section title="States" color={theme.colors.textSecondary} />

      <PrimaryButton
        label={loading ? 'Loading…' : 'Tap to Simulate Loading'}
        onPress={simulateLoad}
        fullWidth
        marginHorizontal={16}
        marginTop={8}
        loading={loading}
      />
      <PrimaryButton
        label="Disabled"
        onPress={() => {}}
        fullWidth
        marginHorizontal={16}
        marginTop={10}
        disabled
      />

      {/* ── Icons — custom node ──────────────────────────────────────────── */}
      <Section title="Icons — Custom Node" color={theme.colors.textSecondary} />

      <PrimaryButton
        label="Left Icon (emoji)"
        onPress={() => Alert.alert('Left')}
        fullWidth
        marginHorizontal={16}
        marginTop={8}
        leftIcon={<Text style={styles.icon}>🚀</Text>}
      />
      <PrimaryButton
        label="Right Icon (emoji)"
        onPress={() => Alert.alert('Right')}
        fullWidth
        marginHorizontal={16}
        marginTop={10}
        backgroundColor={theme.colors.success}
        pressedColor="#16a34a"
        rightIcon={<Text style={styles.icon}>→</Text>}
      />
      <PrimaryButton
        label="Both Icons"
        onPress={() => Alert.alert('Both')}
        fullWidth
        marginHorizontal={16}
        marginTop={10}
        backgroundColor={theme.colors.info}
        pressedColor="#2563eb"
        leftIcon={<Text style={styles.icon}>🔒</Text>}
        rightIcon={<Text style={styles.icon}>✓</Text>}
        iconGap={10}
      />

      {/* ── Icons — vector icons by name ─────────────────────────────────── */}
      <Section
        title="Icons — Vector Icons"
        color={theme.colors.textSecondary}
      />

      {/* MaterialDesignIcons left */}
      <PrimaryButton
        label="Home  (Material)"
        onPress={() => Alert.alert('Home')}
        fullWidth
        marginHorizontal={16}
        marginTop={8}
        leftIconName="home"
        iconFamily="MaterialDesignIcons"
        iconSize={20}
      />

      {/* MaterialDesignIcons right */}
      <PrimaryButton
        label="Send  (Material)"
        onPress={() => Alert.alert('Send')}
        fullWidth
        marginHorizontal={16}
        marginTop={10}
        backgroundColor={theme.colors.secondary}
        pressedColor="#018786"
        textColor="#000"
        rightIconName="send"
        iconFamily="MaterialDesignIcons"
        iconSize={20}
        iconColor="#000"
      />

      {/* Ionicons left */}
      <PrimaryButton
        label="Settings  (Ionicons)"
        onPress={() => Alert.alert('Settings')}
        fullWidth
        marginHorizontal={16}
        marginTop={10}
        backgroundColor={theme.colors.error}
        pressedColor="#dc2626"
        leftIconName="settings"
        iconFamily="Ionicons"
        iconSize={20}
      />

      {/* FontAwesome6 left */}
      <PrimaryButton
        label="Star  (FontAwesome6)"
        onPress={() => Alert.alert('Star')}
        fullWidth
        marginHorizontal={16}
        marginTop={10}
        backgroundColor="#FF6B00"
        pressedColor="#cc5500"
        leftIconName="star"
        iconFamily="FontAwesome6"
        iconSize={18}
      />

      {/* Both vector icons */}
      <PrimaryButton
        label="Download"
        onPress={() => Alert.alert('Download')}
        fullWidth
        marginHorizontal={16}
        marginTop={10}
        borderRadius={28}
        leftIconName="download"
        rightIconName="check-circle"
        iconFamily="MaterialDesignIcons"
        iconSize={20}
        iconGap={10}
      />

      {/* ── Icon Position ────────────────────────────────────────────────── */}
      <Section
        title="Icon Position — Vector"
        color={theme.colors.textSecondary}
      />

      <PrimaryButton
        label="Leading (vector)"
        onPress={() => Alert.alert('Leading vector')}
        fullWidth
        marginHorizontal={16}
        marginTop={8}
        leftIconName="star"
        iconFamily="MaterialDesignIcons"
        iconSize={20}
        iconPosition="leading"
      />
      <PrimaryButton
        label="Trailing (vector)"
        onPress={() => Alert.alert('Trailing vector')}
        fullWidth
        marginHorizontal={16}
        marginTop={10}
        leftIconName="arrow-right"
        iconFamily="MaterialDesignIcons"
        iconSize={20}
        iconPosition="trailing"
      />

      <Section
        title="Icon Position — Custom Node"
        color={theme.colors.textSecondary}
      />

      {/* Custom emoji — leading */}
      <PrimaryButton
        label="Get started"
        onPress={() => Alert.alert('Leading custom')}
        fullWidth
        marginHorizontal={16}
        marginTop={8}
        leftIcon={<Text style={styles.icon}>🚀</Text>}
        iconPosition="leading"
      />
      {/* Custom emoji — trailing */}
      <PrimaryButton
        label="Continue"
        onPress={() => Alert.alert('Trailing custom')}
        fullWidth
        marginHorizontal={16}
        marginTop={10}
        backgroundColor={theme.colors.info}
        pressedColor="#2563eb"
        leftIcon={<Text style={styles.icon}>→</Text>}
        iconPosition="trailing"
      />
      {/* Custom emoji — trailing with outlined style */}
      <PrimaryButton
        label="Send message"
        onPress={() => Alert.alert('Trailing outlined')}
        fullWidth
        marginHorizontal={16}
        marginTop={10}
        backgroundColor="transparent"
        pressedColor={theme.colors.success + '22'}
        borderColor={theme.colors.success}
        borderWidth={2}
        textColor={theme.colors.success}
        leftIcon={<Text style={styles.icon}>📨</Text>}
        iconPosition="trailing"
      />
      {/* Custom emoji — leading with error color */}
      <PrimaryButton
        label="Delete account"
        onPress={() => Alert.alert('Leading error')}
        fullWidth
        marginHorizontal={16}
        marginTop={10}
        backgroundColor={theme.colors.error}
        pressedColor="#dc2626"
        leftIcon={<Text style={styles.icon}>🗑️</Text>}
        iconPosition="leading"
      />

      {/* ── Edge icon layout ─────────────────────────────────────────────── */}
      <Section title="Edge Icon Layout" color={theme.colors.textSecondary} />

      {/* Leading edge — vector icon */}
      <PrimaryButton
        label="SIGN UP NOW"
        onPress={() => Alert.alert('Edge leading vector')}
        fullWidth
        marginHorizontal={16}
        marginTop={8}
        height={56}
        borderRadius={14}
        fontWeight="700"
        letterSpacing={1.5}
        textTransform="uppercase"
        leftIconName="check-bold"
        iconFamily="MaterialDesignIcons"
        iconSize={26}
        iconVariant="edge"
        iconPosition="leading"
      />

      {/* Trailing edge — vector icon */}
      <PrimaryButton
        label="NEXT STEP"
        onPress={() => Alert.alert('Edge trailing vector')}
        fullWidth
        marginHorizontal={16}
        marginTop={10}
        height={56}
        borderRadius={14}
        backgroundColor={theme.colors.success}
        pressedColor="#16a34a"
        fontWeight="700"
        letterSpacing={1.5}
        textTransform="uppercase"
        leftIconName="arrow-right"
        iconFamily="MaterialDesignIcons"
        iconSize={26}
        iconVariant="edge"
        iconPosition="trailing"
      />

      {/* Leading edge — custom node icon */}
      <PrimaryButton
        label="Get Started"
        onPress={() => Alert.alert('Edge leading custom')}
        fullWidth
        marginHorizontal={16}
        marginTop={10}
        height={56}
        borderRadius={14}
        backgroundColor={theme.colors.secondary}
        pressedColor={theme.colors.primaryVariant}
        fontSize={17}
        fontWeight="700"
        leftIcon={<Text style={styles.icon}>🚀</Text>}
        iconVariant="edge"
        iconPosition="leading"
        iconBoxColor="rgba(0,0,0,0.15)"
        dividerColor="rgba(0,0,0,0.2)"
      />

      {/* Trailing edge — custom node icon */}
      <PrimaryButton
        label="Send Message"
        onPress={() => Alert.alert('Edge trailing custom')}
        fullWidth
        marginHorizontal={16}
        marginTop={10}
        height={56}
        borderRadius={14}
        backgroundColor={theme.colors.error}
        pressedColor="#dc2626"
        fontSize={17}
        fontWeight="700"
        leftIcon={<Text style={styles.icon}>📨</Text>}
        iconVariant="edge"
        iconPosition="trailing"
        iconBoxColor="rgba(0,0,0,0.15)"
        dividerColor="rgba(0,0,0,0.2)"
      />

      {/* ── Spacing demo ────────────────────────────────────────────────── */}
      <Section
        title="Custom Margin / Padding"
        color={theme.colors.textSecondary}
      />

      <View
        style={{
          backgroundColor: theme.colors.surface,
          borderRadius: 12,
          margin: 16,
        }}
      >
        <PrimaryButton
          label="marginVertical 16  marginHorizontal 16  paddingHorizontal 48"
          onPress={() => Alert.alert('Spacing')}
          fullWidth
          marginVertical={16}
          marginHorizontal={16}
          paddingHorizontal={48}
          borderRadius={10}
        />
      </View>

      {/* ── Theme toggle ────────────────────────────────────────────────── */}
      <Section title="Theme" color={theme.colors.textSecondary} />

      <PrimaryButton
        label={isDark ? '☀️  Switch to Light Mode' : '🌙  Switch to Dark Mode'}
        onPress={toggleDark}
        fullWidth
        marginHorizontal={16}
        marginTop={8}
        marginBottom={40}
        backgroundColor={theme.colors.surface}
        textColor={theme.colors.textPrimary}
        borderColor={theme.colors.border}
        borderWidth={1}
        fontSize={15}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: 16,
  },
  section: {
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: 24,
    marginBottom: 4,
    marginHorizontal: 16,
  },
  icon: {
    fontSize: 18,
    lineHeight: 22,
  },
});
