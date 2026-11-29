import { describe, expect, it } from 'vitest';
import { formatCoordinates, reverseGeocodeCoordinates } from '../src/utils/location';

describe('location utilities', () => {
  it('formats latitude and longitude cleanly', () => {
    expect(formatCoordinates(26.78934, 80.91982)).toBe('Lat: 26.7893, Lng: 80.9198');
  });

  it('resolves city and state from reverse geocoding responses', async () => {
    const mockFetch = async () =>
      ({
        ok: true,
        json: async () => ({
          address: {
            city: 'Lucknow',
            state: 'Uttar Pradesh',
            country: 'India',
          },
        }),
      }) as Response;

    const resolved = await reverseGeocodeCoordinates(26.8467, 80.9462, 'en', mockFetch as typeof fetch);
    expect(resolved).toBe('Lucknow, Uttar Pradesh');
  });

  it('falls back to formatted coordinates when reverse geocoding fails', async () => {
    const failingFetch = async () => {
      throw new Error('Network offline');
    };

    const resolved = await reverseGeocodeCoordinates(26.8467, 80.9462, 'en', failingFetch as typeof fetch);
    expect(resolved).toBe('Lat: 26.8467, Lng: 80.9462');
  });

  it('falls back to formatted coordinates on non-OK HTTP status', async () => {
    const errorStatusFetch = async () =>
      ({
        ok: false,
        status: 503,
      }) as Response;

    const resolved = await reverseGeocodeCoordinates(41.8781, -87.6298, 'en', errorStatusFetch as typeof fetch);
    expect(resolved).toBe('Lat: 41.8781, Lng: -87.6298');
  });
});
