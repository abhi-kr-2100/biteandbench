import React, { useMemo, useState } from 'react';
import { View } from 'react-native';
import { LogWeightCard, Timeframe, TimeSeriesChart, TimeSeriesPoint } from '@/components';
import { kgToLbs, useWeightEntries, WeightUnit } from '@/repositories';
import { styles } from '@/styles';

export default function WeightScreen() {
  const [timeframe, setTimeframe] = useState<Timeframe>('Last 30 Days');
  const [unit, setUnit] = useState<WeightUnit>('kg');

  // Reactively subscribe to in-memory weight repository updates
  const entries = useWeightEntries();

  const chartData: TimeSeriesPoint[] = useMemo(() => {
    return entries.map((record) => [
      record.date,
      unit === 'kg' ? record.weightKg : kgToLbs(record.weightKg),
    ]);
  }, [entries, unit]);

  return (
    <View style={styles.screenContainer}>
      <View style={styles.contentContainer}>
        <TimeSeriesChart
          title="Weight Trend"
          data={chartData}
          unit={unit}
          timeframe={timeframe}
          onTimeframeChange={setTimeframe}
        />

        <LogWeightCard unit={unit} onUnitChange={setUnit} />
      </View>
    </View>
  );
}
