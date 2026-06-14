import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text } from 'react-native';
import { useTheme } from '../../app/providers';
import { AppInput } from '../../shared/components/Input';

function Section({ title, color }: { title: string; color: string }) {
  return <Text style={[styles.section, { color }]}>{title}</Text>;
}

export function InputShowcaseScreen() {
  const { theme } = useTheme();

  const [text1, setText1] = useState('');
  const [text2, setText2] = useState('');
  const [text3, setText3] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [search, setSearch] = useState('');
  const [phone, setPhone] = useState('');
  const [bio, setBio] = useState('');
  const [filled1, setFilled1] = useState('');
  const [under1, setUnder1] = useState('');

  return (
    <ScrollView
      style={{ backgroundColor: theme.colors.background }}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      {/* ── Variants ────────────────────────────────────────────────────── */}
      <Section title="Variants" color={theme.colors.textSecondary} />

      <AppInput
        label="Outlined (default)"
        placeholder="Enter text…"
        value={text1}
        onChangeText={setText1}
        fullWidth
        marginHorizontal={16}
        marginTop={8}
        variant="outlined"
      />
      <AppInput
        label="Filled"
        placeholder="Enter text…"
        value={filled1}
        onChangeText={setFilled1}
        fullWidth
        marginHorizontal={16}
        marginTop={16}
        variant="filled"
        backgroundColor={theme.colors.surface}
      />
      <AppInput
        label="Underline"
        placeholder="Enter text…"
        value={under1}
        onChangeText={setUnder1}
        fullWidth
        marginHorizontal={16}
        marginTop={16}
        variant="underline"
      />

      {/* ── States ──────────────────────────────────────────────────────── */}
      <Section title="States" color={theme.colors.textSecondary} />

      <AppInput
        label="Error state"
        placeholder="Enter email…"
        value={email}
        onChangeText={setEmail}
        fullWidth
        marginHorizontal={16}
        marginTop={8}
        error
        errorText="Please enter a valid email address."
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <AppInput
        label="Success state"
        placeholder="Username"
        value={text2}
        onChangeText={setText2}
        fullWidth
        marginHorizontal={16}
        marginTop={16}
        success
        helperText="Username is available ✓"
      />
      <AppInput
        label="Disabled"
        placeholder="Not editable"
        value="Locked value"
        onChangeText={() => {}}
        fullWidth
        marginHorizontal={16}
        marginTop={16}
        disabled
      />
      <AppInput
        label="With helper text"
        placeholder="Your handle"
        value={text3}
        onChangeText={setText3}
        fullWidth
        marginHorizontal={16}
        marginTop={16}
        helperText="Only letters, numbers and underscores."
      />

      {/* ── Icons ───────────────────────────────────────────────────────── */}
      <Section title="Icons" color={theme.colors.textSecondary} />

      <AppInput
        label="Left vector icon"
        placeholder="Search…"
        value={search}
        onChangeText={setSearch}
        fullWidth
        marginHorizontal={16}
        marginTop={8}
        leftIconName="magnify"
        iconFamily="MaterialDesignIcons"
        iconSize={20}
      />
      <AppInput
        label="Right vector icon (tap)"
        placeholder="Phone number"
        value={phone}
        onChangeText={setPhone}
        fullWidth
        marginHorizontal={16}
        marginTop={16}
        keyboardType="phone-pad"
        rightIconName="close-circle"
        iconFamily="MaterialDesignIcons"
        iconSize={20}
        onRightIconPress={() => setPhone('')}
      />
      <AppInput
        label="Both icons"
        placeholder="Search people…"
        value={text2}
        onChangeText={setText2}
        fullWidth
        marginHorizontal={16}
        marginTop={16}
        leftIconName="account-search"
        rightIconName="filter-variant"
        iconFamily="MaterialDesignIcons"
        iconSize={20}
        onRightIconPress={() => Alert.alert('Filter pressed')}
      />
      <AppInput
        label="Left custom node"
        placeholder="Country code"
        value={phone}
        onChangeText={setPhone}
        fullWidth
        marginHorizontal={16}
        marginTop={16}
        keyboardType="phone-pad"
        leftIcon={<Text style={{ fontSize: 18 }}>🇺🇸</Text>}
      />

      {/* ── Password ────────────────────────────────────────────────────── */}
      <Section title="Password" color={theme.colors.textSecondary} />

      <AppInput
        label="Password"
        placeholder="Enter password…"
        value={password}
        onChangeText={setPassword}
        fullWidth
        marginHorizontal={16}
        marginTop={8}
        leftIconName="lock"
        iconFamily="MaterialDesignIcons"
        showPasswordToggle
        required
      />

      {/* ── Sizing ──────────────────────────────────────────────────────── */}
      <Section title="Sizing" color={theme.colors.textSecondary} />

      <AppInput
        placeholder="Height 40"
        value={text1}
        onChangeText={setText1}
        fullWidth
        marginHorizontal={16}
        marginTop={8}
        height={40}
        fontSize={13}
      />
      <AppInput
        placeholder="Height 60  ·  large text"
        value={text1}
        onChangeText={setText1}
        fullWidth
        marginHorizontal={16}
        marginTop={12}
        height={60}
        fontSize={18}
      />
      <AppInput
        placeholder="Fixed width 240"
        value={text1}
        onChangeText={setText1}
        width={240}
        alignSelf="center"
        marginTop={12}
      />

      {/* ── Appearance ──────────────────────────────────────────────────── */}
      <Section title="Appearance" color={theme.colors.textSecondary} />

      <AppInput
        label="Custom colors"
        placeholder="Purple focus"
        value={text2}
        onChangeText={setText2}
        fullWidth
        marginHorizontal={16}
        marginTop={8}
        borderRadius={24}
        focusBorderColor="#7c3aed"
        textColor="#7c3aed"
        backgroundColor={theme.colors.surface}
        borderWidth={1.5}
      />
      <AppInput
        label="Pill shape"
        placeholder="Rounded like a pill"
        value={text3}
        onChangeText={setText3}
        fullWidth
        marginHorizontal={16}
        marginTop={16}
        borderRadius={999}
        paddingHorizontal={20}
        backgroundColor={theme.colors.card}
        borderWidth={0}
        elevation={2}
      />
      <AppInput
        label="Sharp corners"
        placeholder="Square style"
        value={text1}
        onChangeText={setText1}
        fullWidth
        marginHorizontal={16}
        marginTop={16}
        borderRadius={4}
      />

      {/* ── Multiline ───────────────────────────────────────────────────── */}
      <Section title="Multiline" color={theme.colors.textSecondary} />

      <AppInput
        label="Bio"
        placeholder="Tell us about yourself…"
        value={bio}
        onChangeText={setBio}
        fullWidth
        marginHorizontal={16}
        marginTop={8}
        marginBottom={32}
        height={110}
        multiline
        numberOfLines={4}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: 48,
  },
  section: {
    marginTop: 24,
    marginHorizontal: 16,
    marginBottom: 4,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
});
