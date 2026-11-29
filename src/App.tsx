/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import {
  Activity,
  BarChart3,
  BookOpen,
  Calculator,
  HandHelping,
  HeartPulse,
  Home,
  LogOut,
  PawPrint,
  Settings,
  Trash2,
  Users,
} from 'lucide-react';
import { AnimatePresence } from 'motion/react';
import { AnimalFeeding } from './components/AnimalFeeding';
import { BrandLogo } from './components/BrandLogo';
import { CommunityPulse } from './components/CommunityPulse';
import { DonationSystem } from './components/DonationSystem';
import { HealthAnalyzer } from './components/HealthAnalyzer';
import { HistoryLedger } from './components/HistoryLedger';
import { HomeDashboard } from './components/HomeDashboard';
import { ImpactAnalyzer } from './components/ImpactAnalyzer';
import { LoginPage } from './components/LoginPage';
import { PortionCalculator } from './components/PortionCalculator';
import { SettingsView } from './components/SettingsView';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { PreferencesProvider, usePreferences } from './contexts/PreferencesContext';
import { fetchCommunityStories, publishCommunityStory } from './services/geminiService';
import type { CommunityStory, FoodHandoffDraft, Section } from './types/hub';
import { formatWeight } from './utils/quantity';

export default function App() {
  return (
    <PreferencesProvider>
      <AuthProvider>
        <AppGate />
      </AuthProvider>
    </PreferencesProvider>
  );
}

function AppGate() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center gap-3 text-slate-600 dark:text-slate-300">
        <BrandLogo size="lg" />
        <p className="text-sm font-medium">Loading Food Waste Hub...</p>
      </div>
    );
  }

  if (!user) {
    return <LoginPage />;
  }

  return <AuthenticatedHub />;
}

