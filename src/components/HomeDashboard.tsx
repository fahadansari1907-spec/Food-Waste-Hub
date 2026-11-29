import { useEffect, useState } from 'react';
import {
  AlertCircle,
  Award,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  Clock,
  HandHelping,
  HeartPulse,
  Lock,
  PawPrint,
  ShieldCheck,
  Sprout,
  Trophy,
} from 'lucide-react';
import { motion } from 'motion/react';
import { usePreferences } from '../contexts/PreferencesContext';
import { fetchUserLedger } from '../services/geminiService';
import type { DashboardStats, Section, UserLedger } from '../types/hub';
import type { AppStrings } from '../utils/i18n';
import { formatRelativeTime } from '../utils/quantity';

interface AchievementItem {
  id: string;
  title: string;
  description: string;
  current: number;
  target: number;
  unitLabel: string;
  unlocked: boolean;
  celebrationText: string;
  icon: typeof Award;
}

function getPersonalTier(
  stats: DashboardStats,
  totalEntries: number,
  tiers: AppStrings['home']['tiers']
) {
  const score = stats.donationsMade * 3 + totalEntries + Math.floor(stats.foodSaved);
  if (score >= 45) {
    return { name: tiers.guardian, nextLabel: tiers.maxReached, progressPct: 100 };
  }
  if (score >= 25) {
    return {
      name: tiers.steward,
      nextLabel: `${45 - score} ${tiers.ptsTo} ${tiers.guardian}`,
      progressPct: Math.min(100, Math.round(((score - 25) / 20) * 100)),
    };
  }
  if (score >= 10) {
    return {
      name: tiers.protector,
      nextLabel: `${25 - score} ${tiers.ptsTo} ${tiers.steward}`,
      progressPct: Math.min(100, Math.round(((score - 10) / 15) * 100)),
    };
  }
  if (score >= 1) {
    return {
      name: tiers.sprout,
      nextLabel: `${10 - score} ${tiers.ptsTo} ${tiers.protector}`,
      progressPct: Math.min(100, Math.round((score / 10) * 100)),
    };
  }
  return {
    name: tiers.starter,
    nextLabel: tiers.starterNext,
    progressPct: 0,
  };
}

