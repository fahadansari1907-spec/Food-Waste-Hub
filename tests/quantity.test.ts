import { describe, expect, it } from 'vitest';
import { formatRelativeTime, formatWeight, parseQuantity } from '../src/utils/quantity';

describe('parseQuantity', () => {
  it('parses metric and imperial weights into kilograms', () => {
    expect(parseQuantity('2 kg')).toEqual({ weightKg: 2, unitCount: 0, isWeightUnit: true });
    expect(parseQuantity('500 g')).toEqual({ weightKg: 0.5, unitCount: 0, isWeightUnit: true });
    expect(parseQuantity('1,500 g')).toEqual({ weightKg: 1.5, unitCount: 0, isWeightUnit: true });
    expect(parseQuantity('2 tons')).toEqual({ weightKg: 2000, unitCount: 0, isWeightUnit: true });
    expect(parseQuantity('10 lbs').weightKg).toBeCloseTo(4.536, 3);
    expect(parseQuantity('16 oz').weightKg).toBeCloseTo(0.454, 3);
  });

  it('parses fractions, mixed fractions, and bare numbers', () => {
    expect(parseQuantity('1/2 kg')).toEqual({ weightKg: 0.5, unitCount: 0, isWeightUnit: true });
    expect(parseQuantity('1 1/2 kg')).toEqual({ weightKg: 1.5, unitCount: 0, isWeightUnit: true });
    expect(parseQuantity('3')).toEqual({ weightKg: 3, unitCount: 0, isWeightUnit: true });
  });

  it('parses localized weight units across supported languages', () => {
    expect(parseQuantity('3 किग्रा')).toEqual({ weightKg: 3, unitCount: 0, isWeightUnit: true });
    expect(parseQuantity('750 ग्राम')).toEqual({ weightKg: 0.75, unitCount: 0, isWeightUnit: true });
    expect(parseQuantity('4 kilogramos')).toEqual({ weightKg: 4, unitCount: 0, isWeightUnit: true });
    expect(parseQuantity('250 grammes')).toEqual({ weightKg: 0.25, unitCount: 0, isWeightUnit: true });
    expect(parseQuantity('2 كجم')).toEqual({ weightKg: 2, unitCount: 0, isWeightUnit: true });
  });

  it('separates discrete item counts from kilogram totals', () => {
    expect(parseQuantity('20 meals')).toEqual({ weightKg: 0, unitCount: 20, isWeightUnit: false });
    expect(parseQuantity('5 loaves')).toEqual({ weightKg: 0, unitCount: 5, isWeightUnit: false });
    expect(parseQuantity('12 boxes')).toEqual({ weightKg: 0, unitCount: 12, isWeightUnit: false });
  });

  it('handles empty, zero, and malformed inputs safely', () => {
    expect(parseQuantity('')).toEqual({ weightKg: 0, unitCount: 0, isWeightUnit: false });
    expect(parseQuantity('0 kg')).toEqual({ weightKg: 0, unitCount: 0, isWeightUnit: false });
    expect(parseQuantity('some leftovers')).toEqual({ weightKg: 0, unitCount: 0, isWeightUnit: false });
  });
});

describe('formatWeight', () => {
  it('formats grams, kilograms, and tons cleanly', () => {
    expect(formatWeight(0)).toBe('0 kg');
    expect(formatWeight(0.05)).toBe('50 g');
    expect(formatWeight(4.25)).toBe('4.3 kg');
    expect(formatWeight(1500)).toBe('1.5 tons');
  });
});

describe('formatRelativeTime', () => {
  it('handles invalid dates and recent timestamps across locales', () => {
    expect(formatRelativeTime('not-a-date')).toBe('—');
    const recentIso = new Date(Date.now() - 5 * 60 * 1000).toISOString();
    expect(formatRelativeTime(recentIso, 'en').length).toBeGreaterThan(0);
    expect(formatRelativeTime(recentIso, 'hi').length).toBeGreaterThan(0);
  });
});
