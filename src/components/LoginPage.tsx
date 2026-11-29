import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Eye, EyeOff, Globe, Leaf, Lock, Mail, User } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { usePreferences } from '../contexts/PreferencesContext';
import type { LanguageCode } from '../types/hub';
import type { AppStrings } from '../utils/i18n';
import { LANGUAGE_OPTIONS } from '../utils/i18n';
import { BrandLogo } from './BrandLogo';
import loginHeroImage from '../assets/images/login_community_harvest_1795940220005.jpg';

type AuthMode = 'signin' | 'signup' | 'reset';

function mapFirebaseAuthError(err: any, authErrors: AppStrings['login']['errors']): string {
  const code = err?.code || '';
  switch (code) {
    case 'auth/invalid-email':
      return authErrors.invalidEmail;
    case 'auth/user-disabled':
      return authErrors.userDisabled;
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return authErrors.invalidCredential;
    case 'auth/email-already-in-use':
      return authErrors.emailInUse;
    case 'auth/weak-password':
      return authErrors.weakPassword;
    case 'auth/too-many-requests':
      return authErrors.tooManyRequests;
    case 'auth/popup-closed-by-user':
      return authErrors.popupClosed;
    case 'auth/popup-blocked':
      return authErrors.popupBlocked;
    case 'auth/operation-not-allowed':
      return authErrors.operationNotAllowed;
    default:
      return err?.message || authErrors.genericAuthError;
  }
}

