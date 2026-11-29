import React, { useEffect, useState } from 'react';
import { AlertCircle, Camera, CheckCircle2, ChevronRight, Share2, X } from 'lucide-react';
import { motion } from 'motion/react';
import { usePreferences } from '../contexts/PreferencesContext';
import { analyzeProductHealth } from '../services/geminiService';
import type { CommunityStory, ProductHealth } from '../types/hub';
import { compressImageFile } from '../utils/imageCompression';
import { GroundedSourcesList } from './GroundedSourcesList';
import { formatShareTemplate } from '../utils/i18n';
import { detectCurrentLocationName } from '../utils/location';

export function HealthAnalyzer({
  onAddStory,
}: {
  onAddStory: (
    content: string,
    type: string,
    impact: string,
    location?: string
  ) => Promise<CommunityStory>;
}) {
  const { t, language, defaultLocation, setDefaultLocation } = usePreferences();
  const [productName, setProductName] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [imageSizeKb, setImageSizeKb] = useState<number | null>(null);
  const [compressing, setCompressing] = useState(false);
  const [location, setLocation] = useState(defaultLocation);
  const [isDetecting, setIsDetecting] = useState(false);
  const [result, setResult] = useState<ProductHealth | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [shareStatus, setShareStatus] = useState<string | null>(null);

  useEffect(() => {
    if (!location && defaultLocation) {
      setLocation(defaultLocation);
    }
  }, [defaultLocation, location]);

  const handleShare = async () => {
    if (!result) return;
    setShareStatus(null);
    const localizedStatus = t.health.statusLabels[result.healthStatus] ?? result.healthStatus;
    const message = formatShareTemplate(t.share.healthTemplate, {
      product: result.productName,
      score: result.healthScore,
      status: localizedStatus,
    });
    try {
      await onAddStory(message, 'health', localizedStatus, location || 'Local Area');
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(message).catch(() => {});
      }
      setShareStatus(t.health.sharedStatus);
    } catch (err: any) {
      setError(err?.message || t.errors.shareFailed);
    }
  };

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

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCompressing(true);
    setError(null);
    try {
      const compressed = await compressImageFile(file);
      setImage(compressed.dataUrl);
      setImageSizeKb(compressed.sizeKb);
    } catch (err: any) {
      setError(err?.message || t.errors.imageProcessFailed);
    } finally {
      setCompressing(false);
      e.target.value = '';
    }
  };

  const clearImage = () => {
    setImage(null);
    setImageSizeKb(null);
  };

  const handleAnalyze = async () => {
    if (!productName.trim() && !image) return;
    setLoading(true);
    setError(null);
    setShareStatus(null);
    try {
      const data = await analyzeProductHealth(productName, image || undefined, location);
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError(err?.message || t.errors.healthFailed);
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
            {t.health.title}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base">
            {t.health.subtitle}
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleAnalyze();
          }}
          className="space-y-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                {t.health.productName}
              </label>
              <input
                type="text"
                placeholder={t.health.productPlaceholder}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-600 outline-none"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                {t.health.locationLabel}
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
                  className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-1.5 btn-metallic text-xs font-semibold rounded-lg disabled:opacity-50 whitespace-nowrap"
                >
                  {isDetecting ? t.common.detecting : t.common.detect}
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
              id="food-image"
            />
            <div className="relative">
              <label
                htmlFor="food-image"
                className="flex flex-col items-center justify-center w-full h-36 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-2xl cursor-pointer hover:border-emerald-500 hover:bg-emerald-50/50 dark:hover:bg-emerald-950/25 transition-all overflow-hidden"
              >
                {compressing ? (
                  <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    {t.health.optimizingImage}
                  </span>
                ) : image ? (
                  <img
                    src={image}
                    alt="Uploaded product preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-slate-500 dark:text-slate-400">
                    <Camera size={28} />
                    <span className="text-sm font-medium text-center px-4">
                      {t.health.uploadPrompt}
                    </span>
                  </div>
                )}
              </label>
              {image && !compressing && (
                <button
                  type="button"
                  onClick={clearImage}
                  aria-label="Remove uploaded photo"
                  className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-900 text-white transition-colors"
                >
                  <X size={16} />
                </button>
              )}
            </div>
            {image && imageSizeKb !== null && (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t.health.photoReady} ({imageSizeKb} KB).
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading || compressing || (!productName.trim() && !image)}
            className="w-full btn-primary-gradient font-semibold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 disabled:opacity-50 whitespace-nowrap"
          >
            {loading ? (
              t.health.checking
            ) : (
              <>
                <span>{t.health.checkCta}</span>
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
              <div className="flex items-center justify-between p-6 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                    {result.productName}
                  </h3>
                  <div
                    className={`inline-flex items-center gap-1.5 text-sm font-semibold mt-1.5 ${
                      result.healthStatus === 'Healthy'
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : result.healthStatus === 'Moderately Healthy'
                          ? 'text-amber-700 dark:text-amber-400'
                          : 'text-red-700 dark:text-red-400'
                    }`}
                  >
                    {result.healthStatus === 'Healthy' ? (
                      <CheckCircle2 size={16} />
                    ) : (
                      <AlertCircle size={16} />
                    )}
                    <span>{t.health.statusLabels[result.healthStatus] ?? result.healthStatus}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-emerald-700 dark:text-emerald-400 font-mono tabular-nums">
                    {result.healthScore}/100
                  </div>
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {t.health.healthScore}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
                  <h4 className="font-bold text-slate-900 dark:text-slate-100 mb-3 text-sm">
                    {t.health.ingredientsToWatch}
                  </h4>
                  {result.harmfulIngredients?.length ? (
                    <ul className="space-y-2">
                      {result.harmfulIngredients.map((item, idx) => (
                        <li
                          key={idx}
                          className="text-sm text-slate-700 dark:text-slate-300 flex items-start gap-2"
                        >
                          <AlertCircle
                            size={15}
                            className="text-amber-600 dark:text-amber-400 shrink-0 mt-0.5"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {t.health.noHarmful}
                    </p>
                  )}
                </div>

                <div className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
                  <h4 className="font-bold text-slate-900 dark:text-slate-100 mb-3 text-sm">
                    {t.health.localAlternatives}
                  </h4>
                  <ul className="space-y-2">
                    {result.alternatives?.map((item, idx) => (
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
              </div>

              <div className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
                <h4 className="font-bold text-slate-900 dark:text-slate-100 mb-2 text-sm">
                  {t.health.healthEffects}
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {result.healthEffects}
                </p>
              </div>

              <GroundedSourcesList
                title={t.health.liveContextTitle}
                summary={result.liveSearchSummary}
                sources={result.liveSources}
              />

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleShare}
                  className="btn-metallic inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap"
                >
                  <Share2 size={16} />
                  <span>{t.health.shareBtn}</span>
                </button>
                {shareStatus && (
                  <span className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
                    {shareStatus}
                  </span>
                )}
              </div>
            </div>
          )}
        </form>
      </div>
    </motion.div>
  );
}
