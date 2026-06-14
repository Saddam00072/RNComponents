import React from 'react';
import {
  ActivityIndicator,
  DimensionValue,
  FlexAlignType,
  Pressable,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import { useTheme } from '../../../app/providers';

// ─── Vector-icon family types ─────────────────────────────────────────────────

export type IconFamily = 'MaterialDesignIcons' | 'FontAwesome6' | 'Ionicons';

// Lazy-load icon components so the bundle only pays for families you actually use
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

export interface PrimaryButtonProps {
  /** Button label */
  label: string;
  /** Called when the button is pressed */
  onPress: () => void;

  // ── State ──────────────────────────────────────────────────────────────────
  disabled?: boolean;
  loading?: boolean;

  // ── Sizing ─────────────────────────────────────────────────────────────────
  width?: DimensionValue;
  height?: number;
  fullWidth?: boolean;
  alignSelf?: FlexAlignType;

  // ── Outer spacing ──────────────────────────────────────────────────────────
  marginTop?: number;
  marginBottom?: number;
  marginLeft?: number;
  marginRight?: number;
  marginHorizontal?: number;
  marginVertical?: number;

  // ── Inner padding ──────────────────────────────────────────────────────────
  paddingHorizontal?: number;
  paddingVertical?: number;

  // ── Background & border ────────────────────────────────────────────────────
  backgroundColor?: string;
  pressedColor?: string;
  disabledColor?: string;
  borderRadius?: number;
  borderColor?: string;
  borderWidth?: number;
  elevation?: number;

  // ── Label text ─────────────────────────────────────────────────────────────
  textColor?: string;
  textDisabledColor?: string;
  fontSize?: number;
  fontWeight?: TextStyle['fontWeight'];
  letterSpacing?: number;
  textTransform?: TextStyle['textTransform'];

  // ── Icons — option A: any React node (emoji, image, custom SVG …) ──────────
  /** Any node rendered before the label */
  leftIcon?: React.ReactNode;
  /** Any node rendered after the label */
  rightIcon?: React.ReactNode;
  /** Gap between icon and label (default 8) */
  iconGap?: number;

  // ── Icons — option B: vector icon by name ─────────────────────────────────
  /** Icon name from the chosen family (e.g. 'home', 'send') */
  leftIconName?: string;
  /** Icon name from the chosen family (e.g. 'arrow-right') */
  rightIconName?: string;
  /** Icon family for name-based icons (default 'MaterialDesignIcons') */
  iconFamily?: IconFamily;
  /** Size of name-based icons (default: same as fontSize) */
  iconSize?: number;
  /** Color of name-based icons (defaults to resolved text color) */
  iconColor?: string;

  // ── Single icon position ───────────────────────────────────────────────────
  /**
   * When you pass a single icon (node or name), use this to choose its side.
   *   'leading'  → icon before the label (default)
   *   'trailing' → icon after the label
   *
   * Has no effect when both leftIcon/rightIcon (or both name props) are used.
   */
  iconPosition?: 'leading' | 'trailing';

  // ── Edge icon layout ──────────────────────────────────────────────────────
  /**
   * 'inline' (default) — icon sits next to the label in the normal flow.
   * 'edge'             — icon is pinned to the left/right end of the button
   *                      in its own box, separated from the label by a divider.
   *                      Use `iconPosition` to pick which end ('leading' = left,
   *                      'trailing' = right).
   */
  iconVariant?: 'inline' | 'edge';
  /** Background of the edge icon box (default: 15% white overlay) */
  iconBoxColor?: string;
  /** Padding inside the edge icon box (default 12) */
  iconBoxPadding?: number;
  /** Color of the divider between icon box and label (default: 30% white) */
  dividerColor?: string;

  // ── Escape hatches ─────────────────────────────────────────────────────────
  containerStyle?: ViewStyle;
  labelStyle?: TextStyle;
}

// ─── Component ────────────────────────────────────────────────────────────────

export function PrimaryButton({
  label,
  onPress,

  disabled = false,
  loading = false,

  width,
  height = 52,
  fullWidth = false,
  alignSelf,

  marginTop,
  marginBottom,
  marginLeft,
  marginRight,
  marginHorizontal,
  marginVertical,

  paddingHorizontal = 24,
  paddingVertical,

  backgroundColor,
  pressedColor,
  disabledColor,
  borderRadius = 12,
  borderColor,
  borderWidth,
  elevation,

  textColor,
  textDisabledColor,
  fontSize = 16,
  fontWeight = '600',
  letterSpacing,
  textTransform,

  leftIcon,
  rightIcon,
  iconGap = 8,

  leftIconName,
  rightIconName,
  iconFamily = 'MaterialDesignIcons',
  iconSize,
  iconColor,

  iconPosition = 'leading',

  iconVariant = 'inline',
  iconBoxColor,
  iconBoxPadding = 12,
  dividerColor,

  containerStyle,
  labelStyle,
}: PrimaryButtonProps) {
  const { theme } = useTheme();

  const bgDefault = backgroundColor ?? theme.colors.primary;
  const bgPressed = pressedColor ?? theme.colors.primaryVariant;
  const bgDisabled = disabledColor ?? theme.colors.textDisabled;
  const resolvedTextColor = textColor ?? theme.colors.textInverse;
  const resolvedDisabledTextColor =
    textDisabledColor ?? theme.colors.textInverse;

  const isDisabled = disabled || loading;

  const resolvedIconColor =
    iconColor ?? (isDisabled ? resolvedDisabledTextColor : resolvedTextColor);
  const resolvedIconSize = iconSize ?? fontSize;

  // Build vector icon nodes only when name props are provided
  const VectorIcon =
    leftIconName != null || rightIconName != null
      ? resolveIconComponent(iconFamily)
      : null;

  const leftVectorIcon =
    VectorIcon && leftIconName ? (
      <VectorIcon
        name={leftIconName}
        size={resolvedIconSize}
        color={resolvedIconColor}
      />
    ) : null;

  const rightVectorIcon =
    VectorIcon && rightIconName ? (
      <VectorIcon
        name={rightIconName}
        size={resolvedIconSize}
        color={resolvedIconColor}
      />
    ) : null;

  // Merge explicit node > vector name icon
  // Then apply iconPosition: if only one icon side is provided and iconPosition
  // is 'trailing', move it to the right slot automatically.
  let resolvedLeftIcon = leftIcon ?? leftVectorIcon;
  let resolvedRightIcon = rightIcon ?? rightVectorIcon;

  if (
    iconPosition === 'trailing' &&
    resolvedLeftIcon != null &&
    resolvedRightIcon == null
  ) {
    // Caller set a left/leading icon but wants it on the trailing side
    resolvedRightIcon = resolvedLeftIcon;
    resolvedLeftIcon = null;
  } else if (
    iconPosition === 'leading' &&
    resolvedRightIcon != null &&
    resolvedLeftIcon == null
  ) {
    // Caller set a right icon but wants it on the leading side
    resolvedLeftIcon = resolvedRightIcon;
    resolvedRightIcon = null;
  }

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      style={({ pressed }) => [
        styles.base,
        {
          height,
          borderRadius,
          paddingHorizontal: iconVariant === 'edge' ? 0 : paddingHorizontal,
          backgroundColor: isDisabled
            ? bgDisabled
            : pressed
            ? bgPressed
            : bgDefault,
          opacity: isDisabled ? 0.65 : 1,
        },
        fullWidth && ({ alignSelf: 'stretch' } as ViewStyle),
        width != null && { width },
        alignSelf != null && { alignSelf },
        marginTop != null && { marginTop },
        marginBottom != null && { marginBottom },
        marginLeft != null && { marginLeft },
        marginRight != null && { marginRight },
        marginHorizontal != null && { marginHorizontal },
        marginVertical != null && { marginVertical },
        paddingVertical != null && { paddingVertical },
        borderColor != null && { borderColor },
        borderWidth != null && { borderWidth },
        elevation != null && { elevation },
        containerStyle,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          color={isDisabled ? resolvedDisabledTextColor : resolvedTextColor}
          size="small"
        />
      ) : iconVariant === 'edge' ? (
        <>
          {/* Leading edge box — or invisible spacer to balance trailing */}
          {resolvedLeftIcon != null ? (
            <>
              <View
                style={[
                  styles.edgeBox,
                  {
                    width: height,
                    padding: iconBoxPadding,
                    backgroundColor: iconBoxColor ?? 'rgba(255,255,255,0.18)',
                    borderTopLeftRadius: borderRadius,
                    borderBottomLeftRadius: borderRadius,
                  },
                ]}
              >
                {resolvedLeftIcon}
              </View>
              <View
                style={[
                  styles.edgeDivider,
                  { backgroundColor: dividerColor ?? 'rgba(255,255,255,0.35)' },
                ]}
              />
            </>
          ) : resolvedRightIcon != null ? (
            <View style={{ width: height + 1 }} />
          ) : null}

          {/* Label — flex:1 so it fills remaining space symmetrically */}
          <View style={styles.edgeTextArea}>
            <Text
              style={[
                styles.label,
                {
                  color: isDisabled
                    ? resolvedDisabledTextColor
                    : resolvedTextColor,
                  fontSize,
                  fontWeight,
                },
                letterSpacing != null && { letterSpacing },
                textTransform != null && { textTransform },
                labelStyle,
              ]}
            >
              {label}
            </Text>
          </View>

          {/* Trailing edge box — or invisible spacer to balance leading */}
          {resolvedRightIcon != null ? (
            <>
              <View
                style={[
                  styles.edgeDivider,
                  { backgroundColor: dividerColor ?? 'rgba(255,255,255,0.35)' },
                ]}
              />
              <View
                style={[
                  styles.edgeBox,
                  {
                    width: height,
                    padding: iconBoxPadding,
                    backgroundColor: iconBoxColor ?? 'rgba(255,255,255,0.18)',
                    borderTopRightRadius: borderRadius,
                    borderBottomRightRadius: borderRadius,
                  },
                ]}
              >
                {resolvedRightIcon}
              </View>
            </>
          ) : resolvedLeftIcon != null ? (
            <View style={{ width: height + 1 }} />
          ) : null}
        </>
      ) : (
        <>
          {resolvedLeftIcon != null && (
            <>
              {resolvedLeftIcon}
              <Text style={{ width: iconGap }} />
            </>
          )}
          <Text
            style={[
              styles.label,
              {
                color: isDisabled
                  ? resolvedDisabledTextColor
                  : resolvedTextColor,
                fontSize,
                fontWeight,
              },
              letterSpacing != null && { letterSpacing },
              textTransform != null && { textTransform },
              labelStyle,
            ]}
          >
            {label}
          </Text>
          {resolvedRightIcon != null && (
            <>
              <Text style={{ width: iconGap }} />
              {resolvedRightIcon}
            </>
          )}
        </>
      )}
    </Pressable>
  );
}

// ─── Base styles ──────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  label: {
    includeFontPadding: false,
  },
  edgeBox: {
    alignSelf: 'stretch',
    justifyContent: 'center',
    alignItems: 'center',
  },
  edgeDivider: {
    width: 1,
    alignSelf: 'stretch',
  },
  edgeTextArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
