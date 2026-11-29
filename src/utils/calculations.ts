import { parseQuantity } from './quantity.ts';
import type { DashboardStats } from '../types/hub.ts';

export interface ImpactRowForStats {
  id: number;
  weightKg: number;
  quantityText: string;
  peopleFed: number;
}

export interface DonationRowForStats {
  category: string;
  weightKg: number;
  quantityText: string;
  peopleFed: number;
  linkedImpactLogId?: number | null;
}

export function computeBaselineCalories(
  age: number,
  weightKg: number,
  activityLevel: string
): number {
  const normalizedActivity = String(activityLevel || 'moderate').toLowerCase();
  const activityFactor =
    normalizedActivity === 'high' ? 1.55 : normalizedActivity === 'low' ? 1.2 : 1.375;
  const bmrApprox = 10 * weightKg + 6.25 * 168 - 5 * age - 78;
  const tdee = Math.round((Math.max(1000, bmrApprox) * activityFactor) / 10) * 10;
  return Math.min(4500, Math.max(1200, tdee));
}

export function computeDashboardStatsFromRows(
  impactRows: ImpactRowForStats[],
  donationRows: DonationRowForStats[]
): DashboardStats {
  const linkedImpactIds = new Set<number>();
  for (const row of donationRows) {
    if (typeof row.linkedImpactLogId === 'number' && row.linkedImpactLogId > 0) {
      linkedImpactIds.add(row.linkedImpactLogId);
    }
  }

  let totalKg = 0;
  let totalUnits = 0;
  let totalPeople = 0;
  let animalDonationsCount = 0;
  let unlinkedImpactCount = 0;

  for (const row of impactRows) {
    if (linkedImpactIds.has(row.id)) {
      continue;
    }
    unlinkedImpactCount += 1;
    totalPeople += Number(row.peopleFed) || 0;
    const parsed = parseQuantity(row.quantityText);
    if (parsed.isWeightUnit) {
      totalKg += Number(row.weightKg) || parsed.weightKg;
    } else {
      totalUnits += parsed.unitCount;
    }
  }

  for (const row of donationRows) {
    if (row.category === 'animal') {
      animalDonationsCount += 1;
    }
    totalPeople += Number(row.peopleFed) || 0;
    const parsed = parseQuantity(row.quantityText);
    if (parsed.isWeightUnit) {
      totalKg += Number(row.weightKg) || parsed.weightKg;
    } else {
      totalUnits += parsed.unitCount;
    }
  }

  return {
    foodSaved: Math.round(totalKg * 100) / 100,
    unitCount: totalUnits,
    peopleFed: totalPeople,
    donationsMade: donationRows.length,
    animalDonationsCount,
    totalSavedEntries: unlinkedImpactCount + donationRows.length,
  };
}
