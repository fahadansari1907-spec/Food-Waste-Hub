import { describe, expect, it } from 'vitest';
import { computeBaselineCalories, computeDashboardStatsFromRows } from '../src/utils/calculations';

describe('computeBaselineCalories', () => {
  it('is deterministic for identical inputs and scales with activity level', () => {
    const low = computeBaselineCalories(30, 70, 'low');
    const moderate = computeBaselineCalories(30, 70, 'moderate');
    const high = computeBaselineCalories(30, 70, 'high');

    expect(computeBaselineCalories(30, 70, 'moderate')).toBe(moderate);
    expect(low).toBeLessThan(moderate);
    expect(moderate).toBeLessThan(high);
  });

  it('clamps results within [1200, 4500] kcal', () => {
    expect(computeBaselineCalories(90, 25, 'low')).toBeGreaterThanOrEqual(1200);
    expect(computeBaselineCalories(18, 250, 'high')).toBeLessThanOrEqual(4500);
  });
});

describe('computeDashboardStatsFromRows', () => {
  it('sums unlinked impact logs and donations cleanly', () => {
    const stats = computeDashboardStatsFromRows(
      [
        { id: 1, weightKg: 2.5, quantityText: '2.5 kg', peopleFed: 5 },
        { id: 2, weightKg: 0, quantityText: '10 meals', peopleFed: 10 },
      ],
      [
        { category: 'human', weightKg: 3, quantityText: '3 kg', peopleFed: 6, linkedImpactLogId: null },
        { category: 'animal', weightKg: 1.5, quantityText: '1.5 kg', peopleFed: 0, linkedImpactLogId: null },
      ]
    );

    expect(stats).toEqual({
      foodSaved: 7,
      unitCount: 10,
      peopleFed: 21,
      donationsMade: 2,
      animalDonationsCount: 1,
      totalSavedEntries: 4,
    });
  });

  it('prevents double-counting when a donation links to an existing impact log', () => {
    const stats = computeDashboardStatsFromRows(
      [
        { id: 10, weightKg: 5, quantityText: '5 kg', peopleFed: 10 },
        { id: 11, weightKg: 2, quantityText: '2 kg', peopleFed: 4 },
      ],
      [
        { category: 'human', weightKg: 5, quantityText: '5 kg', peopleFed: 10, linkedImpactLogId: 10 },
      ]
    );

    // Log #10 (5 kg, 10 people) is deduplicated with the donation referencing linkedImpactLogId: 10
    expect(stats).toEqual({
      foodSaved: 7,
      unitCount: 0,
      peopleFed: 14,
      donationsMade: 1,
      animalDonationsCount: 0,
      totalSavedEntries: 2,
    });
  });

  it('keeps separate unlinked donations of the same food type distinct', () => {
    const stats = computeDashboardStatsFromRows(
      [],
      [
        { category: 'human', weightKg: 5, quantityText: '5 kg', peopleFed: 10, linkedImpactLogId: null },
        { category: 'human', weightKg: 5, quantityText: '5 kg', peopleFed: 10, linkedImpactLogId: null },
      ]
    );

    expect(stats.foodSaved).toBe(10);
    expect(stats.peopleFed).toBe(20);
    expect(stats.donationsMade).toBe(2);
    expect(stats.totalSavedEntries).toBe(2);
  });
});
