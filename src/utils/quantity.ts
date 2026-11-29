import type { LanguageCode } from '../types/hub';

export interface ParsedQuantity {
  weightKg: number;
  unitCount: number;
  isWeightUnit: boolean;
}

const GRAM_UNITS = new Set([
  'g',
  'gm',
  'gms',
  'gram',
  'grams',
  'gramo',
  'gramos',
  'gramme',
  'grammes',
  'ग्राम',
  'जी',
  'جم',
  'غرام',
  'جرام',
]);

const KG_UNITS = new Set([
  'kg',
  'kgs',
  'kilo',
  'kilos',
  'kilogram',
  'kilograms',
  'kilogramo',
  'kilogramos',
  'kilogramme',
  'kilogrammes',
  'किग्रा',
  'किलो',
  'किलोग्राम',
  'كجم',
  'كيلو',
  'كيلوغرام',
  'كيلوجرام',
]);

const LB_UNITS = new Set([
  'lb',
  'lbs',
  'pound',
  'pounds',
  'libra',
  'libras',
  'livre',
  'livres',
  'رطل',
]);

const OZ_UNITS = new Set([
  'oz',
  'ounce',
  'ounces',
  'onza',
  'onzas',
  'once',
  'onces',
  'أوقية',
  'أونصة',
]);

const TON_UNITS = new Set([
  'ton',
  'tons',
  'tonne',
  'tonnes',
  'tonelada',
  'toneladas',
  'طن',
  'टन',
]);

function parseNumericToken(rawNum: string): number {
  const cleaned = rawNum.replace(/,/g, '').trim();
  // Mixed fraction: "1 1/2"
  const mixedMatch = cleaned.match(/^(\d+)\s+(\d+)\s*\/\s*(\d+)$/);
  if (mixedMatch) {
    const whole = Number(mixedMatch[1]);
    const num = Number(mixedMatch[2]);
    const den = Number(mixedMatch[3]);
    if (den > 0) return whole + num / den;
  }
  // Simple fraction: "1/2"
  const fracMatch = cleaned.match(/^(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/);
  if (fracMatch) {
    const num = Number(fracMatch[1]);
    const den = Number(fracMatch[2]);
    if (den > 0) return num / den;
  }
  return parseFloat(cleaned);
}

export function parseQuantity(quantityStr: string): ParsedQuantity {
  if (!quantityStr) {
    return { weightKg: 0, unitCount: 0, isWeightUnit: false };
  }

  // Matches mixed fractions ("1 1/2 kg"), fractions ("1/2 kg"), comma numbers ("1,500 g"), and Unicode units
  const match = quantityStr
    .trim()
    .match(/(\d+(?:\s+\d+\s*\/\s*\d+|\s*\/\s*\d+|(?:,\d{3})*(?:\.\d+)?))\s*([\p{L}\p{M}]+)?/u);

  if (!match) {
    return { weightKg: 0, unitCount: 0, isWeightUnit: false };
  }

  const value = parseNumericToken(match[1]);
  if (!Number.isFinite(value) || value <= 0) {
    return { weightKg: 0, unitCount: 0, isWeightUnit: false };
  }

  const unit = (match[2] || '').toLowerCase();

  const isKnownWeight =
    !unit ||
    KG_UNITS.has(unit) ||
    GRAM_UNITS.has(unit) ||
    LB_UNITS.has(unit) ||
    OZ_UNITS.has(unit) ||
    TON_UNITS.has(unit);

  // Bare number defaults to kg; explicit English & localized weight units convert accurately
  if (isKnownWeight) {
    let weightKg = value;
    if (GRAM_UNITS.has(unit)) {
      weightKg = value / 1000;
    } else if (LB_UNITS.has(unit)) {
      weightKg = value * 0.453592;
    } else if (OZ_UNITS.has(unit)) {
      weightKg = value * 0.0283495;
    } else if (TON_UNITS.has(unit)) {
      weightKg = value * 1000;
    }

    return {
      weightKg: Math.round(weightKg * 1000) / 1000,
      unitCount: 0,
      isWeightUnit: true,
    };
  }

  // Non-weight units (meals, loaves, pieces, boxes, etc.) stay separate from kg
  return {
    weightKg: 0,
    unitCount: Math.max(1, Math.round(value)),
    isWeightUnit: false,
  };
}

export function formatWeight(kg: number): string {
  if (!kg || kg <= 0) return '0 kg';
  if (kg >= 1000) {
    return `${(kg / 1000).toFixed(1)} tons`;
  }
  if (kg < 0.1) {
    return `${Math.round(kg * 1000)} g`;
  }
  return `${kg.toFixed(1)} kg`;
}

export function formatRelativeTime(isoDate: string, lang: LanguageCode = 'en'): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '—';
  const diffSec = Math.round((date.getTime() - Date.now()) / 1000);
  const absSec = Math.abs(diffSec);

  try {
    const rtf = new Intl.RelativeTimeFormat(lang, { numeric: 'auto', style: 'short' });
    if (absSec < 60) return rtf.format(0, 'second');
    const diffMins = Math.round(diffSec / 60);
    if (Math.abs(diffMins) < 60) return rtf.format(diffMins, 'minute');
    const diffHours = Math.round(diffMins / 60);
    if (Math.abs(diffHours) < 24) return rtf.format(diffHours, 'hour');
    const diffDays = Math.round(diffHours / 24);
    return rtf.format(diffDays, 'day');
  } catch {
    const diffMins = Math.floor(absSec / 60);
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays}d ago`;
  }
}
