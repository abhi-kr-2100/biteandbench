import React from 'react';
import { Platform, StyleSheet, Text } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { WeightUnit } from '@/repositories/weightRepository';
import { colors } from '@/styles';
import { Button } from './Button';

export interface UnitButtonProps {
  unit: WeightUnit;
  onToggle: () => void;
}

export function UnitButton({ unit, onToggle }: UnitButtonProps) {
  return (
    <Button onPress={onToggle} style={localStyles.button}>
      <Text style={localStyles.unitText}>{unit}</Text>
      <Ionicons
        name="swap-horizontal"
        size={14}
        color={colors.primary}
        style={localStyles.swapIcon}
      />
    </Button>
  );
}

const localStyles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primaryMuted,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 8,
    paddingHorizontal: 9,
    height: 30,
    minWidth: 52,
    elevation: 0,
    ...Platform.select({
      web: {
        boxShadow: 'none',
      },
    }),
  },
  unitText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.primaryDark,
    letterSpacing: 0.2,
  },
  swapIcon: {
    marginLeft: 3,
  },
});

export default UnitButton;
