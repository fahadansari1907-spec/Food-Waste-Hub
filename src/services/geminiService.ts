import { auth } from '../lib/firebase';
import type {
  AnimalFeedingAdvice,
  CommunityReply,
  CommunityStory,
  DashboardStats,
  DonationEntry,
  DonationSafety,
  FoodWasteImpact,
  GroundingSource,
  LanguageCode,
  PaginatedStoriesResult,
  PickupStatus,
  PortionCalculation,
  ProductHealth,
  ShelterSearchResult,
  UserLedger,
} from '../types/hub';

export type {
  AnimalFeedingAdvice,
  CommunityReply,
  CommunityStory,
  DashboardStats,
  DonationEntry,
  DonationSafety,
  FoodWasteImpact,
  GroundingSource,
  PaginatedStoriesResult,
  PickupStatus,
  PortionCalculation,
  ProductHealth,
  ShelterSearchResult,
  UserLedger,
};

function getActiveLanguage(): LanguageCode {
  if (typeof window === 'undefined') return 'en';
  const stored = window.localStorage.getItem('fwh_language');
  if (stored === 'en' || stored === 'hi' || stored === 'es' || stored === 'fr' || stored === 'ar') {
    return stored;
  }
  return 'en';
}

function formatClientErrorMessage(rawMessage: unknown, status: number): string {
  if (typeof rawMessage === 'string' && rawMessage.trim()) {
    const trimmed = rawMessage.trim();
    if (trimmed.startsWith('{')) {
      try {
        const parsed = JSON.parse(trimmed);
        const inner = parsed?.error ?? parsed;
        const code = Number(inner?.code || status);
        if (code === 503 || String(inner?.status).toUpperCase() === 'UNAVAILABLE') {
          return 'The AI service is temporarily busy due to high demand. Please try again in a few seconds.';
        }
        if (code === 429) {
          return 'Too many requests right now. Please wait a moment and try again.';
        }
        if (typeof inner?.message === 'string' && inner.message.trim()) {
          return inner.message.trim();
        }
      } catch {
        // Fallback below
      }
    }
    return trimmed;
  }

  if (status === 503) {
    return 'The AI service is temporarily busy due to high demand. Please try again in a few seconds.';
  }
  if (status === 429) {
    return 'Too many requests right now. Please wait a moment and try again.';
  }
  return `Request failed (status ${status}). Please try again.`;
}

async function getAuthHeaders(): Promise<Record<string, string>> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Please sign in to continue.');
  }
  const token = await user.getIdToken();
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
    'X-App-Language': getActiveLanguage(),
  };
}

