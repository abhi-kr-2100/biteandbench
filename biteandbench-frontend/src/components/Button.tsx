import React from 'react';
import { Platform, Pressable, StyleProp, StyleSheet, Text, ViewStyle } from 'react-native';
import { colors } from '@/styles';

export interface ButtonProps {
  title?: string;
  onPress: () => void;
  icon?: React.ReactNode;
  children?: React.ReactNode;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function Button({ title, onPress, icon, children, disabled = false, style }: ButtonProps) {
  return (
    <Pressable
      onPress={disabled ? undefined : onPress}
      disabled={disabled}
      accessibilityRole="button"
      style={({ pressed }) => [
        localStyles.button,
        style,
        pressed && !disabled && localStyles.pressed,
        disabled && localStyles.disabled,
      ]}
    >
      {icon}
      {title ? (
        <Text style={[localStyles.text, icon ? localStyles.textWithIcon : null]}>{title}</Text>
      ) : null}
      {children}
    </Pressable>
  );
}

const localStyles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 44,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: colors.primary,
    ...Platform.select({
      web: {
        boxShadow: `0 3px 5px ${colors.shadowPrimary}`,
      },
      default: {
        shadowColor: colors.primaryDark,
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
        elevation: 4,
      },
    }),
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  disabled: {
    opacity: 0.5,
  },
  text: {
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: 0.2,
    color: colors.white,
  },
  textWithIcon: {
    marginLeft: 8,
  },
});

export default Button;
