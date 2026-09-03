import React, { useMemo } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '@/styles';
import { formatDisplayDate, getNextDay, getPreviousDay, isToday } from '@/utils';
import { Button } from './Button';

export interface DateSliderProps {
  value: Date;
  onChange: (date: Date) => void;
}

export function DateSlider({ value, onChange }: DateSliderProps) {
  // Cannot go further than today
  const canGoNext = useMemo(() => {
    return !isToday(value);
  }, [value]);

  const handlePrevious = () => {
    onChange(getPreviousDay(value));
  };

  const handleNext = () => {
    if (!canGoNext) return;
    onChange(getNextDay(value));
  };

  return (
    <View style={localStyles.container}>
      <View style={localStyles.sliderWrapper}>
        {/* Step backward one day */}
        <Button
          onPress={handlePrevious}
          style={localStyles.navButton}
          icon={<Ionicons name="chevron-back" size={20} color={colors.primary} />}
        />

        {/* Current Date Display */}
        <View
          style={localStyles.dateContainer}
          accessibilityRole="text"
          accessibilityLabel={`Selected date: ${formatDisplayDate(value)}`}
        >
          <Ionicons
            name="calendar-outline"
            size={16}
            color={colors.primary}
            style={localStyles.calendarIcon}
          />
          <Text style={localStyles.dateText}>{formatDisplayDate(value)}</Text>
        </View>

        {/* Step forward one day (disabled at today) */}
        <Button
          onPress={handleNext}
          disabled={!canGoNext}
          style={[localStyles.navButton, !canGoNext && localStyles.navButtonDisabled]}
          icon={
            <Ionicons
              name="chevron-forward"
              size={20}
              color={canGoNext ? colors.primary : colors.tabBarInactive}
            />
          }
        />
      </View>
    </View>
  );
}

const localStyles = StyleSheet.create({
  container: {
    marginBottom: 8,
  },
  sliderWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 4,
  },
  navButton: {
    width: 34,
    height: 34,
    paddingHorizontal: 0,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    elevation: 0,
    ...Platform.select({
      web: {
        boxShadow: 'none',
      },
    }),
  },
  navButtonDisabled: {
    opacity: 0.35,
    backgroundColor: colors.surface,
    borderColor: colors.border,
  },
  dateContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  calendarIcon: {
    marginRight: 6,
  },
  dateText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
  },
});

export default DateSlider;