async function requestJSON<T>(
  url: string,
  method: 'GET' | 'POST' | 'PATCH' | 'DELETE',
  body?: unknown
): Promise<T> {
  const headers = await getAuthHeaders();
  const payload =
    body !== undefined && typeof body === 'object' && body !== null && url.startsWith('/api/gemini/')
      ? { language: getActiveLanguage(), ...(body as Record<string, unknown>) }
      : body;

  const res = await fetch(url, {
    method,
    headers,
    ...(payload !== undefined ? { body: JSON.stringify(payload) } : {}),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(formatClientErrorMessage(errorData?.error, res.status));
  }

  return res.json();
}

export const analyzeFoodWasteImpact = async (
  foodType: string,
  quantity: string,
  saveToLedger: boolean = false
): Promise<FoodWasteImpact> => {
  return requestJSON<FoodWasteImpact>('/api/gemini/analyze-impact', 'POST', {
    foodType,
    quantity,
    saveToLedger,
  });
};

export const saveImpactLogApi = async (input: {
  foodType: string;
  quantity: string;
  peopleFed: number;
  waterSaved: string;
  environmentalImpact: string;
}): Promise<{ stats: DashboardStats }> => {
  return requestJSON<{ stats: DashboardStats }>('/api/impact-logs', 'POST', input);
};

export const analyzeProductHealth = async (
  productName: string,
  imageData?: string,
  location?: string
): Promise<ProductHealth> => {
  return requestJSON<ProductHealth>('/api/gemini/analyze-health', 'POST', {
    productName,
    imageData,
    location,
  });
};

export const calculatePortions = async (
  age: number,
  weight: number,
  activityLevel: string,
  location?: string
): Promise<PortionCalculation> => {
  return requestJSON<PortionCalculation>('/api/gemini/calculate-portions', 'POST', {
    age,
    weight,
    activityLevel,
    location,
  });
};

export const analyzeDonationSafety = async (
  foodType: string,
  quantity: string,
  condition: string
): Promise<DonationSafety> => {
  return requestJSON<DonationSafety>('/api/gemini/analyze-donation-safety', 'POST', {
    foodType,
    quantity,
    condition,
  });
};

export const suggestAnimalFeeding = async (foodType: string): Promise<AnimalFeedingAdvice> => {
  return requestJSON<AnimalFeedingAdvice>('/api/gemini/suggest-animal-feeding', 'POST', {
    foodType,
  });
};

export const searchNearbyShelters = async (
  location: string,
  category: 'human' | 'animal',
  foodType?: string
): Promise<ShelterSearchResult> => {
  return requestJSON<ShelterSearchResult>('/api/gemini/search-shelters', 'POST', {
    location,
    category,
    foodType,
  });
};

export const fetchUserLedger = async (options?: {
  limit?: number;
  impactOffset?: number;
  donationOffset?: number;
}): Promise<UserLedger> => {
  const params = new URLSearchParams();
  if (options?.limit) params.set('limit', String(options.limit));
  if (options?.impactOffset) params.set('impactOffset', String(options.impactOffset));
  if (options?.donationOffset) params.set('donationOffset', String(options.donationOffset));
  const qs = params.toString();
  return requestJSON<UserLedger>(`/api/ledger${qs ? `?${qs}` : ''}`, 'GET');
};

export const deleteImpactLogApi = async (
  id: number
): Promise<{ deleted: boolean; stats: DashboardStats }> => {
  return requestJSON<{ deleted: boolean; stats: DashboardStats }>(`/api/impact-logs/${id}`, 'DELETE');
};

export const deleteDonationApi = async (
  id: number
): Promise<{ deleted: boolean; stats: DashboardStats }> => {
  return requestJSON<{ deleted: boolean; stats: DashboardStats }>(`/api/donations/${id}`, 'DELETE');
};

export const fetchCommunityStories = async (options?: {
  limit?: number;
  offset?: number;
}): Promise<PaginatedStoriesResult> => {
  const params = new URLSearchParams();
  if (options?.limit) params.set('limit', String(options.limit));
  if (options?.offset) params.set('offset', String(options.offset));
  const qs = params.toString();
  return requestJSON<PaginatedStoriesResult>(`/api/stories${qs ? `?${qs}` : ''}`, 'GET');
};

export const publishCommunityStory = async (input: {
  content: string;
  type: string;
  impact: string;
  location: string;
}): Promise<CommunityStory> => {
  const data = await requestJSON<{ story: CommunityStory }>('/api/stories', 'POST', input);
  return data.story;
};

export const deleteCommunityStoryApi = async (storyId: number): Promise<{ deleted: boolean }> => {
  return requestJSON<{ deleted: boolean }>(`/api/stories/${storyId}`, 'DELETE');
};

export const toggleStoryLikeApi = async (
  storyId: number
): Promise<{ likedByMe: boolean; likes: number }> => {
  return requestJSON<{ likedByMe: boolean; likes: number }>(`/api/stories/${storyId}/like`, 'POST', {});
};

export const postStoryReplyApi = async (
  storyId: number,
  content: string
): Promise<CommunityReply> => {
  const data = await requestJSON<{ reply: CommunityReply }>(
    `/api/stories/${storyId}/replies`,
    'POST',
    { content }
  );
  return data.reply;
};

export const deleteStoryReplyApi = async (
  storyId: number,
  replyId: number
): Promise<{ deleted: boolean }> => {
  return requestJSON<{ deleted: boolean }>(`/api/stories/${storyId}/replies/${replyId}`, 'DELETE');
};

export const recordDonationApi = async (input: {
  category: 'human' | 'animal';
  foodType: string;
  quantity: string;
  condition?: string;
  location?: string;
  peopleFed?: number;
  pickupRequested?: boolean;
  pickupWindow?: string;
  assignedShelter?: string;
  linkedImpactLogId?: number;
  deduplicateImpact?: boolean;
}): Promise<{ donation: DonationEntry; stats: DashboardStats }> => {
  return requestJSON<{ donation: DonationEntry; stats: DashboardStats }>('/api/donations', 'POST', input);
};

export const updateDonationPickupApi = async (
  id: number,
  updates: {
    pickupStatus: 'pending' | 'scheduled' | 'completed';
    pickupWindow?: string | null;
    assignedShelter?: string | null;
  }
): Promise<{ donation: DonationEntry; stats: DashboardStats }> => {
  return requestJSON<{ donation: DonationEntry; stats: DashboardStats }>(
    `/api/donations/${id}/pickup`,
    'PATCH',
    updates
  );
};

export const deleteAccountApi = async (): Promise<{ deleted: boolean }> => {
  return requestJSON<{ deleted: boolean }>('/api/account', 'DELETE');
};
