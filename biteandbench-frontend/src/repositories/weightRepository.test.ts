import { describe, expect, it } from 'bun:test';
import { convertWeight, formatDateKey, kgToLbs, lbsToKg } from './weightRepository';

describe('Weight Repository and Utilities', () => {
  describe('Unit Conversions', () => {
    it('converts kg to lbs correctly', () => {
      expect(kgToLbs(70)).toBe(154.3);
      expect(kgToLbs(100)).toBe(220.5);
    });

    it('converts lbs to kg correctly', () => {
      expect(lbsToKg(154.3)).toBe(70.0);
      expect(lbsToKg(220.5)).toBe(100.0);
    });

    it('convertWeight handles same and different units', () => {
      expect(convertWeight(75, 'kg', 'kg')).toBe(75);
      expect(convertWeight(75, 'kg', 'lbs')).toBe(165.3);
      expect(convertWeight(165.3, 'lbs', 'kg')).toBe(75.0);
    });

    it('formats date key as YYYY-MM-DD', () => {
      const d = new Date(2026, 8, 3); // Sep 3, 2026
      expect(formatDateKey(d)).toBe('2026-09-03');
    });
  });
});
