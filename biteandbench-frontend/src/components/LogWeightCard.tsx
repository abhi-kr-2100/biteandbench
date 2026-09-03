import React, { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { convertWeight, weightRepository, WeightUnit } from '@/repositories/weightRepository';
import { colors, styles } from '@/styles';
import { Button } from './Button';
import { DateSlider } from './DateSlider';
import { NumberInput } from './NumberInput';
import { UnitButton } from './UnitButton';

export interface LogWeightCardProps {
  unit: WeightUnit;
  onUnitChange: (unit: WeightUnit) => void;
}

function getWeightForDate(date: Date, u: WeightUnit): { weight: string; hint?: string } {
  const exact = weightRepository.getByDate(date);
  if (exact) {
    const val = u === 'kg' ? exact.weightKg : convertWeight(exact.weightKg, 'kg', 'lbs');
    return {
      weight: val.toString(),
      hint: 'Editing existing logged weight for this date',
    };
  }

  const latest = weightRepository.getLatest();
  if (latest) {
    const val = u === 'kg' ? latest.weightKg : convertWeight(latest.weightKg, 'kg', 'lbs');
    return {
      weight: val.toString(),
      hint: `Prefilled with latest data point (${val} ${u})`,
    };
  }

  return {
    weight: '',
    hint: undefined,
  };
}

export function LogWeightCard({ unit, onUnitChange }: LogWeightCardProps) {
  const [selectedDate, setSelectedDate] = useState<Date>(() => new Date());

  const initial = useMemo(() => getWeightForDate(new Date(), unit), [unit]);
  const [weightValue, setWeightValue] = useState<string>(initial.weight);
  const [hint, setHint] = useState<string | undefined>(initial.hint);
  const [error, setError] = useState<string | undefined>();

  const handleDateChange = (newDate: Date) => {
    setSelectedDate(newDate);
    setError(undefined);
    const data = getWeightForDate(newDate, unit);
    setWeightValue(data.weight);
    setHint(data.hint);
  };

  const handleUnitToggle = () => {
    const nextUnit: WeightUnit = unit === 'kg' ? 'lbs' : 'kg';
    onUnitChange(nextUnit);
    if (error) {
      setError(undefined);
    }
  };

  const handleSave = () => {
    const trimmed = weightValue.trim();
    if (!trimmed) {
      setError('Please enter a weight value');
      return;
    }

    const parsed = parseFloat(trimmed);
    if (isNaN(parsed) || parsed <= 0) {
      setError('Please enter a valid positive weight');
      return;
    }

    const minAllowed = unit === 'kg' ? 20 : 44;
    const maxAllowed = unit === 'kg' ? 500 : 1100;
    if (parsed < minAllowed || parsed > maxAllowed) {
      setError(`Weight must be between ${minAllowed} and ${maxAllowed} ${unit}`);
      return;
    }

    weightRepository.save({
      date: selectedDate,
      value: parsed,
      unit,
    });

    setHint('Weight logged successfully!');
  };

  const isSaveDisabled = !weightValue.trim();

  return (
    <View style={[styles.card, localStyles.card]}>
      {/* Date Slider defaulting to today, can step back or forward up to today */}
      <DateSlider value={selectedDate} onChange={handleDateChange} />

      {/* Weight input with unit toggle button as end decoration */}
      <NumberInput
        value={weightValue}
        onChangeText={(val) => {
          setWeightValue(val);
          if (error) setError(undefined);
        }}
        placeholder="0.0"
        hint={hint}
        error={error}
        endDecoration={<UnitButton unit={unit} onToggle={handleUnitToggle} />}
      />
      {/* Log Weight Button */}
      <Button
        title="Log Weight"
        onPress={handleSave}
        disabled={isSaveDisabled}
        icon={<Ionicons name="add" size={20} color={colors.white} />}
        style={localStyles.saveButton}
      />
    </View>
  );
}

const localStyles = StyleSheet.create({
  card: {
    padding: 12,
    marginBottom: 0,
  },
  saveButton: {
    marginTop: 2,
  },
});

export default LogWeightCard;
