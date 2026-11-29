import { useEffect, useState } from 'react';
import {
  AlertCircle,
  BarChart3,
  CheckCircle2,
  Clock,
  HandHelping,
  Link2,
  MapPin,
  PawPrint,
  RefreshCw,
  Search,
  Trash2,
  Truck,
} from 'lucide-react';
import { motion } from 'motion/react';
import { usePreferences } from '../contexts/PreferencesContext';
import {
  deleteDonationApi,
  deleteImpactLogApi,
  fetchUserLedger,
  updateDonationPickupApi,
} from '../services/geminiService';
import type { DashboardStats, UserLedger } from '../types/hub';
import { formatRelativeTime, formatWeight, parseQuantity } from '../utils/quantity';

type LedgerFilter = 'all' | 'impact' | 'donations';

export function HistoryLedger({
  onStatsUpdated,
}: {
  onStatsUpdated: (stats: DashboardStats) => void;
}) {
  const { t, language } = usePreferences();
  const [ledger, setLedger] = useState<UserLedger>({
    impactLogs: [],
    donations: [],
    hasMoreImpact: false,
    hasMoreDonations: false,
  });
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<LedgerFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [confirmTarget, setConfirmTarget] = useState<{
    kind: 'impact' | 'donation';
    id: number;
  } | null>(null);
  const [deletingKey, setDeletingKey] = useState<string | null>(null);
  const [updatingPickupId, setUpdatingPickupId] = useState<number | null>(null);

  const loadLedger = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchUserLedger({ limit: 20, impactOffset: 0, donationOffset: 0 });
      setLedger(data);
    } catch (err: any) {
      setError(err?.message || t.errors.ledgerLoadFailed);
    } finally {
      setLoading(false);
    }
  };

  const handleLoadMore = async (kind: 'impact' | 'donations') => {
    setLoadingMore(true);
    setError(null);
    try {
      const data = await fetchUserLedger({
        limit: 20,
        impactOffset: kind === 'impact' ? ledger.impactLogs.length : 0,
        donationOffset: kind === 'donations' ? ledger.donations.length : 0,
      });
      setLedger((prev) => {
        if (kind === 'impact') {
          const seen = new Set(prev.impactLogs.map((i) => i.id));
          return {
            ...prev,
            impactLogs: [
              ...prev.impactLogs,
              ...data.impactLogs.filter((item) => !seen.has(item.id)),
            ],
            hasMoreImpact: data.hasMoreImpact,
          };
        }
        const seen = new Set(prev.donations.map((d) => d.id));
        return {
          ...prev,
          donations: [
            ...prev.donations,
            ...data.donations.filter((item) => !seen.has(item.id)),
          ],
          hasMoreDonations: data.hasMoreDonations,
        };
      });
    } catch (err: any) {
      setError(err?.message || t.errors.ledgerLoadFailed);
    } finally {
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    loadLedger();
  }, []);

  const handleDeleteImpact = async (id: number) => {
    const key = `impact-${id}`;
    setDeletingKey(key);
    setError(null);
    try {
      const res = await deleteImpactLogApi(id);
      setLedger((prev) => ({
        ...prev,
        impactLogs: prev.impactLogs.filter((item) => item.id !== id),
      }));
      if (res.stats) onStatsUpdated(res.stats);
      setConfirmTarget(null);
    } catch (err: any) {
      setError(err?.message || t.errors.deleteFailed);
    } finally {
      setDeletingKey(null);
    }
  };

  const handleDeleteDonation = async (id: number) => {
    const key = `donation-${id}`;
    setDeletingKey(key);
    setError(null);
    try {
      const res = await deleteDonationApi(id);
      setLedger((prev) => ({
        ...prev,
        donations: prev.donations.filter((item) => item.id !== id),
      }));
      if (res.stats) onStatsUpdated(res.stats);
      setConfirmTarget(null);
    } catch (err: any) {
      setError(err?.message || t.errors.deleteFailed);
    } finally {
      setDeletingKey(null);
    }
  };

  const handleUpdatePickupStatus = async (
    id: number,
    pickupStatus: 'scheduled' | 'completed'
  ) => {
    setUpdatingPickupId(id);
    setError(null);
    try {
      const res = await updateDonationPickupApi(id, { pickupStatus });
      setLedger((prev) => ({
        ...prev,
        donations: prev.donations.map((d) => (d.id === id ? res.donation : d)),
      }));
      if (res.stats) onStatsUpdated(res.stats);
    } catch (err: any) {
      setError(err?.message || t.errors.pickupUpdateFailed);
    } finally {
      setUpdatingPickupId(null);
    }
  };

  const showImpact = filter === 'all' || filter === 'impact';
  const showDonations = filter === 'all' || filter === 'donations';
  const totalCount = ledger.impactLogs.length + ledger.donations.length;
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredImpactLogs = normalizedQuery
    ? ledger.impactLogs.filter((log) =>
        `${log.foodType} ${log.quantityText} ${log.environmentalImpact}`
          .toLowerCase()
          .includes(normalizedQuery)
      )
    : ledger.impactLogs;
  const filteredDonations = normalizedQuery
    ? ledger.donations.filter((don) =>
        `${don.foodType} ${don.quantityText} ${don.location || ''} ${don.assignedShelter || ''}`
          .toLowerCase()
          .includes(normalizedQuery)
      )
    : ledger.donations;
  const hasVisibleImpact = showImpact && filteredImpactLogs.length > 0;
  const hasVisibleDonations = showDonations && filteredDonations.length > 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -16 }}
      transition={{ duration: 0.18 }}
      className="p-6 sm:p-8"
    >
      <div className="max-w-3xl mx-auto">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-1.5">
              {t.ledger.title}
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base">
              {t.ledger.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={loadLedger}
            disabled={loading}
            className="btn-metallic inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold disabled:opacity-50"
          >
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            <span>{t.common.refresh}</span>
          </button>
        </div>

        {/* Segmented Filter & Search */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div
            className="grid grid-cols-3 gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl w-full sm:max-w-md"
            role="tablist"
            aria-label="Filter ledger records"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              onClick={() => setFilter('all')}
              className={`py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap ${
                filter === 'all'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {t.ledger.all} ({totalCount})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'impact'}
              onClick={() => setFilter('impact')}
              className={`py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap ${
                filter === 'impact'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {t.ledger.impact} ({ledger.impactLogs.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'donations'}
              onClick={() => setFilter('donations')}
              className={`py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap ${
                filter === 'donations'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {t.ledger.donations} ({ledger.donations.length})
            </button>
          </div>

          {totalCount > 0 && (
            <div className="relative flex-1 sm:max-w-xs">
              <Search
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.ledger.searchPlaceholder}
                className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>
          )}
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-300 text-sm flex items-center gap-2">
            <AlertCircle size={18} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 animate-pulse space-y-3"
              >
                <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded w-1/3" />
                <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded w-2/3" />
              </div>
            ))}
          </div>
        ) : totalCount === 0 ? (
          <div className="p-8 bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 rounded-2xl text-center space-y-2">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              {t.ledger.emptyTitle}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              {t.ledger.emptyDesc}
            </p>
          </div>
        ) : !hasVisibleImpact && !hasVisibleDonations ? (
          <div className="p-8 bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 rounded-2xl text-center">
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
              {normalizedQuery
                ? t.ledger.noSearchMatches
                : filter === 'impact'
                  ? t.ledger.noImpactFilter
                  : t.ledger.noDonationFilter}
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {hasVisibleImpact && (
              <section className="space-y-3">
                <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                  <BarChart3 size={16} className="text-emerald-600 dark:text-emerald-400" />
                  <span>{t.ledger.savedImpactHeading}</span>
                </h3>
                <div className="space-y-3">
                  {filteredImpactLogs.map((log) => {
                    const parsed = parseQuantity(log.quantityText);
                    const isConfirming =
                      confirmTarget?.kind === 'impact' && confirmTarget.id === log.id;
                    const isDeleting = deletingKey === `impact-${log.id}`;
                    return (
                      <div
                        key={log.id}
                        className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-bold text-slate-900 dark:text-slate-100">
                              {log.foodType}
                            </span>
                            <span className="text-xs font-mono tabular-nums text-emerald-700 dark:text-emerald-400 font-semibold">
                              {log.quantityText}
                              {parsed.isWeightUnit && log.weightKg > 0
                                ? ` (${formatWeight(log.weightKg)})`
                                : ` (${t.ledger.unitCountLabel})`}
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                            <span className="inline-flex items-center gap-1">
                              <Clock size={12} />
                              {formatRelativeTime(log.createdAt, language)}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">
                              {log.peopleFed} {t.ledger.peoplePotential}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>
                              {log.waterSaved} {t.ledger.waterLabel}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {isConfirming ? (
                            <>
                              <button
                                type="button"
                                onClick={() => handleDeleteImpact(log.id)}
                                disabled={isDeleting}
                                className="btn-danger-gradient px-3 py-1.5 rounded-lg text-xs font-semibold disabled:opacity-50"
                              >
                                {isDeleting ? t.common.deleting : t.common.confirm}
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmTarget(null)}
                                className="btn-metallic px-2.5 py-1.5 rounded-lg text-xs font-medium"
                              >
                                {t.common.cancel}
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmTarget({ kind: 'impact', id: log.id })}
                              className="btn-metallic inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium hover:text-red-700 dark:hover:text-red-400"
                            >
                              <Trash2 size={14} />
                              <span>{t.common.deleteLabel}</span>
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
                {ledger.hasMoreImpact && (
                  <div className="pt-1 flex justify-center">
                    <button
                      type="button"
                      onClick={() => handleLoadMore('impact')}
                      disabled={loadingMore}
                      className="btn-metallic px-4 py-2 rounded-xl text-xs font-semibold disabled:opacity-50"
                    >
                      {loadingMore ? t.common.loadingMore : t.common.loadMore}
                    </button>
                  </div>
                )}
              </section>
            )}

            {hasVisibleDonations && (
              <section className="space-y-3">
                <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                  <HandHelping size={16} className="text-blue-600 dark:text-blue-400" />
                  <span>{t.ledger.loggedDonationsHeading}</span>
                </h3>
                <div className="space-y-3">
                  {filteredDonations.map((don) => {
                    const parsed = parseQuantity(don.quantityText);
                    const isConfirming =
                      confirmTarget?.kind === 'donation' && confirmTarget.id === don.id;
                    const isDeleting = deletingKey === `donation-${don.id}`;
                    return (
                      <div
                        key={don.id}
                        className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            {don.category === 'animal' ? (
                              <PawPrint
                                size={15}
                                className="text-emerald-600 dark:text-emerald-400 shrink-0"
                              />
                            ) : (
                              <HandHelping
                                size={15}
                                className="text-blue-600 dark:text-blue-400 shrink-0"
                              />
                            )}
                            <span className="font-bold text-slate-900 dark:text-slate-100">
                              {don.foodType}
                            </span>
                            <span className="text-xs font-mono tabular-nums text-emerald-700 dark:text-emerald-400 font-semibold">
                              {don.quantityText}
                              {parsed.isWeightUnit && don.weightKg > 0
                                ? ` (${formatWeight(don.weightKg)})`
                                : ` (${t.ledger.unitCountLabel})`}
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                            <span className="inline-flex items-center gap-1">
                              <Clock size={12} />
                              {formatRelativeTime(don.createdAt, language)}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>
                              {don.category === 'animal'
                                ? t.ledger.animalLabel
                                : t.ledger.humanLabel}
                            </span>
                            {don.location && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="inline-flex items-center gap-1">
                                  <MapPin size={12} />
                                  {don.location}
                                </span>
                              </>
                            )}
                            {don.pickupRequested && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span
                                  className={`inline-flex items-center gap-1 font-semibold ${
                                    don.pickupStatus === 'completed'
                                      ? 'text-emerald-700 dark:text-emerald-400'
                                      : don.pickupStatus === 'scheduled'
                                        ? 'text-blue-700 dark:text-blue-400'
                                        : 'text-amber-700 dark:text-amber-400'
                                  }`}
                                >
                                  {don.pickupStatus === 'completed' ? (
                                    <CheckCircle2 size={12} />
                                  ) : (
                                    <Truck size={12} />
                                  )}
                                  {t.ledger.pickupStatusLabels[don.pickupStatus] ??
                                    t.ledger.pickupRequested}
                                </span>
                              </>
                            )}
                            {don.pickupWindow && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span>
                                  {t.ledger.pickupWindowLabel}: {don.pickupWindow}
                                </span>
                              </>
                            )}
                            {don.assignedShelter && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span>
                                  {t.ledger.shelterLabel}: {don.assignedShelter}
                                </span>
                              </>
                            )}
                            {don.linkedImpactLogId && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300">
                                  <Link2 size={12} />
                                  {t.ledger.linkedToImpact}
                                </span>
                              </>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          {don.pickupRequested && don.pickupStatus === 'pending' && (
                            <button
                              type="button"
                              onClick={() => handleUpdatePickupStatus(don.id, 'scheduled')}
                              disabled={updatingPickupId === don.id}
                              className="btn-metallic px-3 py-1.5 rounded-lg text-xs font-semibold disabled:opacity-50"
                            >
                              {updatingPickupId === don.id
                                ? t.ledger.updatingStatus
                                : t.ledger.schedulePickupCta}
                            </button>
                          )}
                          {don.pickupRequested &&
                            (don.pickupStatus === 'pending' || don.pickupStatus === 'scheduled') && (
                              <button
                                type="button"
                                onClick={() => handleUpdatePickupStatus(don.id, 'completed')}
                                disabled={updatingPickupId === don.id}
                                className="btn-primary-gradient px-3 py-1.5 rounded-lg text-xs font-semibold disabled:opacity-50"
                              >
                                {updatingPickupId === don.id
                                  ? t.ledger.updatingStatus
                                  : t.ledger.markCompletedCta}
                              </button>
                            )}
                          {isConfirming ? (
                            <>
                              <button
                                type="button"
                                onClick={() => handleDeleteDonation(don.id)}
                                disabled={isDeleting}
                                className="btn-danger-gradient px-3 py-1.5 rounded-lg text-xs font-semibold disabled:opacity-50"
                              >
                                {isDeleting ? t.common.deleting : t.common.confirm}
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmTarget(null)}
                                className="btn-metallic px-2.5 py-1.5 rounded-lg text-xs font-medium"
                              >
                                {t.common.cancel}
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmTarget({ kind: 'donation', id: don.id })}
                              className="btn-metallic inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium hover:text-red-700 dark:hover:text-red-400"
                            >
                              <Trash2 size={14} />
                              <span>{t.common.deleteLabel}</span>
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
                {ledger.hasMoreDonations && (
                  <div className="pt-1 flex justify-center">
                    <button
                      type="button"
                      onClick={() => handleLoadMore('donations')}
                      disabled={loadingMore}
                      className="btn-metallic px-4 py-2 rounded-xl text-xs font-semibold disabled:opacity-50"
                    >
                      {loadingMore ? t.common.loadingMore : t.common.loadMore}
                    </button>
                  </div>
                )}
              </section>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