export function LoginPage() {
  const { signInWithEmail, signUpWithEmail, signInWithGoogle, resetPassword } = useAuth();
  const { language, setLanguage, t } = usePreferences();
  const [mode, setMode] = useState<AuthMode>('signin');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [imageFailed, setImageFailed] = useState(false);

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setError(null);
    setInfoMessage(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfoMessage(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setError(t.login.errors.enterValidEmail);
      return;
    }

    if (mode === 'reset') {
      setSubmitting(true);
      try {
        await resetPassword(trimmedEmail);
        setInfoMessage(t.login.errors.resetSent);
      } catch (err: any) {
        setError(mapFirebaseAuthError(err, t.login.errors));
      } finally {
        setSubmitting(false);
      }
      return;
    }

    if (password.length < 6) {
      setError(t.login.errors.weakPassword);
      return;
    }

    if (mode === 'signup' && !fullName.trim()) {
      setError(t.login.errors.nameRequired);
      return;
    }

    setSubmitting(true);
    try {
      if (mode === 'signin') {
        await signInWithEmail(trimmedEmail, password);
      } else {
        await signUpWithEmail(fullName.trim(), trimmedEmail, password);
      }
    } catch (err: any) {
      setError(mapFirebaseAuthError(err, t.login.errors));
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError(null);
    setInfoMessage(null);
    setGoogleLoading(true);
    try {
      await signInWithGoogle();
    } catch (err: any) {
      setError(mapFirebaseAuthError(err, t.login.errors));
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 grid lg:grid-cols-12 items-stretch">
      {/* Left Editorial Hero Column */}
      <div className="hidden lg:flex lg:col-span-6 relative overflow-hidden bg-emerald-950 text-white">
        {!imageFailed ? (
          <img
            src={loginHeroImage}
            alt="Community harvest table filled with fresh vegetables and bread"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-900 via-emerald-950 to-slate-950 flex items-center justify-center">
            <Leaf size={96} className="text-emerald-700/40" />
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/95 via-emerald-950/65 to-emerald-950/35" />

        <div className="relative z-10 flex flex-col justify-between p-12 w-full max-w-2xl">
          <div className="flex items-center gap-3">
            <BrandLogo size="lg" />
            <span className="text-xl font-bold tracking-tight text-white whitespace-nowrap">
              {t.brandName}
            </span>
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl xl:text-5xl font-bold tracking-tight leading-tight text-balance">
                {t.login.heroHeadline}
              </h1>
              <p className="text-base text-emerald-100/90 leading-relaxed max-w-lg">
                {t.login.heroDesc}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/15">
              <div>
                <p className="text-xs font-medium text-emerald-200/80 mb-1">
                  {t.login.impactFeatureTitle}
                </p>
                <p className="text-sm font-semibold text-white">{t.login.impactFeatureDesc}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-emerald-200/80 mb-1">
                  {t.login.searchFeatureTitle}
                </p>
                <p className="text-sm font-semibold text-white">{t.login.searchFeatureDesc}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-emerald-200/80 mb-1">
                  {t.login.routingFeatureTitle}
                </p>
                <p className="text-sm font-semibold text-white">{t.login.routingFeatureDesc}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Authentication Panel */}
      <div className="lg:col-span-6 flex flex-col justify-center items-center px-6 py-10 sm:px-12">
        <div className="w-full max-w-md">
          {/* Mobile Brand Header */}
          <div className="flex items-center justify-between gap-2.5 mb-8 lg:hidden">
            <div className="flex items-center gap-2.5">
              <BrandLogo size="md" />
              <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">
                {t.brandName}
              </span>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 sm:p-10">
            <div className="flex items-start justify-between gap-3 mb-6">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                  {mode === 'signin'
                    ? t.login.welcomeBack
                    : mode === 'signup'
                      ? t.login.createAccountTitle
                      : t.login.resetTitle}
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5">
                  {mode === 'signin'
                    ? t.login.signInDesc
                    : mode === 'signup'
                      ? t.login.signUpDesc
                      : t.login.resetDesc}
                </p>
              </div>

              <label className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-700 dark:text-slate-200 shrink-0">
                <Globe size={13} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                <select
                  aria-label={t.settings.languageTitle}
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                  className="bg-transparent font-medium outline-none cursor-pointer"
                >
                  {LANGUAGE_OPTIONS.map((opt) => (
                    <option
                      key={opt.code}
                      value={opt.code}
                      className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                    >
                      {opt.nativeLabel}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {mode !== 'reset' && (
              <div
                className="grid grid-cols-2 gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl mb-6"
                role="tablist"
                aria-label="Authentication mode"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'signin'}
                  onClick={() => switchMode('signin')}
                  className={`py-2.5 text-sm font-semibold rounded-lg transition-all whitespace-nowrap ${
                    mode === 'signin'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {t.login.signInTab}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'signup'}
                  onClick={() => switchMode('signup')}
                  className={`py-2.5 text-sm font-semibold rounded-lg transition-all whitespace-nowrap ${
                    mode === 'signup'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {t.login.createAccountTab}
                </button>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="mb-5 p-3.5 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-300 text-sm flex items-start gap-2.5"
              >
                <AlertCircle size={18} className="shrink-0 mt-0.5" />
                <span className="leading-relaxed">{error}</span>
              </div>
            )}

            {infoMessage && (
              <div
                role="status"
                className="mb-5 p-3.5 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl text-emerald-800 dark:text-emerald-300 text-sm flex items-start gap-2.5"
              >
                <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
                <span className="leading-relaxed">{infoMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'signup' && (
                <div>
                  <label
                    htmlFor="auth-fullname"
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    {t.login.fullNameLabel}
                  </label>
                  <div className="relative">
                    <User
                      size={18}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                    />
                    <input
                      id="auth-fullname"
                      type="text"
                      autoComplete="name"
                      placeholder="Alex Rivera"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 transition-all"
                      required
                    />
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="auth-email"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  {t.login.emailLabel}
                </label>
                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                  />
                  <input
                    id="auth-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 transition-all"
                    required
                  />
                </div>
              </div>

              {mode !== 'reset' && (
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="auth-password"
                      className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                    >
                      {t.login.passwordLabel}
                    </label>
                    {mode === 'signin' && (
                      <button
                        type="button"
                        onClick={() => switchMode('reset')}
                        className="text-xs font-medium text-emerald-700 dark:text-emerald-400 hover:underline rounded"
                      >
                        {t.login.forgotPassword}
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock
                      size={18}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                    />
                    <input
                      id="auth-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                      placeholder={
                        mode === 'signup' ? 'At least 6 characters' : 'Enter your password'
                      }
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full h-11 pl-10 pr-11 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 transition-all"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting || googleLoading}
                className="w-full h-11 btn-primary-gradient text-sm font-semibold rounded-xl disabled:opacity-50 whitespace-nowrap"
              >
                {submitting
                  ? mode === 'signin'
                    ? t.login.signingIn
                    : mode === 'signup'
                      ? t.login.creatingAccount
                      : t.login.sendingReset
                  : mode === 'signin'
                    ? t.login.signInBtn
                    : mode === 'signup'
                      ? t.login.createAccountBtn
                      : t.login.sendResetBtn}
              </button>
            </form>

            {mode === 'reset' ? (
              <div className="mt-5 text-center">
                <button
                  type="button"
                  onClick={() => switchMode('signin')}
                  className="text-sm font-medium text-emerald-700 dark:text-emerald-400 hover:underline"
                >
                  {t.login.backToSignIn}
                </button>
              </div>
            ) : (
              <>
                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center" aria-hidden="true">
                    <div className="w-full border-t border-slate-200 dark:border-slate-800" />
                  </div>
                  <div className="relative flex justify-center text-xs">
                    <span className="bg-white dark:bg-slate-900 px-3 text-slate-400 font-medium">
                      {t.login.orContinueWith}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleGoogleLogin}
                  disabled={submitting || googleLoading}
                  className="w-full h-11 btn-metallic text-sm font-semibold rounded-xl flex items-center justify-center gap-3 disabled:opacity-50 whitespace-nowrap"
                >
                  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="#4285F4"
                      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                    />
                  </svg>
                  <span>
                    {googleLoading ? t.login.connectingGoogle : t.login.continueGoogle}
                  </span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
