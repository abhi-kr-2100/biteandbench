import React, { useState } from 'react';
import { Platform, StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '@/styles';
import { Button } from './Button';

export interface InputProps extends Omit<TextInputProps, 'style'> {
  hint?: string;
  error?: string;
  endDecoration?: React.ReactNode;
  onClear?: () => void;
}

export function Input({
  hint,
  error,
  endDecoration,
  onClear,
  value,
  placeholderTextColor = colors.tabBarInactive,
  onFocus,
  onBlur,
  ...rest
}: InputProps) {
  const [isFocused, setIsFocused] = useState(false);

  const hasValue = Boolean(value && value.length > 0);

  // Right padding based on whether an end decoration is present
  const paddingRight = endDecoration ? 6 : 12;

  return (
    <View style={localStyles.container}>
      <View
        style={[
          localStyles.inputWrapper,
          { paddingRight },
          isFocused && localStyles.inputWrapperFocused,
          Boolean(error) && localStyles.inputWrapperError,
        ]}
      >
        <TextInput
          value={value}
          placeholderTextColor={placeholderTextColor}
          underlineColorAndroid="transparent"
          selectionColor={colors.primary}
          onFocus={(e) => {
            setIsFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            onBlur?.(e);
          }}
          style={localStyles.input}
          {...rest}
        />

        {onClear && hasValue ? (
          <Button
            onPress={onClear}
            style={localStyles.clearButton}
            icon={<Ionicons name="close-circle" size={17} color={colors.textSecondary} />}
          />
        ) : null}

        {endDecoration ? <View style={localStyles.endDecoration}>{endDecoration}</View> : null}
      </View>

      {error ? (
        <Text style={localStyles.errorText}>{error}</Text>
      ) : hint ? (
        <Text style={localStyles.hintText}>{hint}</Text>
      ) : null}
    </View>
  );
}

const localStyles = StyleSheet.create({
  container: {
    marginBottom: 8,
  },
  inputWrapper: {
    height: 44,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 12,
    overflow: 'hidden',
  },
  inputWrapperFocused: {
    borderColor: colors.primary,
    backgroundColor: colors.card,
  },
  inputWrapperError: {
    borderColor: colors.error,
  },
  input: {
    flex: 1,
    minWidth: 0,
    height: '100%',
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    paddingVertical: 0,
    paddingHorizontal: 0,
    paddingRight: 8,
    backgroundColor: 'transparent',
    borderWidth: 0,
    ...Platform.select({
      web: {
        outlineStyle: 'none',
        outlineWidth: 0,
      },
    }),
  },
  clearButton: {
    flexShrink: 0,
    width: 24,
    height: 24,
    paddingHorizontal: 0,
    borderRadius: 12,
    backgroundColor: colors.transparent,
    marginRight: 4,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 0,
    ...Platform.select({
      web: {
        boxShadow: 'none',
      },
    }),
  },
  endDecoration: {
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hintText: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 3,
    marginLeft: 4,
  },
  errorText: {
    fontSize: 11,
    color: colors.error,
    fontWeight: '500',
    marginTop: 3,
    marginLeft: 4,
  },
});

export default Input;