export function HomeDashboard({
  userLabel,
  stats,
  onNavigate,
}: {
  userLabel: string;
  stats: DashboardStats;
  onNavigate: (section: Section) => void;
}) {
  const { t, language } = usePreferences();
  const [ledger, setLedger] = useState<UserLedger>({ impactLogs: [], donations: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchUserLedger({ limit: 10, impactOffset: 0, donationOffset: 0 });
        if (active) setLedger(data);
      } catch (err: any) {
        if (active) setError(err?.message || t.errors.ledgerLoadFailed);
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [stats.donationsMade, stats.foodSaved, stats.unitCount]);

  const animalDonationsCount =
    typeof stats.animalDonationsCount === 'number'
      ? stats.animalDonationsCount
      : ledger.donations.filter((d) => d.category === 'animal').length;
  const totalSavedEntries =
    typeof stats.totalSavedEntries === 'number'
      ? stats.totalSavedEntries
      : ledger.impactLogs.length + ledger.donations.length;
  const tier = getPersonalTier(stats, totalSavedEntries, t.home.tiers);

  const achievements: AchievementItem[] = [
    {
      id: 'first-rescue',
      title: t.home.achievements.firstRescue.title,
      description: t.home.achievements.firstRescue.desc,
      current: Math.min(1, totalSavedEntries),
      target: 1,
      unitLabel: t.home.achievements.firstRescue.unit,
      unlocked: totalSavedEntries >= 1,
      celebrationText: t.home.achievements.firstRescue.celebration,
      icon: Sprout,
    },
    {
      id: 'five-donations',
      title: t.home.achievements.fiveDonations.title,
      description: t.home.achievements.fiveDonations.desc,
      current: Math.min(5, stats.donationsMade),
      target: 5,
      unitLabel: t.home.achievements.fiveDonations.unit,
      unlocked: stats.donationsMade >= 5,
      celebrationText: t.home.achievements.fiveDonations.celebration,
      icon: HandHelping,
    },
    {
      id: 'ten-donations',
      title: t.home.achievements.tenDonations.title,
      description: t.home.achievements.tenDonations.desc,
      current: Math.min(10, stats.donationsMade),
      target: 10,
      unitLabel: t.home.achievements.tenDonations.unit,
      unlocked: stats.donationsMade >= 10,
      celebrationText: t.home.achievements.tenDonations.celebration,
      icon: Trophy,
    },
    {
      id: 'ten-kg',
      title: t.home.achievements.tenKg.title,
      description: t.home.achievements.tenKg.desc,
      current: Math.min(10, Math.round(stats.foodSaved * 10) / 10),
      target: 10,
      unitLabel: t.home.achievements.tenKg.unit,
      unlocked: stats.foodSaved >= 10,
      celebrationText: t.home.achievements.tenKg.celebration,
      icon: Award,
    },
    {
      id: 'nourisher',
      title: t.home.achievements.nourisher.title,
      description: t.home.achievements.nourisher.desc,
      current: Math.min(25, stats.peopleFed),
      target: 25,
      unitLabel: t.home.achievements.nourisher.unit,
      unlocked: stats.peopleFed >= 25,
      celebrationText: t.home.achievements.nourisher.celebration,
      icon: ShieldCheck,
    },
    {
      id: 'animal-ally',
      title: t.home.achievements.animalAlly.title,
      description: t.home.achievements.animalAlly.desc,
      current: Math.min(1, animalDonationsCount),
      target: 1,
      unitLabel: t.home.achievements.animalAlly.unit,
      unlocked: animalDonationsCount >= 1,
      celebrationText: t.home.achievements.animalAlly.celebration,
      icon: PawPrint,
    },
  ];

  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  const recentEntries = [
    ...ledger.donations.map((d) => ({
      key: `d-${d.id}`,
      kind: 'donation' as const,
      title: d.foodType,
      detail: `${d.quantityText} · ${d.category === 'animal' ? t.ledger.animalLabel : t.ledger.humanLabel}`,
      createdAt: d.createdAt,
    })),
    ...ledger.impactLogs.map((l) => ({
      key: `i-${l.id}`,
      kind: 'impact' as const,
      title: l.foodType,
      detail: `${l.quantityText} · ${l.peopleFed} ${t.home.peopleReachLabel}`,
      createdAt: l.createdAt,
    })),
  ]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  return (
    <motion.div
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -16 }}
      transition={{ duration: 0.18 }}
      className="p-6 sm:p-8 space-y-8"
    >
      {/* Hero Summary & Quick Actions */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <Lock size={13} className="text-amber-600 dark:text-amber-400 shrink-0" />
            <span>{t.home.privateNotice}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 text-balance">
            {t.home.welcomePrefix} {userLabel}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {t.home.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('donation')}
            className="btn-primary-gradient px-4 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <HandHelping size={16} />
            <span>{t.home.donateFoodCta}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('impact')}
            className="btn-metallic px-4 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <BarChart3 size={16} />
            <span>{t.home.analyzeImpactCta}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('health')}
            className="btn-metallic px-4 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <HeartPulse size={16} />
            <span>{t.home.checkHealthCta}</span>
          </button>
        </div>
      </div>

      {/* Private Tier & Encouragement Summary */}
      <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl btn-gold-metallic flex items-center justify-center shrink-0">
              <Trophy size={20} />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {t.home.personalStatus} · {unlockedCount}/{achievements.length}{' '}
                {t.home.unlockedSuffix}
              </p>
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">{tier.name}</h2>
            </div>
          </div>
          <span className="text-xs font-semibold font-mono tabular-nums text-amber-700 dark:text-amber-400">
            {tier.nextLabel}
          </span>
        </div>

        <div className="w-full h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-600 via-teal-500 to-amber-500 transition-all duration-300"
            style={{ width: `${Math.max(4, tier.progressPct)}%` }}
          />
        </div>
      </div>

      {/* Personal Achievements Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            {t.home.milestonesHeading}
          </h3>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400 font-mono tabular-nums">
            {unlockedCount}/{achievements.length}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((item) => {
            const Icon = item.icon;
            const pct = Math.min(100, Math.round((item.current / item.target) * 100));
            return (
              <div
                key={item.id}
                className={`p-5 rounded-2xl border transition-colors flex flex-col justify-between gap-4 ${
                  item.unlocked
                    ? 'bg-emerald-50/70 dark:bg-emerald-950/35 border-emerald-200 dark:border-emerald-800/70'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                        item.unlocked
                          ? 'btn-gold-metallic'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      <Icon size={18} />
                    </div>
                    <span
                      className={`text-xs font-semibold font-mono tabular-nums ${
                        item.unlocked
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {item.unlocked ? (
                        <span className="inline-flex items-center gap-1">
                          <CheckCircle2 size={14} />
                          {t.home.unlockedBadge}
                        </span>
                      ) : (
                        `${item.current}/${item.target} ${item.unitLabel}`
                      )}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                      {item.unlocked ? item.celebrationText : item.description}
                    </p>
                  </div>
                </div>

                <div className="w-full h-1.5 rounded-full bg-slate-200/80 dark:bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      item.unlocked
                        ? 'bg-gradient-to-r from-emerald-600 to-amber-500'
                        : 'bg-slate-400 dark:bg-slate-600'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recent Personal History */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            {t.home.recentHistoryHeading}
          </h3>
          <button
            type="button"
            onClick={() => onNavigate('ledger')}
            className="btn-metallic px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <span>{t.home.viewFullHistory}</span>
            <ChevronRight size={14} />
          </button>
        </div>

        {error && (
          <div className="p-4 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-300 text-sm flex items-center gap-2">
            <AlertCircle size={18} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 animate-pulse space-y-2"
              >
                <div className="h-3.5 bg-slate-100 dark:bg-slate-800 rounded w-1/3" />
                <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : recentEntries.length === 0 ? (
          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 text-center space-y-3">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
              {t.home.emptyHistory}
            </p>
            <div className="flex justify-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('donation')}
                className="btn-primary-gradient px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap"
              >
                {t.home.logFirstDonation}
              </button>
            </div>
          </div>
        ) : (
          <div className="divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900 overflow-hidden">
            {recentEntries.map((entry) => (
              <div
                key={entry.key}
                className="p-4 flex items-center justify-between gap-4 hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                      entry.kind === 'donation'
                        ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400'
                        : 'bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400'
                    }`}
                  >
                    {entry.kind === 'donation' ? <HandHelping size={17} /> : <BarChart3 size={17} />}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                      {entry.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {entry.detail}
                    </p>
                  </div>
                </div>

                <span className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums inline-flex items-center gap-1 shrink-0">
                  <Clock size={12} />
                  {formatRelativeTime(entry.createdAt, language)}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </motion.div>
  );
}
