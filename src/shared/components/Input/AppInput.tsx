import React, { forwardRef, useState } from 'react';
import {
  DimensionValue,
  FlexAlignType,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import { useTheme } from '../../../app/providers';
import type { IconFamily } from '../Button/PrimaryButton';

// ─── Vector-icon helper (same lazy-load pattern as PrimaryButton) ─────────────

function resolveIconComponent(family: IconFamily) {
  switch (family) {
    case 'MaterialDesignIcons':
      return require('@react-native-vector-icons/material-design-icons')
        .default;
    case 'FontAwesome6':
      return require('@react-native-vector-icons/fontawesome6').default;
    case 'Ionicons':
      return require('@react-native-vector-icons/ionicons').default;
  }
}

// ─── Props ────────────────────────────────────────────────────────────────────

export interface AppInputProps
  extends Omit<TextInputProps, 'style' | 'placeholderTextColor' | 'alignSelf'> {
  // ── Label & helper text ────────────────────────────────────────────────────
  label?: string;
  helperText?: string;
  errorText?: string;
  /** Show a required (*) marker next to the label */
  required?: boolean;

  // ── State ──────────────────────────────────────────────────────────────────
  disabled?: boolean;
  /** Marks the field as invalid (shows errorText, red border) */
  error?: boolean;
  /** Marks the field as valid (shows green border) */
  success?: boolean;

  // ── Sizing & outer spacing ─────────────────────────────────────────────────
  width?: DimensionValue;
  fullWidth?: boolean;
  alignSelf?: FlexAlignType;
  height?: number;
  marginTop?: number;
  marginBottom?: number;
  marginLeft?: number;
  marginRight?: number;
  marginHorizontal?: number;
  marginVertical?: number;

  // ── Container appearance ───────────────────────────────────────────────────
  backgroundColor?: string;
  borderRadius?: number;
  borderColor?: string;
  borderWidth?: number;
  /** Border color when focused (default: theme primary) */
  focusBorderColor?: string;
  /** Border color when error=true */
  errorBorderColor?: string;
  /** Border color when success=true */
  successBorderColor?: string;
  elevation?: number;
  /** Variant layout */
  variant?: 'outlined' | 'filled' | 'underline';

  // ── Inner padding ──────────────────────────────────────────────────────────
  paddingHorizontal?: number;
  paddingVertical?: number;

  // ── Text ───────────────────────────────────────────────────────────────────
  textColor?: string;
  placeholderColor?: string;
  fontSize?: number;
  fontWeight?: TextStyle['fontWeight'];

  // ── Label text ─────────────────────────────────────────────────────────────
  labelColor?: string;
  labelFontSize?: number;
  labelFontWeight?: TextStyle['fontWeight'];

  // ── Helper / error text ────────────────────────────────────────────────────
  helperFontSize?: number;

  // ── Left icon (node) ───────────────────────────────────────────────────────
  leftIcon?: React.ReactNode;
  /** Vector icon name for the left side */
  leftIconName?: string;

  // ── Right icon / action (node) ─────────────────────────────────────────────
  rightIcon?: React.ReactNode;
  /** Vector icon name for the right side */
  rightIconName?: string;
  /** Called when the right icon is pressed */
  onRightIconPress?: () => void;

  // ── Vector icon shared settings ────────────────────────────────────────────
  iconFamily?: IconFamily;
  iconSize?: number;
  iconColor?: string;

  // ── Password helper ────────────────────────────────────────────────────────
  /** Adds a show/hide toggle eye icon automatically */
  showPasswordToggle?: boolean;

  // ── Gap between icon and text ──────────────────────────────────────────────
  iconGap?: number;

  // ── Escape hatches ─────────────────────────────────────────────────────────
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
}

// ─── Component ────────────────────────────────────────────────────────────────

export const AppInput = forwardRef(function AppInput(
  {
    label,
    helperText,
    errorText,
    required = false,

    disabled = false,
    error = false,
    success = false,

    width,
    fullWidth = false,
    alignSelf,
    height = 52,
    marginTop,
    marginBottom,
    marginLeft,
    marginRight,
    marginHorizontal,
    marginVertical,

    backgroundColor,
    borderRadius = 12,
    borderColor,
    borderWidth = 1,
    focusBorderColor,
    errorBorderColor,
    successBorderColor,
    elevation,
    variant = 'outlined',

    paddingHorizontal = 14,
    paddingVertical,

    textColor,
    placeholderColor,
    fontSize = 15,
    fontWeight = '400',

    labelColor,
    labelFontSize = 13,
    labelFontWeight = '500',

    helperFontSize = 12,

    leftIcon,
    leftIconName,
    rightIcon,
    rightIconName,
    onRightIconPress,

    iconFamily = 'MaterialDesignIcons',
    iconSize = 20,
    iconColor,

    showPasswordToggle = false,

    iconGap = 8,

    containerStyle,
    inputStyle,

    // TextInputProps passthrough
    secureTextEntry,
    ...rest
  }: AppInputProps,
  ref: React.ForwardedRef<TextInput>,
) {
  const { theme } = useTheme();
  const [focused, setFocused] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);

  // ── Resolved colors ──────────────────────────────────────────────────────
  const resolvedBg =
    backgroundColor ??
    (variant === 'filled' ? theme.colors.surface : 'transparent');
  const resolvedText = textColor ?? theme.colors.textPrimary;
  const resolvedPlaceholder = placeholderColor ?? theme.colors.textDisabled;
  const resolvedIconColor = iconColor ?? theme.colors.icon;

  const resolvedBorderColor = (() => {
    if (error) return errorBorderColor ?? theme.colors.error;
    if (success) return successBorderColor ?? theme.colors.success;
    if (focused) return focusBorderColor ?? theme.colors.primary;
    return borderColor ?? theme.colors.border;
  })();

  const resolvedBorderWidth = (() => {
    if (variant === 'underline') return 0;
    if (focused || error || success) return Math.max(borderWidth, 1.5);
    return borderWidth;
  })();

  // ── Vector icon resolution ───────────────────────────────────────────────
  const VectorIcon =
    leftIconName != null || rightIconName != null || showPasswordToggle
      ? resolveIconComponent(iconFamily)
      : null;

  const leftIconNode =
    leftIcon ??
    (VectorIcon && leftIconName ? (
      <VectorIcon
        name={leftIconName}
        size={iconSize}
        color={resolvedIconColor}
      />
    ) : null);

  // Right icon: showPasswordToggle takes priority over rightIcon/rightIconName
  const rightIconNode: React.ReactNode = showPasswordToggle ? (
    <Pressable
      onPress={() => setPasswordVisible(v => !v)}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityLabel={passwordVisible ? 'Hide password' : 'Show password'}
    >
      {VectorIcon ? (
        <VectorIcon
          name={passwordVisible ? 'eye-off' : 'eye'}
          size={iconSize}
          color={resolvedIconColor}
        />
      ) : (
        <Text style={{ color: resolvedIconColor, fontSize }}>
          {passwordVisible ? '🙈' : '👁️'}
        </Text>
      )}
    </Pressable>
  ) : rightIcon != null ? (
    onRightIconPress ? (
      <Pressable onPress={onRightIconPress} hitSlop={8}>
        {rightIcon}
      </Pressable>
    ) : (
      rightIcon
    )
  ) : VectorIcon && rightIconName ? (
    onRightIconPress ? (
      <Pressable
        onPress={onRightIconPress}
        hitSlop={8}
        accessibilityRole="button"
      >
        <VectorIcon
          name={rightIconName}
          size={iconSize}
          color={resolvedIconColor}
        />
      </Pressable>
    ) : (
      <VectorIcon
        name={rightIconName}
        size={iconSize}
        color={resolvedIconColor}
      />
    )
  ) : null;

  // ── Event handlers ───────────────────────────────────────────────────────
  const handleFocus: TextInputProps['onFocus'] = e => {
    setFocused(true);

    (rest.onFocus as any)?.(e);
  };
  const handleBlur: TextInputProps['onBlur'] = e => {
    setFocused(false);

    (rest.onBlur as any)?.(e);
  };

  // Remove onFocus/onBlur from rest to avoid duplicate passing
  const { onFocus: _f, onBlur: _b, multiline, ...inputRest } = rest;

  // ── Outer wrapper spacing ────────────────────────────────────────────────
  const wrapperStyle: ViewStyle = {
    ...(fullWidth && { alignSelf: 'stretch' }),
    ...(width != null && { width }),
    ...(alignSelf != null && { alignSelf }),
    ...(marginTop != null && { marginTop }),
    ...(marginBottom != null && { marginBottom }),
    ...(marginLeft != null && { marginLeft }),
    ...(marginRight != null && { marginRight }),
    ...(marginHorizontal != null && { marginHorizontal }),
    ...(marginVertical != null && { marginVertical }),
  };

  // ── Container (the visible box) ──────────────────────────────────────────
  const boxStyle: ViewStyle = {
    height,
    borderRadius: variant === 'underline' ? 0 : borderRadius,
    backgroundColor: disabled ? theme.colors.surface : resolvedBg,
    opacity: disabled ? 0.55 : 1,
    paddingHorizontal,
    paddingVertical: paddingVertical ?? (multiline ? 12 : undefined),
    alignItems: multiline ? 'flex-start' : 'center',
    ...(elevation != null && { elevation }),
    ...(variant === 'underline'
      ? {
          borderBottomWidth: resolvedBorderWidth,
          borderBottomColor: resolvedBorderColor,
        }
      : {
          borderWidth: resolvedBorderWidth,
          borderColor: resolvedBorderColor,
        }),
  };

  const bottomText = error && errorText ? errorText : helperText;
  const bottomColor =
    error && errorText ? theme.colors.error : theme.colors.textSecondary;

  return (
    <View style={[wrapperStyle, containerStyle]}>
      {/* Label */}
      {label != null && (
        <Text
          style={[
            styles.label,
            {
              color:
                labelColor ??
                (error ? theme.colors.error : theme.colors.textSecondary),
              fontSize: labelFontSize,
              fontWeight: labelFontWeight,
            },
          ]}
        >
          {label}
          {required && <Text style={{ color: theme.colors.error }}> *</Text>}
        </Text>
      )}

      {/* Input row */}
      <View style={[styles.row, boxStyle]}>
        {leftIconNode != null && (
          <View style={{ marginRight: iconGap }}>{leftIconNode}</View>
        )}

        <TextInput
          ref={ref}
          style={[
            styles.input,
            {
              color: resolvedText,
              fontSize,
              fontWeight,
              flex: 1,
            },
            inputStyle,
          ]}
          placeholderTextColor={resolvedPlaceholder}
          editable={!disabled}
          multiline={multiline}
          textAlignVertical={multiline ? 'top' : 'center'}
          secureTextEntry={
            showPasswordToggle ? !passwordVisible : secureTextEntry
          }
          onFocus={handleFocus as any}
          onBlur={handleBlur as any}
          {...inputRest}
        />

        {rightIconNode != null && (
          <View style={{ marginLeft: iconGap }}>{rightIconNode}</View>
        )}
      </View>

      {/* Helper / error text */}
      {bottomText != null && (
        <Text
          style={[
            styles.helper,
            { color: bottomColor, fontSize: helperFontSize },
          ]}
        >
          {bottomText}
        </Text>
      )}
    </View>
  );
});

// ─── Base styles ──────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  label: {
    marginBottom: 6,
    includeFontPadding: false,
  },
  row: {
    flexDirection: 'row',
  },
  input: {
    includeFontPadding: false,
    padding: 0,
  },
  helper: {
    marginTop: 4,
    includeFontPadding: false,
  },
});
