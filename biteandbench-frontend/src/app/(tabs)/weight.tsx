import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Timeframe, TimeSeriesChart } from '@/components';
import { colors, styles } from '@/styles';

export default function WeightScreen() {
  const [timeframe, setTimeframe] = useState<Timeframe>('Last 30 Days');

  return (
    <View style={styles.screenContainer}>
      <View style={styles.contentContainer}>
        <TimeSeriesChart
          title="Weight Trend"
          data={[]}
          unit="kg"
          timeframe={timeframe}
          onTimeframeChange={setTimeframe}
        />

        <Pressable
          style={styles.ctaButton}
          accessibilityRole="button"
          accessibilityLabel="Log Weight"
        >
          <Ionicons name="add" size={22} color={colors.white} style={styles.ctaIcon} />
          <Text style={styles.ctaButtonText}>Log Weight</Text>
        </Pressable>
      </View>
    </View>
  );
}
