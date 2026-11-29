import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { usePreferences } from '../contexts/PreferencesContext';
import { calculatePortions } from '../services/geminiService';
import type { PortionCalculation } from '../types/hub';
import { detectCurrentLocationName } from '../utils/location';

export function PortionCalculator() {
  const { t, language, defaultLocation, setDefaultLocation } = usePreferences();
  const [age, setAge] = useState('');
  const [weight, setWeight] = useState('');
  const [activity, setActivity] = useState('moderate');
  const [location, setLocation] = useState(defaultLocation);
  const [isDetecting, setIsDetecting] = useState(false);
  const [result, setResult] = useState<PortionCalculation | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!location && defaultLocation) {
      setLocation(defaultLocation);
    }
  }, [defaultLocation, location]);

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

  const handleCalculate = async () => {
    const parsedAge = Number(age);
    const parsedWeight = Number(weight);
    if (
      !Number.isFinite(parsedAge) ||
      parsedAge < 1 ||
      parsedAge > 120 ||
      !Number.isFinite(parsedWeight) ||
      parsedWeight < 1 ||
      parsedWeight > 400
    ) {
      setError(t.errors.portionValidation);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const data = await calculatePortions(parsedAge, parsedWeight, activity, location);
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError(err?.message || t.errors.portionFailed);
    } finally {
      setLoading(false);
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
            {t.portions.title}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base">
            {t.portions.subtitle}
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleCalculate();
          }}
          className="space-y-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                {t.portions.age}
              </label>
              <input
                type="number"
                min={1}
                max={120}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-600 outline-none"
                value={age}
                onChange={(e) => setAge(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                {t.portions.weightKg}
              </label>
              <input
                type="number"
                min={1}
                max={400}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-600 outline-none"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                {t.portions.activityLevel}
              </label>
              <select
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-600 outline-none"
                value={activity}
                onChange={(e) => setActivity(e.target.value)}
              >
                <option value="low">{t.portions.low}</option>
                <option value="moderate">{t.portions.moderate}</option>
                <option value="high">{t.portions.high}</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                {t.portions.locationOptional}
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder={t.portions.localMealsPlaceholder}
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

          <button
            type="submit"
            disabled={loading || !age || !weight}
            className="w-full btn-primary-gradient font-semibold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 disabled:opacity-50 whitespace-nowrap"
          >
            {loading ? (
              t.portions.calculating
            ) : (
              <>
                <span>{t.portions.calculateCta}</span>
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
            <div className="mt-8 space-y-6">
              <div className="p-6 bg-emerald-700 dark:bg-emerald-900 text-white rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <p className="text-emerald-200 text-xs font-semibold mb-1">
                    {t.portions.dailyCalories}
                  </p>
                  <p className="text-3xl font-bold font-mono tabular-nums">{result.calories} kcal</p>
                </div>
                <div className="sm:max-w-xs text-sm text-emerald-50 leading-relaxed">
                  {result.dailyIntakeDescription}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-3">
                    {t.portions.suggestedPortions}
                  </p>
                  <ul className="space-y-2">
                    {result.portionSuggestions?.map((item, idx) => (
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

                <div className="p-5 bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800/70 rounded-2xl flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold text-amber-900 dark:text-amber-300 mb-2">
                      {t.portions.healthAdvice}
                    </p>
                    <p className="text-sm text-amber-800 dark:text-amber-200/90 leading-relaxed">
                      {result.healthAdvice}
                    </p>
                  </div>
                  <p className="text-xs font-medium text-amber-900 dark:text-amber-300 pt-3 border-t border-amber-200 dark:border-amber-800/70">
                    "{result.encouragement}"
                  </p>
                </div>
              </div>
            </div>
          )}
        </form>
      </div>
    </motion.div>
  );
}
