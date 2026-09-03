import { useSyncExternalStore } from 'react';
import { TimeSeriesPoint } from '@/components/TimeSeriesChart';

export type WeightUnit = 'kg' | 'lbs';

export interface WeightRecord {
  id: string;
  dateKey: string;
  date: Date;
  weightKg: number;
  unit: WeightUnit;
  originalValue: number;
  createdAt: Date;
  updatedAt: Date;
}

export const KG_TO_LBS = 2.20462262;

export function kgToLbs(kg: number): number {
  return Math.round(kg * KG_TO_LBS * 10) / 10;
}

export function lbsToKg(lbs: number): number {
  return Math.round((lbs / KG_TO_LBS) * 10) / 10;
}

export function convertWeight(value: number, fromUnit: WeightUnit, toUnit: WeightUnit): number {
  if (fromUnit === toUnit) return value;
  return fromUnit === 'kg' ? kgToLbs(value) : lbsToKg(value);
}

export function formatDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function startOfDay(date: Date): Date {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

export class InMemoryWeightRepository {
  private records: Map<string, WeightRecord> = new Map();
  private listeners: Set<() => void> = new Set();
  private cachedSortedList: WeightRecord[] = [];

  constructor(initialRecords: WeightRecord[] = []) {
    for (const record of initialRecords) {
      this.records.set(record.dateKey, record);
    }
    this.updateCache();
  }

  private updateCache(): void {
    this.cachedSortedList = Array.from(this.records.values()).sort((a, b) =>
      a.dateKey.localeCompare(b.dateKey),
    );
  }

  private notify(): void {
    for (const listener of this.listeners) {
      try {
        listener();
      } catch (e) {
        console.error('Error notifying weightRepository subscriber', e);
      }
    }
  }

  public getAll(): WeightRecord[] {
    return this.cachedSortedList;
  }

  public getByDate(date: Date): WeightRecord | undefined {
    const key = formatDateKey(date);
    return this.records.get(key);
  }

  public getLatest(): WeightRecord | undefined {
    if (this.cachedSortedList.length === 0) return undefined;
    return this.cachedSortedList[this.cachedSortedList.length - 1];
  }

  public save(params: { date: Date; value: number; unit: WeightUnit }): WeightRecord {
    const dateKey = formatDateKey(params.date);
    const normalizedDate = startOfDay(params.date);
    const weightKg =
      params.unit === 'kg' ? Math.round(params.value * 10) / 10 : lbsToKg(params.value);

    const now = new Date();
    const existing = this.records.get(dateKey);

    const record: WeightRecord = {
      id: existing
        ? existing.id
        : `weight-${dateKey}-${Math.random().toString(36).substring(2, 9)}`,
      dateKey,
      date: normalizedDate,
      weightKg,
      unit: params.unit,
      originalValue: params.value,
      createdAt: existing ? existing.createdAt : now,
      updatedAt: now,
    };

    this.records.set(dateKey, record);
    this.updateCache();
    this.notify();
    return record;
  }

  public delete(id: string): boolean {
    for (const [key, record] of this.records.entries()) {
      if (record.id === id) {
        this.records.delete(key);
        this.updateCache();
        this.notify();
        return true;
      }
    }
    return false;
  }

  public clear(): void {
    this.records.clear();
    this.updateCache();
    this.notify();
  }

  public getTimeSeriesPoints(unit: WeightUnit = 'kg'): TimeSeriesPoint[] {
    return this.cachedSortedList.map((record) => [
      record.date,
      unit === 'kg' ? record.weightKg : kgToLbs(record.weightKg),
    ]);
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }
}

export const weightRepository = new InMemoryWeightRepository();

export function useWeightEntries(): WeightRecord[] {
  return useSyncExternalStore(
    (callback) => weightRepository.subscribe(callback),
    () => weightRepository.getAll(),
    () => [],
  );
}
