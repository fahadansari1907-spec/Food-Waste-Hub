import { useState } from 'react';
import { deleteUser } from 'firebase/auth';
import {
  AlertCircle,
  BookOpen,
  ChevronRight,
  Globe,
  LogOut,
  MapPin,
  Moon,
  Sliders,
  Sun,
  Trash2,
  User,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';
import { usePreferences } from '../contexts/PreferencesContext';
import { auth } from '../lib/firebase';
import { deleteAccountApi } from '../services/geminiService';
import type { LanguageCode, Section } from '../types/hub';
import { LANGUAGE_OPTIONS } from '../utils/i18n';
import { detectCurrentLocationName } from '../utils/location';
import { formatWeight } from '../utils/quantity';

export function SettingsView({
  onNavigate,
}: {
  onNavigate: (section: Section) => void;
}) {
  const { user, stats, signOutUser } = useAuth();
  const {
    theme,
    toggleTheme,
    language,
    setLanguage,
    autoSaveImpact,
    setAutoSaveImpact,
    defaultLocation,
    setDefaultLocation,
    t,
  } = usePreferences();

  const [detectingLoc, setDetectingLoc] = useState(false);
  const [locError, setLocError] = useState<string | null>(null);
  const [deleteStepOpen, setDeleteStepOpen] = useState(false);
  const [confirmText, setConfirmText] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const handleDetectDefaultLocation = async () => {
    setDetectingLoc(true);
    setLocError(null);
    try {
      const detected = await detectCurrentLocationName(language);
      setDefaultLocation(detected.location);
    } catch (err: any) {
      setLocError(err?.message === 'GEO_UNSUPPORTED' ? t.errors.geoUnsupported : t.errors.geoFailed);
    } finally {
      setDetectingLoc(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (confirmText.trim().toUpperCase() !== 'DELETE') return;
    setDeleting(true);
    setDeleteError(null);
    try {
      await deleteAccountApi();
      if (auth.currentUser) {
        await deleteUser(auth.currentUser).catch(() => {});
      }
      await signOutUser();
    } catch (err: any) {
      setDeleteError(err?.message || t.errors.accountDeleteFailed);
      setDeleting(false);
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
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="pb-4 border-b border-slate-200 dark:border-slate-800">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            {t.settings.title}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{t.settings.subtitle}</p>
        </div>

        {/* Appearance / Dark Mode */}
        <section className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-amber-400 flex items-center justify-center shrink-0">
              {theme === 'dark' ? <Moon size={19} /> : <Sun size={19} />}
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {t.settings.darkModeLabel}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                {t.settings.darkModeDesc}
              </p>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={theme === 'dark'}
            onClick={toggleTheme}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 ${
              theme === 'dark' ? 'btn-primary-gradient' : 'btn-metallic'
            }`}
          >
            {theme === 'dark' ? t.settings.darkOn : t.settings.lightOn}
          </button>
        </section>

        {/* Language Selection */}
        <section className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <Globe size={19} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {t.settings.languageTitle}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {t.settings.languageDesc}
              </p>
            </div>
          </div>

          <select
            aria-label={t.settings.languageTitle}
            value={language}
            onChange={(e) => setLanguage(e.target.value as LanguageCode)}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-medium text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-600 outline-none shrink-0"
          >
            {LANGUAGE_OPTIONS.map((opt) => (
              <option key={opt.code} value={opt.code}>
                {opt.nativeLabel} ({opt.label})
              </option>
            ))}
          </select>
        </section>

        {/* Default Location */}
        <section className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <MapPin size={19} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {t.settings.defaultLocationTitle}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                  {t.settings.defaultLocationDesc}
                </p>
              </div>
            </div>

            <div className="relative sm:w-64 shrink-0">
              <input
                type="text"
                aria-label={t.settings.defaultLocationTitle}
                placeholder={t.settings.defaultLocationPlaceholder}
                value={defaultLocation}
                onChange={(e) => setDefaultLocation(e.target.value)}
                className="w-full pl-3.5 pr-20 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-600 outline-none"
              />
              <button
                type="button"
                onClick={handleDetectDefaultLocation}
                disabled={detectingLoc}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 px-2.5 py-1.5 btn-metallic text-xs font-semibold rounded-lg disabled:opacity-50 whitespace-nowrap"
              >
                {detectingLoc ? t.common.detecting : t.common.detect}
              </button>
            </div>
          </div>
          {locError && (
            <p className="text-xs text-red-600 dark:text-red-400 flex items-center gap-1.5">
              <AlertCircle size={13} />
              <span>{locError}</span>
            </p>
          )}
        </section>

        {/* Analyzer Workflow Preference */}
        <section className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center shrink-0">
              <Sliders size={19} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {t.settings.autoSaveLabel}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                {t.settings.autoSaveDesc}
              </p>
            </div>
          </div>

          <input
            type="checkbox"
            aria-label={t.settings.autoSaveLabel}
            checked={autoSaveImpact}
            onChange={(e) => setAutoSaveImpact(e.target.checked)}
            className="w-5 h-5 rounded border-slate-300 dark:border-slate-600 text-emerald-600 focus:ring-emerald-600 shrink-0"
          />
        </section>

        {/* History of Donations & Impact */}
        <section className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <BookOpen size={19} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {t.settings.historyTitle}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {t.settings.historyDesc}
              </p>
              <p className="text-xs font-mono tabular-nums text-emerald-700 dark:text-emerald-400 mt-1.5 font-medium">
                {stats.donationsMade} {t.settings.donationsUnit} · {formatWeight(stats.foodSaved)}{' '}
                {t.settings.savedUnit}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('ledger')}
            className="btn-metallic px-4 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <span>{t.settings.openHistoryCta}</span>
            <ChevronRight size={14} />
          </button>
        </section>

        {/* Account & Log Out */}
        <section className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center shrink-0">
              <User size={19} />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {t.settings.accountTitle}
              </h3>
              <p className="text-xs text-slate-700 dark:text-slate-300 font-medium truncate mt-0.5">
                {user?.displayName || 'Food Waste Hub Member'}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{user?.email}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={signOutUser}
            className="btn-metallic px-4 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <LogOut size={15} />
            <span>{t.settings.signOutCta}</span>
          </button>
        </section>

        {/* Danger Zone: Delete Account */}
        <section className="p-5 rounded-2xl border border-red-200 dark:border-red-900/70 bg-red-50/50 dark:bg-red-950/20 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300 flex items-center justify-center shrink-0">
                <Trash2 size={19} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-red-900 dark:text-red-200">
                  {t.settings.dangerTitle}
                </h3>
                <p className="text-xs text-red-700 dark:text-red-300/90 mt-0.5 leading-relaxed">
                  {t.settings.deleteAccountDesc}
                </p>
              </div>
            </div>

            {!deleteStepOpen && (
              <button
                type="button"
                onClick={() => {
                  setDeleteStepOpen(true);
                  setDeleteError(null);
                  setConfirmText('');
                }}
                className="btn-danger-gradient px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0"
              >
                {t.settings.deleteAccountCta}
              </button>
            )}
          </div>

          {deleteStepOpen && (
            <div className="pt-4 border-t border-red-200 dark:border-red-900/60 space-y-3">
              <p className="text-xs font-medium text-red-900 dark:text-red-200">
                {t.settings.typeDeletePrompt}
              </p>

              {deleteError && (
                <div className="p-3 rounded-xl bg-red-100 dark:bg-red-950 border border-red-300 dark:border-red-800 text-xs text-red-800 dark:text-red-200 flex items-center gap-2">
                  <AlertCircle size={15} className="shrink-0" />
                  <span>{deleteError}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2.5">
                <input
                  type="text"
                  placeholder={t.settings.typeDeletePlaceholder}
                  value={confirmText}
                  onChange={(e) => setConfirmText(e.target.value)}
                  className="flex-1 min-w-[160px] px-3.5 py-2 rounded-xl border border-red-300 dark:border-red-800 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-red-600"
                />
                <button
                  type="button"
                  onClick={handleDeleteAccount}
                  disabled={deleting || confirmText.trim().toUpperCase() !== 'DELETE'}
                  className="btn-danger-gradient px-4 py-2 rounded-xl text-xs font-semibold disabled:opacity-50 whitespace-nowrap"
                >
                  {deleting ? t.settings.deletingAccount : t.settings.permanentlyDelete}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDeleteStepOpen(false);
                    setConfirmText('');
                    setDeleteError(null);
                  }}
                  className="btn-metallic px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap"
                >
                  {t.common.cancel}
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </motion.div>
  );
}
