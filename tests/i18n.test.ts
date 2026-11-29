import { describe, expect, it } from 'vitest';
import { formatShareTemplate, getTranslations, LANGUAGE_OPTIONS } from '../src/utils/i18n';
import type { LanguageCode } from '../src/types/hub';

function collectLeafEntries(obj: unknown, prefix = ''): Array<[string, unknown]> {
  if (obj === null || typeof obj !== 'object' || Array.isArray(obj)) {
    return [[prefix, obj]];
  }
  const entries: Array<[string, unknown]> = [];
  for (const [key, value] of Object.entries(obj as Record<string, unknown>)) {
    const nextPath = prefix ? `${prefix}.${key}` : key;
    entries.push(...collectLeafEntries(value, nextPath));
  }
  return entries;
}

describe('i18n translations', () => {
  const allCodes: LanguageCode[] = ['en', 'hi', 'es', 'fr', 'ar'];

  it('exposes all five configured languages in LANGUAGE_OPTIONS', () => {
    expect(LANGUAGE_OPTIONS.map((opt) => opt.code)).toEqual(allCodes);
  });

  it('maintains complete key parity and non-empty strings across all languages', () => {
    const enLeaves = collectLeafEntries(getTranslations('en'));
    const enKeys = enLeaves.map(([key]) => key);

    for (const code of allCodes) {
      const dict = getTranslations(code);
      const leaves = collectLeafEntries(dict);
      expect(leaves.map(([key]) => key)).toEqual(enKeys);
      for (const [key, value] of leaves) {
        expect(typeof value, `${code}.${key} must be a string`).toBe('string');
        expect((value as string).trim().length, `${code}.${key} must be non-empty`).toBeGreaterThan(0);
      }
    }
  });

  it('interpolates localized share templates cleanly', () => {
    const en = getTranslations('en');
    const es = getTranslations('es');

    const enFormatted = formatShareTemplate(en.share.donationTemplate, {
      quantity: '5 kg',
      food: 'Rice',
      condition: 'Cooked',
      people: 10,
      location: 'Downtown',
    });
    expect(enFormatted).toContain('5 kg');
    expect(enFormatted).toContain('Rice');
    expect(enFormatted).toContain('10');
    expect(enFormatted).toContain('Downtown');
    expect(enFormatted).not.toContain('{');

    const esHealth = formatShareTemplate(es.share.healthTemplate, {
      product: 'Avena',
      score: 92,
      status: es.health.statusLabels.Healthy,
    });
    expect(esHealth).toContain('Avena');
    expect(esHealth).toContain('92');
    expect(esHealth).not.toContain('{');
  });
});
