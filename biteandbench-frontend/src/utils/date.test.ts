import { describe, expect, it } from 'bun:test';
import {
  formatDisplayDate,
  getNextDay,
  getPreviousDay,
  isSameDay,
  isToday,
  isYesterday,
} from './date';

describe('Date Utilities', () => {
  it('correctly checks if two dates are the same day', () => {
    const d1 = new Date(2026, 8, 3, 10, 0, 0);
    const d2 = new Date(2026, 8, 3, 18, 30, 0);
    const d3 = new Date(2026, 8, 4, 10, 0, 0);

    expect(isSameDay(d1, d2)).toBe(true);
    expect(isSameDay(d1, d3)).toBe(false);
  });

  it('correctly identifies today', () => {
    const now = new Date(2026, 8, 3, 12, 0, 0);
    const today = new Date(2026, 8, 3, 9, 0, 0);
    const notToday = new Date(2026, 8, 2, 9, 0, 0);

    expect(isToday(today, now)).toBe(true);
    expect(isToday(notToday, now)).toBe(false);
  });

  it('correctly identifies yesterday', () => {
    const now = new Date(2026, 8, 3, 12, 0, 0);
    const yesterday = new Date(2026, 8, 2, 23, 0, 0);
    const twoDaysAgo = new Date(2026, 8, 1, 12, 0, 0);

    expect(isYesterday(yesterday, now)).toBe(true);
    expect(isYesterday(twoDaysAgo, now)).toBe(false);
  });

  it('computes previous day and next day', () => {
    const d = new Date(2026, 8, 3);
    const prev = getPreviousDay(d);
    const next = getNextDay(d);

    expect(prev.getDate()).toBe(2);
    expect(next.getDate()).toBe(4);
  });

  it('formats display date for today and yesterday', () => {
    const now = new Date(2026, 8, 3, 12, 0, 0);
    const today = new Date(2026, 8, 3, 8, 0, 0);
    const yesterday = new Date(2026, 8, 2, 8, 0, 0);

    expect(formatDisplayDate(today, now)).toContain('Today');
    expect(formatDisplayDate(yesterday, now)).toContain('Yesterday');
  });
});
