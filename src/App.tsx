import { useEffect, useState } from 'react';
import { Bell, Globe, LogOut, Moon, Sun, WifiOff } from 'lucide-react';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { CompactTasbihCard } from './components/CompactTasbihCard';
import { ErrorBoundary } from './components/ErrorBoundary';
import { HeaderNav } from './components/HeaderNav';
import { IstighfarOrchard } from './components/IstighfarOrchard';
import { OnboardingFlow } from './components/OnboardingFlow';
import { PWAInstallButton } from './components/PWAInstallButton';
import { RewardsAndReminders } from './components/RewardsAndReminders';
import { SettingsView } from './components/SettingsView';
import { useIstighfarStore } from './hooks/useIstighfarStore';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import { LANGUAGE_META, TRANSLATIONS } from './i18n/translations';
import type { LanguageCode, NavSection } from './types';

const THEME_STORAGE_KEY = 'million_istighfar_theme';
const ONBOARDING_STORAGE_KEY = 'million_istighfar_onboarded_v1';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('tasbih');
  const [hasOnboarded, setHasOnboarded] = useState<boolean>(() => {
    try {
      return localStorage.getItem(ONBOARDING_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });

  const isOnline = useOnlineStatus();
  const {
    state,
    todayCount,
    roundJustCompleted,
    user,
    isSyncing,
    activeReminderToast,
    dismissReminderToast,
    incrementIstighfar,
    updatePreferences,
    addOrUpdateReminder,
    deleteReminder,
    signInWithGoogle,
    signOutUser,
    syncNow,
  } = useIstighfarStore();

  const lang = state.preferredLang;
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage error
    }
  }, [isDark]);

  useEffect(() => {
    const meta = LANGUAGE_META[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = meta.dir;
  }, [lang]);

  const handleCompleteOnboarding = (goal: number) => {
    updatePreferences({ dailyGoal: goal });
    setHasOnboarded(true);
    setActiveSection('tasbih');
    try {
      localStorage.setItem(ONBOARDING_STORAGE_KEY, 'true');
    } catch {
      // Ignore storage error
    }
  };

  if (!hasOnboarded) {
    return (
      <ErrorBoundary title={t.errorTitle} retryLabel={t.retry}>
        <OnboardingFlow
          t={t}
          lang={lang}
          isDark={isDark}
          initialDailyGoal={state.dailyGoal}
          onToggleTheme={() => setIsDark((d) => !d)}
          onChangeLang={(nextLang) => updatePreferences({ preferredLang: nextLang })}
          onComplete={handleCompleteOnboarding}
        />
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary title={t.errorTitle} retryLabel={t.retry}>
      <div className="min-h-screen flex flex-col bg-[#F8F9F7] dark:bg-[#0A110E] text-[#111C18] dark:text-[#EDF3F0] transition-colors pb-16 md:pb-0">
        <HeaderNav
          activeSection={activeSection}
          onSelectSection={setActiveSection}
          t={t}
          user={user}
          isSyncing={isSyncing}
          onSignIn={() => void signInWithGoogle()}
          onSyncNow={() => void syncNow()}
        />

        {/* Workspace Toolbar */}
        <div className="shrink-0 border-b border-[#E2E7E4] dark:border-[#1D2F28] bg-white/70 dark:bg-[#111C18]/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-end gap-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 min-h-[38px] rounded-lg border border-[#E2E7E4] dark:border-[#1D2F28] bg-white dark:bg-[#111C18]">
              <Globe className="w-3.5 h-3.5 text-[#52655E] dark:text-[#98ADA5]" />
              <select
                aria-label={t.languageLabel}
                value={lang}
                onChange={(e) => updatePreferences({ preferredLang: e.target.value as LanguageCode })}
                className="bg-transparent text-xs font-semibold text-[#111C18] dark:text-[#EDF3F0] focus:outline-none cursor-pointer"
              >
                {(Object.keys(LANGUAGE_META) as LanguageCode[]).map((code) => (
                  <option key={code} value={code} className="bg-white dark:bg-[#111C18]">
                    {LANGUAGE_META[code].label}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => setIsDark((d) => !d)}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg border border-[#E2E7E4] dark:border-[#1D2F28] bg-white dark:bg-[#111C18] text-xs font-semibold text-[#111C18] dark:text-[#EDF3F0] hover:bg-[#EEF2F0] dark:hover:bg-[#172620] transition-colors whitespace-nowrap shrink-0"
            >
              {isDark ? <Sun className="w-3.5 h-3.5 text-[#DFB872]" /> : <Moon className="w-3.5 h-3.5 text-[#0F4D3D]" />}
              <span>{isDark ? t.themeLight : t.themeDark}</span>
            </button>

            <PWAInstallButton t={t} />

            {user && (
              <button
                type="button"
                onClick={() => void signOutUser()}
                title={t.syncSignOut}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg border border-[#E2E7E4] dark:border-[#1D2F28] bg-white dark:bg-[#111C18] text-xs font-medium text-[#52655E] dark:text-[#98ADA5] hover:text-[#111C18] dark:hover:text-[#EDF3F0] whitespace-nowrap shrink-0"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{t.syncSignOut}</span>
              </button>
            )}
          </div>
        </div>

        {/* Offline Banner */}
        {!isOnline && (
          <div className="shrink-0 bg-[#C69749]/15 border-b border-[#C69749]/40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-1.5 flex items-center gap-2 text-xs font-medium text-[#8C631E] dark:text-[#DFB872]">
              <WifiOff className="w-4 h-4 shrink-0" />
              <span>{t.offlineBanner}</span>
            </div>
          </div>
        )}

        {/* Active Reminder Toast */}
        {activeReminderToast && (
          <div className="fixed bottom-20 md:bottom-6 end-4 z-50 max-w-sm rounded-2xl border border-[#C69749] bg-white dark:bg-[#111C18] p-4 shadow-lg flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#0F4D3D]/10 dark:bg-[#2E8B6E]/20 text-[#0F4D3D] dark:text-[#6EE7B7] flex items-center justify-center shrink-0">
              <Bell className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-semibold text-[#C69749] dark:text-[#DFB872]">
                {t.reminderToastTitle}
              </div>
              <div className="text-sm font-bold text-[#111C18] dark:text-[#EDF3F0] mt-0.5">
                {activeReminderToast.label}
              </div>
              <p className="font-sacred text-base text-[#0F4D3D] dark:text-[#6EE7B7] mt-1">
                أَسْتَغْفِرُ اللَّهَ
              </p>
            </div>
            <button
              type="button"
              onClick={dismissReminderToast}
              className="text-xs font-semibold text-[#52655E] dark:text-[#98ADA5] hover:text-[#111C18] dark:hover:text-[#EDF3F0] px-2 py-1"
            >
              {t.dismiss}
            </button>
          </div>
        )}

        {/* Main Content */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
          {activeSection === 'tasbih' && (
            <CompactTasbihCard
              t={t}
              lang={lang}
              totalIstighfar={state.totalIstighfar}
              todayCount={todayCount}
              dailyGoal={state.dailyGoal}
              roundTarget={state.roundTarget}
              currentStreak={state.currentStreak}
              bestStreak={state.bestStreak}
              soundEnabled={state.soundEnabled}
              hapticEnabled={state.hapticEnabled}
              roundJustCompleted={roundJustCompleted}
              onIncrement={incrementIstighfar}
              onOpenSettings={() => setActiveSection('settings')}
              onUpdatePreferences={updatePreferences}
            />
          )}

          {activeSection === 'orchard' && (
            <IstighfarOrchard
              t={t}
              dir={LANGUAGE_META[lang].dir}
              totalIstighfar={state.totalIstighfar}
              onIncrement={incrementIstighfar}
            />
          )}

          {activeSection === 'analytics' && (
            <AnalyticsDashboard
              t={t}
              lang={lang}
              totalIstighfar={state.totalIstighfar}
              dailyGoal={state.dailyGoal}
              dailyLogs={state.dailyLogs}
              onGoToTasbih={() => setActiveSection('tasbih')}
            />
          )}

          {activeSection === 'rewards' && (
            <RewardsAndReminders
              t={t}
              lang={lang}
              totalIstighfar={state.totalIstighfar}
              bestStreak={state.bestStreak}
              unlockedBadges={state.unlockedBadges}
              reminders={state.reminders}
              onSaveReminder={(r) => void addOrUpdateReminder(r)}
              onDeleteReminder={(id) => void deleteReminder(id)}
            />
          )}

          {activeSection === 'settings' && (
            <SettingsView
              t={t}
              lang={lang}
              isDark={isDark}
              dailyGoal={state.dailyGoal}
              roundTarget={state.roundTarget}
              soundEnabled={state.soundEnabled}
              hapticEnabled={state.hapticEnabled}
              user={user}
              onToggleTheme={() => setIsDark((d) => !d)}
              onUpdatePreferences={updatePreferences}
              onSignIn={() => void signInWithGoogle()}
              onSignOut={() => void signOutUser()}
              onReplayWelcome={() => setHasOnboarded(false)}
            />
          )}
        </main>

        {/* Footer */}
        <footer className="border-t border-[#E2E7E4] dark:border-[#1D2F28] py-5 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#52655E] dark:text-[#98ADA5]">
            <div className="flex items-center gap-2">
              <span>{t.brandTitle}</span>
              <span aria-hidden="true">·</span>
              <a
                href="/privacy.html"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#111C18] dark:hover:text-[#EDF3F0] underline underline-offset-2"
              >
                {t.privacyPolicy}
              </a>
            </div>
            <span>{user ? `${t.autoSaveActive} · ${user.displayName || ''}` : t.syncOfflineHint}</span>
          </div>
        </footer>
      </div>
    </ErrorBoundary>
  );
}
