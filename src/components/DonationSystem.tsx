import { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  PawPrint,
  Search,
  Share2,
  Truck,
} from 'lucide-react';
import { motion } from 'motion/react';
import { usePreferences } from '../contexts/PreferencesContext';
import {
  analyzeDonationSafety,
  recordDonationApi,
  searchNearbyShelters,
} from '../services/geminiService';
import type {
  CommunityStory,
  DashboardStats,
  DonationSafety,
  FoodHandoffDraft,
  ShelterSearchResult,
} from '../types/hub';
import { GroundedSourcesList } from './GroundedSourcesList';
import { formatShareTemplate } from '../utils/i18n';
import { detectCurrentLocationName } from '../utils/location';

export function DonationSystem({
  onStatsUpdated,
  onAddStory,
  initialDraft,
  onConsumeDraft,
  onHandoffToAnimals,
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
  onHandoffToAnimals?: (draft: FoodHandoffDraft) => void;
}) {
  const { t, language, defaultLocation, setDefaultLocation } = usePreferences();
  const [foodType, setFoodType] = useState('');
  const [quantity, setQuantity] = useState('');
  const [condition, setCondition] = useState('Fresh');
  const [location, setLocation] = useState(defaultLocation);
  const [isDetecting, setIsDetecting] = useState(false);
  const [result, setResult] = useState<DonationSafety | null>(null);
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

  const handleCheck = async () => {
    if (!foodType.trim() || !quantity.trim()) return;
    setLoading(true);
    setError(null);
    setPickupRequested(false);
    setStatusNotice(null);
    try {
      const data = await analyzeDonationSafety(foodType, quantity, condition);
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError(err?.message || t.errors.donationSafetyFailed);
    } finally {
      setLoading(false);
    }
  };

  const handleRequestPickup = async () => {
    setError(null);
    try {
      const saved = await recordDonationApi({
        category: 'human',
        foodType,
        quantity,
        condition,
        location: location || 'Local Area',
        peopleFed: result?.peopleFed || 0,
        pickupRequested: true,
        pickupWindow: pickupWindow.trim() || undefined,
        assignedShelter: assignedShelter.trim() || undefined,
      });
      if (saved.stats) {
        onStatsUpdated(saved.stats);
      }
      setPickupRequested(true);
      setStatusNotice(t.donation.pickupSuccessDesc);
    } catch (err: any) {
      setError(err?.message || t.errors.pickupRecordFailed);
    }
  };

  const handleShare = async () => {
    setError(null);
    setStatusNotice(null);
    const localizedCondition =
      condition === 'Fresh'
        ? t.donation.fresh
        : condition === 'Cooked'
          ? t.donation.cooked
          : t.donation.packaged;
    const message = formatShareTemplate(t.share.donationTemplate, {
      quantity,
      food: foodType,
      condition: localizedCondition,
      people: result?.peopleFed ?? 0,
      location: location || t.common.cityOrArea,
    });
    try {
      if (!pickupRequested) {
        const saved = await recordDonationApi({
          category: 'human',
          foodType,
          quantity,
          condition,
          location: location || 'Local Area',
          peopleFed: result?.peopleFed || 0,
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
        'donation',
        `${result?.peopleFed ?? 0} ${t.share.mealsLabel}`,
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

  const handleFindFoodBanks = async () => {
    if (!location.trim()) {
      setError(t.errors.locationRequired);
      return;
    }
    setShelterLoading(true);
    setError(null);
    try {
      const res = await searchNearbyShelters(location, 'human', foodType);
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
            {t.donation.title}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base">
            {t.donation.subtitle}
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleCheck();
          }}
          className="space-y-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                {t.common.foodType}
              </label>
              <input
                type="text"
                placeholder={t.donation.foodPlaceholder}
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
                placeholder={t.donation.quantityPlaceholder}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-600 outline-none"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                {t.donation.condition}
              </label>
              <select
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-600 outline-none"
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
              >
                <option value="Fresh">{t.donation.fresh}</option>
                <option value="Cooked">{t.donation.cooked}</option>
                <option value="Packaged">{t.donation.packaged}</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                {t.common.location}
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder={t.common.cityOrArea}
                  className="w-full pl-4 pr-24 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-600 outline-none"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
                <button
                  type="button"
                  onClick={detectLocation}
                  disabled={isDetecting}
                  className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-1.5 btn-metallic text-xs font-semibold rounded-lg disabled:opacity-50"
                >
                  {isDetecting ? t.common.detecting : t.common.detect}
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="submit"
              disabled={loading || !foodType.trim() || !quantity.trim()}
              className="btn-primary-gradient font-semibold py-3.5 px-5 rounded-xl flex items-center justify-center gap-2 disabled:opacity-50 whitespace-nowrap"
            >
              {loading ? (
                t.donation.checkingSafety
              ) : (
                <>
                  <span>{t.donation.checkSafetyCta}</span>
                  <ChevronRight size={18} />
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleFindFoodBanks}
              disabled={shelterLoading}
              className="btn-metallic font-semibold py-3.5 px-5 rounded-xl flex items-center justify-center gap-2 disabled:opacity-50 whitespace-nowrap"
            >
              <Search size={16} />
              <span>
                {shelterLoading ? t.donation.searchingFoodBanks : t.donation.findFoodBanksCta}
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
              title={`${t.donation.nearbyTitle} (${location})`}
              summary={shelterResults.summary}
              sources={shelterResults.sources}
            />
          )}

          {result && (
            <div className="mt-6 space-y-5">
              <div
                className={`p-5 rounded-2xl border flex items-start gap-4 ${
                  result.isSafe
                    ? 'bg-emerald-50 dark:bg-emerald-950/35 border-emerald-200 dark:border-emerald-800/70 text-emerald-900 dark:text-emerald-200'
                    : 'bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-800 text-red-900 dark:text-red-200'
                }`}
              >
                {result.isSafe ? (
                  <CheckCircle2
                    size={24}
                    className="shrink-0 mt-0.5 text-emerald-700 dark:text-emerald-400"
                  />
                ) : (
                  <AlertCircle
                    size={24}
                    className="shrink-0 mt-0.5 text-red-700 dark:text-red-400"
                  />
                )}
                <div className="space-y-3">
                  <div>
                    <p className="font-bold text-base">
                      {result.isSafe ? t.donation.safeHeading : t.donation.unsafeHeading}
                    </p>
                    <p className="text-sm mt-1 leading-relaxed">{result.safetyMessage}</p>
                  </div>
                  {!result.isSafe && onHandoffToAnimals && (
                    <button
                      type="button"
                      onClick={() =>
                        onHandoffToAnimals({
                          foodType: foodType.trim(),
                          quantity: quantity.trim(),
                          location: location.trim() || undefined,
                        })
                      }
                      className="btn-metallic inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap"
                    >
                      <PawPrint size={14} />
                      <span>{t.donation.tryAnimalFeeding}</span>
                    </button>
                  )}
                </div>
              </div>

              {result.precautions?.length > 0 && (
                <div className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-3">
                    {t.donation.precautions}
                  </p>
                  <ul className="space-y-2">
                    {result.precautions.map((item, idx) => (
                      <li
                        key={idx}
                        className="text-sm text-slate-700 dark:text-slate-300 flex items-start gap-2"
                      >
                        <CheckCircle2
                          size={15}
                          className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {result.isSafe && (
                <div className="space-y-4">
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
                        {pickupRequested ? t.donation.pickupLogged : t.donation.requestPickup}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={handleShare}
                      className="btn-metallic flex items-center justify-center gap-2 font-semibold py-3.5 px-5 rounded-xl whitespace-nowrap"
                    >
                      <Share2 size={18} />
                      <span>{t.donation.shareDonation}</span>
                    </button>
                  </div>

                  {pickupRequested && (
                    <div className="p-5 bg-emerald-700 dark:bg-emerald-900 text-white rounded-2xl flex items-start gap-3">
                      <Truck size={20} className="shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-sm">{t.donation.pickupSuccessTitle}</p>
                        <p className="text-sm text-emerald-50 mt-0.5 leading-relaxed">
                          {t.donation.pickupSuccessDesc} ({quantity} · {foodType})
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
              )}
            </div>
          )}
        </form>
      </div>
    </motion.div>
  );
}
