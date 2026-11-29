import { useEffect, useState } from 'react';
import {
  AlertCircle,
  BookmarkCheck,
  BookmarkPlus,
  ChevronRight,
  Droplets,
  HandHelping,
  HeartPulse,
  PawPrint,
  Users,
} from 'lucide-react';
import { motion } from 'motion/react';
import { usePreferences } from '../contexts/PreferencesContext';
import { analyzeFoodWasteImpact, saveImpactLogApi } from '../services/geminiService';
import type { DashboardStats, FoodHandoffDraft, FoodWasteImpact } from '../types/hub';
import { parseQuantity } from '../utils/quantity';

export function ImpactAnalyzer({
  onStatsUpdated,
  onHandoffTo,
}: {
  onStatsUpdated: (stats: DashboardStats) => void;
  onHandoffTo: (target: 'donation' | 'animals', draft: FoodHandoffDraft) => void;
}) {
  const { autoSaveImpact, t } = usePreferences();
  const [foodType, setFoodType] = useState('');
  const [quantity, setQuantity] = useState('');
  const [saveToggle, setSaveToggle] = useState(autoSaveImpact);
  const [result, setResult] = useState<FoodWasteImpact | null>(null);
  const [analyzedSnapshot, setAnalyzedSnapshot] = useState<{
    foodType: string;
    quantity: string;
  } | null>(null);
  const [savedToLedger, setSavedToLedger] = useState(false);
  const [savingLedger, setSavingLedger] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setSaveToggle(autoSaveImpact);
  }, [autoSaveImpact]);

  const parsedInput = parseQuantity(quantity);

  const handleAnalyze = async () => {
    if (!foodType.trim() || !quantity.trim()) return;
    setLoading(true);
    setError(null);
    setSavedToLedger(false);
    try {
      const data = await analyzeFoodWasteImpact(foodType.trim(), quantity.trim(), saveToggle);
      setResult(data);
      setAnalyzedSnapshot({ foodType: foodType.trim(), quantity: quantity.trim() });
      setSavedToLedger(Boolean(data.savedToLedger));
      if (data.stats) {
        onStatsUpdated(data.stats);
      }
    } catch (err: any) {
      console.error(err);
      setError(err?.message || t.errors.impactFailed);
    } finally {
      setLoading(false);
    }
  };

  const handleManualSave = async () => {
    if (!result || !analyzedSnapshot || savedToLedger) return;
    setSavingLedger(true);
    setError(null);
    try {
      const saved = await saveImpactLogApi({
        foodType: analyzedSnapshot.foodType,
        quantity: analyzedSnapshot.quantity,
        peopleFed: result.peopleFed,
        waterSaved: result.waterSaved,
        environmentalImpact: result.environmentalImpact,
      });
      if (saved.stats) {
        onStatsUpdated(saved.stats);
      }
      setSavedToLedger(true);
    } catch (err: any) {
      setError(err?.message || t.errors.saveLedgerFailed);
    } finally {
      setSavingLedger(false);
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
            {t.impact.title}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base">
            {t.impact.subtitle}
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleAnalyze();
          }}
          className="space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                {t.common.foodType}
              </label>
              <input
                type="text"
                placeholder={t.impact.foodPlaceholder}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 outline-none transition-all"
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
                placeholder={t.impact.quantityPlaceholder}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 outline-none transition-all"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />
              {quantity.trim() && (parsedInput.weightKg > 0 || parsedInput.unitCount > 0) && (
                <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                  {parsedInput.isWeightUnit
                    ? `${parsedInput.weightKg} kg`
                    : `${parsedInput.unitCount} ${t.kpi.unitItemsSuffix}`}
                </p>
              )}
            </div>
          </div>

          <label className="flex items-center justify-between gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 cursor-pointer select-none">
            <div>
              <span className="block text-sm font-semibold text-slate-800 dark:text-slate-200">
                {t.impact.autoSaveLabel}
              </span>
              <span className="block text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {t.impact.autoSaveHint}
              </span>
            </div>
            <input
              type="checkbox"
              checked={saveToggle}
              onChange={(e) => setSaveToggle(e.target.checked)}
              className="w-5 h-5 rounded border-slate-300 dark:border-slate-600 text-emerald-600 focus:ring-emerald-600 shrink-0"
            />
          </label>

          <button
            type="submit"
            disabled={loading || !foodType.trim() || !quantity.trim()}
            className="w-full btn-primary-gradient font-semibold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 disabled:opacity-50 whitespace-nowrap"
          >
            {loading ? (
              t.impact.analyzing
            ) : (
              <>
                <span>{t.impact.analyzeCta}</span>
                <ChevronRight size={18} />
              </>
            )}
          </button>

          {error && (
            <div className="p-4 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-300 text-sm flex items-center gap-2">
              <AlertCircle size={18} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {result && (
            <div className="mt-8 p-6 bg-emerald-50 dark:bg-emerald-950/35 rounded-2xl border border-emerald-200 dark:border-emerald-800/70 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <div className="bg-white dark:bg-slate-900 p-2 rounded-lg text-emerald-600 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-800">
                    <Users size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                      {t.impact.potentialReach}
                    </p>
                    <p className="text-lg font-bold text-slate-900 dark:text-slate-100 font-mono tabular-nums">
                      {t.impact.peoplePrefix} {result.peopleFed} {t.impact.peopleSuffix}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-white dark:bg-slate-900 p-2 rounded-lg text-blue-600 dark:text-blue-400 border border-emerald-100 dark:border-emerald-800">
                    <Droplets size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-blue-800 dark:text-blue-300">
                      {t.impact.waterFootprint}
                    </p>
                    <p className="text-lg font-bold text-slate-900 dark:text-slate-100 font-mono tabular-nums">
                      {result.waterSaved} {t.impact.waterSuffix}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-emerald-200/70 dark:border-emerald-800/60 space-y-3">
                <div>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1">
                    {t.impact.environmentalCost}
                  </p>
                  <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
                    {result.environmentalImpact}
                  </p>
                </div>
                <div className="flex items-start gap-2.5 text-emerald-800 dark:text-emerald-300">
                  <HeartPulse size={18} className="shrink-0 mt-0.5" />
                  <p className="text-sm font-medium">{result.emotionalMessage}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-emerald-200/70 dark:border-emerald-800/60 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-medium text-emerald-900 dark:text-emerald-300">
                    {savedToLedger ? t.impact.recordedNotice : t.impact.notSavedNotice}
                  </span>
                  <button
                    type="button"
                    onClick={handleManualSave}
                    disabled={savedToLedger || savingLedger}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap ${
                      savedToLedger
                        ? 'btn-metallic cursor-default'
                        : 'btn-primary-gradient disabled:opacity-50'
                    }`}
                  >
                    {savedToLedger ? (
                      <>
                        <BookmarkCheck size={16} />
                        <span>{t.impact.savedBtn}</span>
                      </>
                    ) : (
                      <>
                        <BookmarkPlus size={16} />
                        <span>{savingLedger ? t.impact.savingBtn : t.impact.saveBtn}</span>
                      </>
                    )}
                  </button>
                </div>

                {analyzedSnapshot && (
                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        onHandoffTo('donation', {
                          foodType: analyzedSnapshot.foodType,
                          quantity: analyzedSnapshot.quantity,
                        })
                      }
                      className="btn-metallic inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap"
                    >
                      <HandHelping size={14} />
                      <span>{t.impact.donateThisFood}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onHandoffTo('animals', {
                          foodType: analyzedSnapshot.foodType,
                          quantity: analyzedSnapshot.quantity,
                        })
                      }
                      className="btn-metallic inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap"
                    >
                      <PawPrint size={14} />
                      <span>{t.impact.checkAnimalFeeding}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </form>
      </div>
    </motion.div>
  );
}
