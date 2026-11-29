import type { LanguageCode } from '../types/hub';

export function formatCoordinates(latitude: number, longitude: number): string {
  return `Lat: ${latitude.toFixed(4)}, Lng: ${longitude.toFixed(4)}`;
}

export async function reverseGeocodeCoordinates(
  latitude: number,
  longitude: number,
  lang: LanguageCode = 'en',
  fetchImpl: typeof fetch = fetch
): Promise<string> {
  const fallback = formatCoordinates(latitude, longitude);
  const controller = new AbortController();
  const timeoutId = globalThis.setTimeout(() => controller.abort(), 4000);

  try {
    const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(
      latitude
    )}&lon=${encodeURIComponent(longitude)}&zoom=12&accept-language=${encodeURIComponent(lang)}`;

    const response = await fetchImpl(url, {
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
      },
    });

    if (!response.ok) {
      return fallback;
    }

    const data = (await response.json()) as {
      address?: Record<string, string | undefined>;
      name?: string;
    };
    const addr = data?.address;
    if (!addr) {
      return data?.name?.trim() || fallback;
    }

    const locality =
      addr.city ||
      addr.town ||
      addr.village ||
      addr.municipality ||
      addr.suburb ||
      addr.neighbourhood ||
      addr.county;
    const region = addr.state || addr.region || addr.country;

    if (locality && region && locality !== region) {
      return `${locality}, ${region}`;
    }
    if (locality) return locality;
    if (region) return region;
    return fallback;
  } catch {
    return fallback;
  } finally {
    globalThis.clearTimeout(timeoutId);
  }
}

export function detectCurrentLocationName(
  lang: LanguageCode = 'en'
): Promise<{ location: string; usedCoordinatesFallback: boolean }> {
  return new Promise((resolve, reject) => {
    if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
      reject(new Error('GEO_UNSUPPORTED'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        const resolved = await reverseGeocodeCoordinates(latitude, longitude, lang);
        const fallback = formatCoordinates(latitude, longitude);
        resolve({
          location: resolved,
          usedCoordinatesFallback: resolved === fallback,
        });
      },
      (err) => {
        reject(err);
      },
      { timeout: 10000, maximumAge: 300000 }
    );
  });
}
