import React, { useState } from 'react';
import { Platform, StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '@/styles';
import { Button } from './Button';

export interface DropdownOption<T extends string = string> {
  value: T;
  label: string;
}

export interface DropdownProps<T extends string = string> {
  value: T;
  options: readonly DropdownOption<T>[];
  onChange?: (value: T) => void;
  style?: StyleProp<ViewStyle>;
}

export function Dropdown<T extends string = string>({
  value,
  options,
  onChange,
  style,
}: DropdownProps<T>) {
  const [open, setOpen] = useState(false);

  const selectedOption = options.find((opt) => opt.value === value);
  const displayLabel = selectedOption ? selectedOption.label : String(value);

  const isInteractive = Boolean(onChange);

  const handleSelect = (val: T) => {
    onChange?.(val);
    setOpen(false);
  };

  return (
    <View style={[localStyles.container, style]}>
      {open && <Button style={localStyles.backdrop} onPress={() => setOpen(false)} />}

      <Button
        style={[
          localStyles.button,
          open && localStyles.buttonActive,
          !isInteractive && localStyles.buttonDisabled,
        ]}
        onPress={() => isInteractive && setOpen((prev) => !prev)}
        disabled={!isInteractive}
      >
        <Text style={localStyles.buttonText}>{displayLabel}</Text>
        {isInteractive && (
          <Ionicons
            name={open ? 'chevron-up' : 'chevron-down'}
            size={13}
            color={open ? colors.primary : colors.textSecondary}
            style={localStyles.chevronIcon}
          />
        )}
      </Button>

      {open && (
        <View style={localStyles.menu}>
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <Button
                key={opt.value}
                style={[localStyles.menuItem, isSelected && localStyles.menuItemActive]}
                onPress={() => handleSelect(opt.value)}
              >
                <Text
                  style={[localStyles.menuItemText, isSelected && localStyles.menuItemTextActive]}
                >
                  {opt.label}
                </Text>
                {isSelected && <Ionicons name="checkmark" size={15} color={colors.primary} />}
              </Button>
            );
          })}
        </View>
      )}
    </View>
  );
}

const localStyles = StyleSheet.create({
  container: {
    position: 'relative',
    zIndex: 100,
  },
  backdrop: {
    position: 'absolute',
    top: -1000,
    left: -1000,
    right: -1000,
    bottom: -1000,
    zIndex: 90,
    backgroundColor: colors.transparent,
    borderRadius: 0,
    height: undefined,
    paddingHorizontal: 0,
    elevation: 0,
    ...Platform.select({
      web: {
        boxShadow: 'none',
      },
    }),
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 5,
    height: undefined,
    elevation: 0,
    ...Platform.select({
      web: {
        boxShadow: 'none',
      },
    }),
  },
  buttonActive: {
    borderColor: colors.primary,
    backgroundColor: colors.card,
  },
  buttonDisabled: {
    opacity: 0.8,
  },
  buttonText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  chevronIcon: {
    marginLeft: 5,
  },
  menu: {
    position: 'absolute',
    top: 34,
    right: 0,
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 4,
    minWidth: 148,
    zIndex: 101,
    elevation: 8,
    ...Platform.select({
      web: {
        boxShadow: `0 4px 16px ${colors.shadowDropdown}`,
      },
      default: {
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
      },
    }),
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 9,
    height: undefined,
    borderRadius: 0,
    backgroundColor: colors.transparent,
    elevation: 0,
    ...Platform.select({
      web: {
        boxShadow: 'none',
      },
    }),
  },
  menuItemActive: {
    backgroundColor: colors.surface,
  },
  menuItemText: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.text,
  },
  menuItemTextActive: {
    color: colors.primary,
    fontWeight: '700',
  },
});

export default Dropdown;
