export type Section =
  | 'home'
  | 'impact'
  | 'health'
  | 'portions'
  | 'donation'
  | 'animals'
  | 'pulse'
  | 'ledger'
  | 'settings';

export type LanguageCode = 'en' | 'hi' | 'es' | 'fr' | 'ar';

export interface DashboardStats {
  foodSaved: number;
  unitCount: number;
  peopleFed: number;
  donationsMade: number;
  animalDonationsCount?: number;
  totalSavedEntries?: number;
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface FoodWasteImpact {
  peopleFed: number;
  waterSaved: string;
  environmentalImpact: string;
  emotionalMessage: string;
  savedToLedger?: boolean;
  stats?: DashboardStats;
}

export interface ProductHealth {
  productName: string;
  healthStatus: 'Healthy' | 'Moderately Healthy' | 'Unhealthy';
  harmfulIngredients: string[];
  healthEffects: string;
  alternatives: string[];
  healthScore: number;
  liveSearchSummary?: string;
  liveSources?: GroundingSource[];
}

export interface PortionCalculation {
  calories: number;
  dailyIntakeDescription: string;
  portionSuggestions: string[];
  healthAdvice: string;
  encouragement: string;
}

export interface DonationSafety {
  isSafe: boolean;
  peopleFed: number;
  precautions: string[];
  safetyMessage: string;
}

export interface AnimalFeedingAdvice {
  suitableAnimals: Array<{
    animal: string;
    precaution: string;
  }>;
  generalAdvice: string;
}

export interface ShelterSearchResult {
  summary: string;
  sources: GroundingSource[];
}

export interface CommunityReply {
  id: number;
  authorName: string;
  content: string;
  createdAt: string;
  isOwner: boolean;
}

export interface CommunityStory {
  id: number;
  user: string;
  type: string;
  content: string;
  location: string;
  impact: string;
  likes: number;
  likedByMe: boolean;
  isOwner: boolean;
  createdAt: string;
  replies: CommunityReply[];
}

export interface ImpactLogEntry {
  id: number;
  foodType: string;
  quantityText: string;
  weightKg: number;
  peopleFed: number;
  waterSaved: string;
  environmentalImpact: string;
  createdAt: string;
}

export type PickupStatus = 'none' | 'pending' | 'scheduled' | 'completed';

export interface DonationEntry {
  id: number;
  category: 'human' | 'animal';
  foodType: string;
  quantityText: string;
  weightKg: number;
  condition: string | null;
  location: string | null;
  peopleFed: number;
  pickupRequested: boolean;
  pickupStatus: PickupStatus;
  pickupWindow: string | null;
  assignedShelter: string | null;
  linkedImpactLogId: number | null;
  createdAt: string;
}

export interface UserLedger {
  impactLogs: ImpactLogEntry[];
  donations: DonationEntry[];
  hasMoreImpact?: boolean;
  hasMoreDonations?: boolean;
}

export interface PaginatedStoriesResult {
  stories: CommunityStory[];
  hasMore: boolean;
}

export interface FoodHandoffDraft {
  foodType: string;
  quantity?: string;
  location?: string;
}