function AuthenticatedHub() {
  const { user, stats, setStats, signOutUser } = useAuth();
  const { t } = usePreferences();
  const [activeSection, setActiveSection] = useState<Section>('home');
  const [stories, setStories] = useState<CommunityStory[]>([]);
  const [storiesLoading, setStoriesLoading] = useState(true);
  const [storiesRefreshing, setStoriesRefreshing] = useState(false);
  const [storiesHasMore, setStoriesHasMore] = useState(false);
  const [loadingMoreStories, setLoadingMoreStories] = useState(false);
  const [storiesError, setStoriesError] = useState<string | null>(null);
  const [handoffDraft, setHandoffDraft] = useState<FoodHandoffDraft | null>(null);

  const handleHandoffTo = useCallback(
    (target: 'donation' | 'animals', draft: FoodHandoffDraft) => {
      setHandoffDraft(draft);
      setActiveSection(target);
    },
    []
  );

  const loadStories = useCallback(
    async (silent = false) => {
      if (silent) {
        setStoriesRefreshing(true);
      } else {
        setStoriesLoading(true);
        setStoriesError(null);
      }
      try {
        const res = await fetchCommunityStories({ limit: 20, offset: 0 });
        setStories(res.stories);
        setStoriesHasMore(Boolean(res.hasMore));
        setStoriesError(null);
      } catch (err: any) {
        if (!silent) {
          setStoriesError(err?.message || t.errors.pulseLoadFailed);
        }
      } finally {
        if (silent) {
          setStoriesRefreshing(false);
        } else {
          setStoriesLoading(false);
        }
      }
    },
    [t.errors.pulseLoadFailed]
  );

  const loadMoreStories = useCallback(async () => {
    if (loadingMoreStories || !storiesHasMore) return;
    setLoadingMoreStories(true);
    try {
      const res = await fetchCommunityStories({ limit: 20, offset: stories.length });
      setStories((prev) => {
        const existingIds = new Set(prev.map((s) => s.id));
        const nextItems = res.stories.filter((s) => !existingIds.has(s.id));
        return [...prev, ...nextItems];
      });
      setStoriesHasMore(Boolean(res.hasMore));
    } catch (err: any) {
      setStoriesError(err?.message || t.errors.pulseLoadFailed);
    } finally {
      setLoadingMoreStories(false);
    }
  }, [loadingMoreStories, storiesHasMore, stories.length, t.errors.pulseLoadFailed]);

  useEffect(() => {
    loadStories(false);
  }, [loadStories]);

  useEffect(() => {
    if (activeSection !== 'pulse') return;
    loadStories(true);
    const intervalId = window.setInterval(() => {
      loadStories(true);
    }, 30000);
    return () => window.clearInterval(intervalId);
  }, [activeSection, loadStories]);

  const addStory = async (
    content: string,
    type: string,
    impact: string,
    location: string = 'Local Area'
  ) => {
    const created = await publishCommunityStory({ content, type, impact, location });
    setStories((prev) => [created, ...prev]);
    return created;
  };

  const navItems: Array<{ id: Section; icon: typeof Home; label: string }> = [
    { id: 'home', icon: Home, label: t.nav.home },
    { id: 'impact', icon: BarChart3, label: t.nav.impact },
    { id: 'health', icon: HeartPulse, label: t.nav.health },
    { id: 'portions', icon: Calculator, label: t.nav.portions },
    { id: 'donation', icon: HandHelping, label: t.nav.donation },
    { id: 'animals', icon: PawPrint, label: t.nav.animals },
    { id: 'pulse', icon: Activity, label: t.nav.pulse },
    { id: 'ledger', icon: BookOpen, label: t.nav.ledger },
  ];

  const userLabel = user?.displayName || user?.email?.split('@')[0] || 'Account';

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans pb-20 md:pb-12 transition-colors">
      {/* Three-Zone Top Bar */}
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-30 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Zone 1: Clickable Brand Logo -> Redirects to Home */}
          <button
            type="button"
            onClick={() => setActiveSection('home')}
            aria-label="Go to Home dashboard"
            className="flex items-center gap-2.5 shrink-0 text-left rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 group"
          >
            <BrandLogo size="md" />
            <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors whitespace-nowrap">
              {t.brandName}
            </span>
          </button>

          {/* Zone 2: Single-Line Navigation Links */}
          <nav
            className="hidden lg:flex items-center gap-5"
            aria-label="Primary navigation"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveSection(item.id)}
                className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                  activeSection === item.id
                    ? 'text-emerald-700 dark:text-emerald-400 border-emerald-600 dark:border-emerald-400'
                    : 'text-slate-600 dark:text-slate-300 border-transparent hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: Settings & Sign Out */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setActiveSection('settings')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 ${
                activeSection === 'settings' ? 'btn-primary-gradient' : 'btn-metallic'
              }`}
            >
              <Settings size={14} />
              <span>{t.nav.settings}</span>
            </button>
            <button
              type="button"
              onClick={signOutUser}
              aria-label={t.settings.signOutCta}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl btn-metallic text-xs font-semibold whitespace-nowrap shrink-0"
            >
              <LogOut size={14} />
              <span className="hidden xl:inline">{t.settings.signOutCta}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Dashboard Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-4">
            <div className="bg-orange-50 dark:bg-orange-950/50 p-3 rounded-xl text-orange-600 dark:text-orange-400 shrink-0">
              <Trash2 size={22} />
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                {t.kpi.foodSaved}
              </p>
              <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 font-mono tabular-nums mt-0.5">
                {formatWeight(stats.foodSaved)}
              </p>
              {stats.unitCount > 0 && (
                <p className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums mt-0.5">
                  + {stats.unitCount} {t.kpi.unitItemsSuffix}
                </p>
              )}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-4">
            <div className="bg-emerald-50 dark:bg-emerald-950/50 p-3 rounded-xl text-emerald-600 dark:text-emerald-400 shrink-0">
              <Users size={22} />
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                {t.kpi.peopleFed}
              </p>
              <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 font-mono tabular-nums mt-0.5">
                {stats.peopleFed}
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-4">
            <div className="bg-blue-50 dark:bg-blue-950/50 p-3 rounded-xl text-blue-600 dark:text-blue-400 shrink-0">
              <HandHelping size={22} />
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                {t.kpi.donationsLogged}
              </p>
              <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 font-mono tabular-nums mt-0.5">
                {stats.donationsMade}
              </p>
            </div>
          </div>
        </div>

        {/* Main Workspace Container */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden min-h-[500px]">
          <AnimatePresence mode="wait">
            {activeSection === 'home' && (
              <HomeDashboard
                key="home"
                userLabel={userLabel}
                stats={stats}
                onNavigate={setActiveSection}
              />
            )}
            {activeSection === 'impact' && (
              <ImpactAnalyzer
                key="impact"
                onStatsUpdated={(next) => setStats(next)}
                onHandoffTo={handleHandoffTo}
              />
            )}
            {activeSection === 'health' && <HealthAnalyzer key="health" onAddStory={addStory} />}
            {activeSection === 'portions' && <PortionCalculator key="portions" />}
            {activeSection === 'donation' && (
              <DonationSystem
                key="donation"
                onStatsUpdated={(next) => setStats(next)}
                onAddStory={addStory}
                initialDraft={handoffDraft}
                onConsumeDraft={() => setHandoffDraft(null)}
                onHandoffToAnimals={(draft) => handleHandoffTo('animals', draft)}
              />
            )}
            {activeSection === 'animals' && (
              <AnimalFeeding
                key="animals"
                onStatsUpdated={(next) => setStats(next)}
                onAddStory={addStory}
                initialDraft={handoffDraft}
                onConsumeDraft={() => setHandoffDraft(null)}
              />
            )}
            {activeSection === 'pulse' && (
              <CommunityPulse
                key="pulse"
                stories={stories}
                setStories={setStories}
                loading={storiesLoading}
                refreshing={storiesRefreshing}
                hasMore={storiesHasMore}
                loadingMore={loadingMoreStories}
                error={storiesError}
                onRetry={() => loadStories(false)}
                onRefresh={() => loadStories(true)}
                onLoadMore={loadMoreStories}
                userLabel={userLabel}
              />
            )}
            {activeSection === 'ledger' && (
              <HistoryLedger key="ledger" onStatsUpdated={(next) => setStats(next)} />
            )}
            {activeSection === 'settings' && (
              <SettingsView key="settings" onNavigate={setActiveSection} />
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Mobile / Tablet Bottom Navigation */}
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-1.5 py-1.5 flex justify-between items-center z-40"
        aria-label="Mobile navigation"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveSection(item.id)}
              aria-label={item.label}
              className={`flex-1 min-w-0 min-h-[44px] py-1 px-0.5 flex flex-col items-center justify-center rounded-xl transition-colors ${
                active
                  ? 'btn-primary-gradient'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Icon size={17} />
              <span className="text-[10px] font-medium leading-none truncate max-w-full mt-1">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
