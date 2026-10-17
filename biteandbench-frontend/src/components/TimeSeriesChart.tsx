import React, { useMemo, useState } from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { colors, hexToRgba, styles } from '@/styles';
import { binarySearch } from '@/utils';
import { Dropdown, DropdownOption } from './Dropdown';

export type Timeframe = 'Last 7 Days' | 'Last 30 Days' | 'This Month' | 'This Year' | 'All Time';

export const TIMEFRAMES: readonly DropdownOption<Timeframe>[] = [
  { value: 'Last 7 Days', label: 'Last 7 Days' },
  { value: 'Last 30 Days', label: 'Last 30 Days' },
  { value: 'This Month', label: 'This Month' },
  { value: 'This Year', label: 'This Year' },
  { value: 'All Time', label: 'All Time' },
];

export type TimeSeriesPoint = [date: Date, value: number];

export interface TimeSeriesChartProps {
  title: string;
  data: TimeSeriesPoint[];
  unit: string;
  timeframe: Timeframe;
  onTimeframeChange?: (timeframe: Timeframe) => void;
}

function getTimeframeCutoff(timeframe: Timeframe, now: Date): Date {
  const cutoff = new Date(now);
  switch (timeframe) {
    case 'Last 7 Days':
      cutoff.setDate(now.getDate() - 7);
      cutoff.setHours(0, 0, 0, 0);
      return cutoff;
    case 'Last 30 Days':
      cutoff.setDate(now.getDate() - 30);
      cutoff.setHours(0, 0, 0, 0);
      return cutoff;
    case 'This Month':
      return new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0, 0);
    case 'This Year':
      return new Date(now.getFullYear(), 0, 1, 0, 0, 0, 0);
    case 'All Time':
      cutoff.setFullYear(now.getFullYear() - 3);
      cutoff.setHours(0, 0, 0, 0);
      return cutoff;
  }
}

function formatDate(date: Date, timeframe: Timeframe): string {
  switch (timeframe) {
    case 'Last 7 Days':
      return date.toLocaleDateString(undefined, { weekday: 'short' });
    case 'This Year':
      return date.toLocaleDateString(undefined, { month: 'short' });
    case 'All Time':
      return date.toLocaleDateString(undefined, { month: 'short', year: '2-digit' });
    case 'Last 30 Days':
    case 'This Month':
    default:
      return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  }
}

function formatXLabels(points: TimeSeriesPoint[], timeframe: Timeframe): string[] {
  const maxLabels = 5;
  const total = points.length;
  if (total === 0) return [];
  if (total <= maxLabels) {
    return points.map(([date]) => formatDate(date, timeframe));
  }

  const step = (total - 1) / (maxLabels - 1);
  const labelIndices = new Set(Array.from({ length: maxLabels }, (_, i) => Math.round(i * step)));
  return points.map(([date], i) => (labelIndices.has(i) ? formatDate(date, timeframe) : ''));
}

function findStartIndex(points: TimeSeriesPoint[], cutoffTime: number): number {
  return binarySearch(points, ([date]) => date.getTime() >= cutoffTime);
}

export function TimeSeriesChart({
  title,
  data,
  unit,
  timeframe,
  onTimeframeChange,
}: TimeSeriesChartProps) {
  const [chartWidth, setChartWidth] = useState(() => {
    const screenWidth = Dimensions.get('window').width;
    const maxWidth = Math.min(screenWidth - 64, 540 - 32);
    return Math.max(maxWidth, 200);
  });

  const filteredPoints = useMemo(() => {
    if (data.length === 0) return [];

    const now = new Date();
    const cutoff = getTimeframeCutoff(timeframe, now);
    const startIndex = findStartIndex(data, cutoff.getTime());
    return data.slice(startIndex);
  }, [data, timeframe]);

  const hasData = filteredPoints.length > 0;
  const shouldShowDots = filteredPoints.length <= 35;

  const values = useMemo(() => filteredPoints.map(([, value]) => value), [filteredPoints]);
  const labels = useMemo(
    () => formatXLabels(filteredPoints, timeframe),
    [filteredPoints, timeframe],
  );

  return (
    <View style={[styles.card, localStyles.card]}>
      <View style={localStyles.headerRow}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Dropdown
          value={timeframe}
          options={TIMEFRAMES}
          onChange={onTimeframeChange}
          accessibilityLabel={`Change timeframe, current: ${timeframe}`}
        />
      </View>

      <View
        style={localStyles.canvasContainer}
        onLayout={(e) => {
          const w = e.nativeEvent.layout.width;
          // Guard against unmeasured 0-width and ignore sub-pixel rounding jitter to prevent re-render loops
          if (w > 0 && Math.abs(w - chartWidth) > 1) {
            setChartWidth(w);
          }
        }}
      >
        {hasData ? (
          <LineChart
            data={{
              labels,
              datasets: [{ data: values, withDots: shouldShowDots }],
            }}
            withDots={shouldShowDots}
            width={chartWidth}
            height={180}
            yAxisSuffix={unit}
            fromZero={false}
            segments={4}
            withInnerLines
            withOuterLines={false}
            withVerticalLines={false}
            withHorizontalLines
            chartConfig={{
              backgroundColor: colors.card,
              backgroundGradientFrom: colors.card,
              backgroundGradientTo: colors.card,
              backgroundGradientFromOpacity: 0,
              backgroundGradientToOpacity: 0,
              decimalPlaces: 1,
              color: (opacity = 1) => hexToRgba(colors.primary, opacity),
              labelColor: () => colors.textSecondary,
              propsForDots: {
                r: '4',
                strokeWidth: '2',
                stroke: colors.primary,
                fill: colors.card,
              },
              propsForBackgroundLines: {
                strokeDasharray: '4, 4',
                stroke: colors.border,
                strokeWidth: 1,
              },
            }}
            style={localStyles.chart}
          />
        ) : (
          <View style={localStyles.noDataContainer}>
            <Text style={localStyles.noDataText}>No data</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const localStyles = StyleSheet.create({
  card: {
    overflow: 'visible',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
    zIndex: 100,
  },
  canvasContainer: {
    position: 'relative',
  },
  chart: {
    borderRadius: 8,
    paddingRight: 48,
  },
  noDataContainer: {
    height: 180,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noDataText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textSecondary,
    letterSpacing: 0.2,
  },
});

export default TimeSeriesChart;
