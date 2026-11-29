import React, { createContext, useContext, useEffect, useState } from 'react';
import type { LanguageCode } from '../types/hub';
import { getTranslations, type AppStrings } from '../utils/i18n';

export type ThemeMode = 'light' | 'dark';

interface PreferencesContextValue {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  autoSaveImpact: boolean;
  setAutoSaveImpact: (val: boolean) => void;
  defaultLocation: string;
  setDefaultLocation: (loc: string) => void;
  t: AppStrings;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

const THEME_STORAGE_KEY = 'fwh_theme';
const LANG_STORAGE_KEY = 'fwh_language';
const AUTOSAVE_STORAGE_KEY = 'fwh_autosave_impact';
const LOCATION_STORAGE_KEY = 'fwh_default_location';

function readInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
  if (stored === 'dark' || stored === 'light') return stored;
  return 'light';
}

function readInitialLanguage(): LanguageCode {
  if (typeof window === 'undefined') return 'en';
  const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
  if (stored === 'en' || stored === 'hi' || stored === 'es' || stored === 'fr' || stored === 'ar') {
    return stored;
  }
  return 'en';
}

function readInitialAutoSave(): boolean {
  if (typeof window === 'undefined') return false;
  return window.localStorage.getItem(AUTOSAVE_STORAGE_KEY) === 'true';
}

function readInitialLocation(): string {
  if (typeof window === 'undefined') return '';
  return window.localStorage.getItem(LOCATION_STORAGE_KEY) || '';
}

export function PreferencesProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(readInitialTheme);
  const [language, setLanguageState] = useState<LanguageCode>(readInitialLanguage);
  const [autoSaveImpact, setAutoSaveState] = useState<boolean>(readInitialAutoSave);
  const [defaultLocation, setDefaultLocationState] = useState<string>(readInitialLocation);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dir = language === 'ar' ? 'rtl' : 'ltr';
    window.localStorage.setItem(LANG_STORAGE_KEY, language);
  }, [language]);

  useEffect(() => {
    window.localStorage.setItem(AUTOSAVE_STORAGE_KEY, String(autoSaveImpact));
  }, [autoSaveImpact]);

  useEffect(() => {
    const trimmed = defaultLocation.trim();
    if (trimmed) {
      window.localStorage.setItem(LOCATION_STORAGE_KEY, trimmed);
    } else {
      window.localStorage.removeItem(LOCATION_STORAGE_KEY);
    }
  }, [defaultLocation]);

  const setTheme = (next: ThemeMode) => setThemeState(next);
  const toggleTheme = () => setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  const setLanguage = (next: LanguageCode) => setLanguageState(next);
  const setAutoSaveImpact = (val: boolean) => setAutoSaveState(val);
  const setDefaultLocation = (loc: string) => setDefaultLocationState(loc);

  const t = getTranslations(language);

  return (
    <PreferencesContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
        language,
        setLanguage,
        autoSaveImpact,
        setAutoSaveImpact,
        defaultLocation,
        setDefaultLocation,
        t,
      }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error('usePreferences must be used within a PreferencesProvider');
  }
  return ctx;
}
