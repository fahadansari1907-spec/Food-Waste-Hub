import { useEffect, useState } from 'react';
import { AlertCircle, ChevronRight, PawPrint, Search, Share2, Truck } from 'lucide-react';
import { motion } from 'motion/react';
import { usePreferences } from '../contexts/PreferencesContext';
import {
  recordDonationApi,
  searchNearbyShelters,
  suggestAnimalFeeding,
} from '../services/geminiService';
import type {
  AnimalFeedingAdvice,
  CommunityStory,
  DashboardStats,
  FoodHandoffDraft,
  ShelterSearchResult,
} from '../types/hub';
import { GroundedSourcesList } from './GroundedSourcesList';
import { formatShareTemplate } from '../utils/i18n';
import { detectCurrentLocationName } from '../utils/location';

export function AnimalFeeding({
  onStatsUpdated,
  onAddStory,
  initialDraft,
  onConsumeDraft,
}: {
  onStatsUpdated: (stats: DashboardStats) => void;
  onAddStory: (
    content: string,
    type: string,
    impact: string,
    location?: string
  ) => Promise<CommunityStory>;
  initialDraft?: FoodHandoffDraft | null;
  onConsumeDraft?: () => void;
}) {
  const { t, language, defaultLocation, setDefaultLocation } = usePreferences();
  const [foodType, setFoodType] = useState('');
  const [quantity, setQuantity] = useState('');
  const [location, setLocation] = useState(defaultLocation);
  const [isDetecting, setIsDetecting] = useState(false);
  const [result, setResult] = useState<AnimalFeedingAdvice | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pickupRequested, setPickupRequested] = useState(false);
  const [pickupWindow, setPickupWindow] = useState('');
  const [assignedShelter, setAssignedShelter] = useState('');
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [shelterLoading, setShelterLoading] = useState(false);
  const [shelterResults, setShelterResults] = useState<ShelterSearchResult | null>(null);

  useEffect(() => {
    if (!location && defaultLocation) {
      setLocation(defaultLocation);
    }
  }, [defaultLocation, location]);

  useEffect(() => {
    if (!initialDraft) return;
    if (initialDraft.foodType) setFoodType(initialDraft.foodType);
    if (initialDraft.quantity) setQuantity(initialDraft.quantity);
    if (initialDraft.location) setLocation(initialDraft.location);
    setResult(null);
    setError(null);
    setPickupRequested(false);
    setStatusNotice(null);
    onConsumeDraft?.();
  }, [initialDraft, onConsumeDraft]);

  const detectLocation = async () => {
    setIsDetecting(true);
    setError(null);
    try {
      const detected = await detectCurrentLocationName(language);
      setLocation(detected.location);
      if (!defaultLocation.trim()) {
        setDefaultLocation(detected.location);
      }
    } catch (err: any) {
      if (err?.message === 'GEO_UNSUPPORTED') {
        setError(t.errors.geoUnsupported);
      } else {
        setError(t.errors.geoFailed);
      }
    } finally {
      setIsDetecting(false);
    }
  };

  const handleSuggest = async () => {
    if (!foodType.trim()) return;
    setLoading(true);
    setError(null);
    setPickupRequested(false);
    setStatusNotice(null);
    try {
      const data = await suggestAnimalFeeding(foodType);
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError(err?.message || t.errors.animalFailed);
    } finally {
      setLoading(false);
    }
  };

  const handleRequestPickup = async () => {
    setError(null);
    try {
      const saved = await recordDonationApi({
        category: 'animal',
        foodType,
        quantity: quantity || '1 kg',
        location: location || 'Local Area',
        pickupRequested: true,
        pickupWindow: pickupWindow.trim() || undefined,
        assignedShelter: assignedShelter.trim() || undefined,
      });
      if (saved.stats) {
        onStatsUpdated(saved.stats);
      }
      setPickupRequested(true);
      setStatusNotice(t.animals.pickupSuccessDesc);
    } catch (err: any) {
      setError(err?.message || t.errors.pickupRecordFailed);
    }
  };

  const handleShare = async () => {
    setError(null);
    setStatusNotice(null);
    const qtyLabel = quantity || '1 kg';
    const message = formatShareTemplate(t.share.animalTemplate, {
      quantity: qtyLabel,
      food: foodType,
      location: location || t.common.cityOrArea,
    });
    try {
      if (!pickupRequested) {
        const saved = await recordDonationApi({
          category: 'animal',
          foodType,
          quantity: quantity || '1 kg',
          location: location || 'Local Area',
          pickupRequested: false,
          pickupWindow: pickupWindow.trim() || undefined,
          assignedShelter: assignedShelter.trim() || undefined,
        });
        if (saved.stats) {
          onStatsUpdated(saved.stats);
        }
      }
      await onAddStory(
        message,
        'animal',
        t.share.animalHelpLabel,
        location || 'Local Area'
      );
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(message).catch(() => {});
      }
      setStatusNotice(t.share.sharedAndLogged);
    } catch (err: any) {
      setError(err?.message || t.errors.shareFailed);
    }
  };

  const handleFindAnimalShelters = async () => {
    if (!location.trim()) {
      setError(t.errors.locationRequired);
      return;
    }
    setShelterLoading(true);
    setError(null);
    try {
      const res = await searchNearbyShelters(location, 'animal', foodType);
      setShelterResults(res);
    } catch (err: any) {
      setError(err?.message || t.errors.shelterSearchFailed);
    } finally {
      setShelterLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -16 }}
      transition={{ duration: 0.18 }}
      className="p-6 sm:p-8"
    >
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
            {t.animals.title}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base">
            {t.animals.subtitle}
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSuggest();
          }}
          className="space-y-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                {t.animals.foodPrompt}
              </label>
              <input
                type="text"
                placeholder={t.animals.foodPlaceholder}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-600 outline-none"
                value={foodType}
                onChange={(e) => setFoodType(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                {t.common.quantity}
              </label>
              <input
                type="text"
                placeholder={t.animals.quantityPlaceholder}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-600 outline-none"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                {t.animals.locationLabel}
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder={t.common.cityOrArea}
                  className="w-full pl-4 pr-20 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-600 outline-none"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
                <button
                  type="button"
                  onClick={detectLocation}
                  disabled={isDetecting}
                  className="absolute right-2 top-1/2 -translate-y-1/2 px-2.5 py-1.5 btn-metallic text-xs font-semibold rounded-lg disabled:opacity-50"
                >
                  {isDetecting ? '...' : t.common.detect}
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="submit"
              disabled={loading || !foodType.trim()}
              className="btn-primary-gradient font-semibold py-3.5 px-5 rounded-xl flex items-center justify-center gap-2 disabled:opacity-50 whitespace-nowrap"
            >
              {loading ? (
                t.animals.analyzing
              ) : (
                <>
                  <span>{t.animals.suggestCta}</span>
                  <ChevronRight size={18} />
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleFindAnimalShelters}
              disabled={shelterLoading}
              className="btn-metallic font-semibold py-3.5 px-5 rounded-xl flex items-center justify-center gap-2 disabled:opacity-50 whitespace-nowrap"
            >
              <Search size={16} />
              <span>
                {shelterLoading ? t.animals.searchingShelters : t.animals.findSheltersCta}
              </span>
            </button>
          </div>

          {error && (
            <div className="p-4 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-300 text-sm flex items-center gap-2">
              <AlertCircle size={18} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {shelterResults && (
            <GroundedSourcesList
              title={`${t.animals.nearbyTitle} (${location})`}
              summary={shelterResults.summary}
              sources={shelterResults.sources}
            />
          )}

          {result && (
            <div className="space-y-6">
              {result.suitableAnimals.length === 0 ? (
                <div className="p-6 bg-red-50 dark:bg-red-950/40 rounded-2xl border border-red-200 dark:border-red-800 text-center">
                  <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/50 flex items-center justify-center mx-auto mb-3 text-red-700 dark:text-red-300">
                    <AlertCircle size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-red-900 dark:text-red-200 mb-1.5">
                    {t.animals.notSafeTitle}
                  </h3>
                  <p className="text-sm text-red-800 dark:text-red-300 leading-relaxed max-w-md mx-auto">
                    {result.generalAdvice || t.animals.notSafeTitle}
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {result.suitableAnimals.map((item, i) => (
                      <div
                        key={i}
                        className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl space-y-2"
                      >
                        <div className="flex items-center gap-2.5">
                          <PawPrint
                            size={18}
                            className="text-emerald-600 dark:text-emerald-400 shrink-0"
                          />
                          <h4 className="font-bold text-slate-900 dark:text-slate-100">
                            {item.animal}
                          </h4>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          <span className="font-semibold text-amber-700 dark:text-amber-400">
                            {t.animals.precautionLabel}{' '}
                          </span>
                          {item.precaution}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="p-5 bg-emerald-50 dark:bg-emerald-950/35 rounded-2xl border border-emerald-200 dark:border-emerald-800/70 flex items-start gap-3">
                    <AlertCircle
                      size={18}
                      className="text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5"
                    />
                    <p className="text-sm text-emerald-900 dark:text-emerald-200 leading-relaxed">
                      {result.generalAdvice}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-4">
                    <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                      {t.animals.donateHeading}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                          {t.ledger.pickupWindowLabel}
                        </label>
                        <input
                          type="text"
                          placeholder={t.ledger.pickupWindowPlaceholder}
                          value={pickupWindow}
                          onChange={(e) => setPickupWindow(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-600 outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                          {t.ledger.shelterLabel}
                        </label>
                        <input
                          type="text"
                          placeholder={t.ledger.shelterPlaceholder}
                          value={assignedShelter}
                          onChange={(e) => setAssignedShelter(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-600 outline-none"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={handleRequestPickup}
                        disabled={pickupRequested}
                        className="btn-primary-gradient flex items-center justify-center gap-2 font-semibold py-3.5 px-5 rounded-xl disabled:opacity-60 whitespace-nowrap"
                      >
                        <Truck size={18} />
                        <span>
                          {pickupRequested ? t.animals.pickupLogged : t.animals.requestPickup}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={handleShare}
                        className="btn-metallic flex items-center justify-center gap-2 font-semibold py-3.5 px-5 rounded-xl whitespace-nowrap"
                      >
                        <Share2 size={18} />
                        <span>{t.animals.shareDonation}</span>
                      </button>
                    </div>

                    {pickupRequested && (
                      <div className="p-5 bg-emerald-700 dark:bg-emerald-900 text-white rounded-2xl flex items-start gap-3">
                        <Truck size={20} className="shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold text-sm">{t.animals.pickupLogged}</p>
                          <p className="text-sm text-emerald-50 mt-0.5 leading-relaxed">
                            {t.animals.pickupSuccessDesc}
                          </p>
                        </div>
                      </div>
                    )}

                    {statusNotice && (
                      <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
                        {statusNotice}
                      </p>
                    )}
                  </div>
                </>
              )}
            </div>
          )}
        </form>
      </div>
    </motion.div>
  );
}
