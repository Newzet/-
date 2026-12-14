import React, { useState } from 'react';
import { Check, Cloud, Globe, LogOut, Moon, RotateCcw, Sun, Vibrate, Volume2 } from 'lucide-react';
import type { User } from 'firebase/auth';
import { GoalCalculator } from './GoalCalculator';
import { LANGUAGE_META, type Translations } from '../i18n/translations';
import type { LanguageCode } from '../types';

interface SettingsViewProps {
  t: Translations;
  lang: LanguageCode;
  isDark: boolean;
  dailyGoal: number;
  roundTarget: number;
  soundEnabled: boolean;
  hapticEnabled: boolean;
  user: User | null;
  onToggleTheme: () => void;
  onUpdatePreferences: (patch: {
    dailyGoal?: number;
    roundTarget?: number;
    preferredLang?: LanguageCode;
    soundEnabled?: boolean;
    hapticEnabled?: boolean;
  }) => void;
  onSignIn: () => void;
  onSignOut: () => void;
  onReplayWelcome: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  t,
  lang,
  isDark,
  dailyGoal,
  roundTarget,
  soundEnabled,
  hapticEnabled,
  user,
  onToggleTheme,
  onUpdatePreferences,
  onSignIn,
  onSignOut,
  onReplayWelcome,
}) => {
  const [draftGoal, setDraftGoal] = useState<number>(dailyGoal);
  const [draftRound, setDraftRound] = useState<string>(String(roundTarget));
  const [savedFlash, setSavedFlash] = useState(false);

  const handleSaveGoals = () => {
    const parsedRound = Math.max(1, Math.min(10000, parseInt(draftRound || '33', 10) || 33));
    setDraftRound(String(parsedRound));
    onUpdatePreferences({ dailyGoal: draftGoal, roundTarget: parsedRound });
    setSavedFlash(true);
    window.setTimeout(() => setSavedFlash(false), 2000);
  };

  const roundPresets = [33, 99, 100, 300, 1000];

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#111C18] dark:text-[#EDF3F0]">
          {t.settingsTitle}
        </h2>
        <p className="text-sm text-[#52655E] dark:text-[#98ADA5] mt-1">
          {t.settingsSubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Daily Goal Calculator & Round Count Setting */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-2xl border border-[#E2E7E4] dark:border-[#1D2F28] bg-white dark:bg-[#111C18] p-6 space-y-5">
            <div>
              <h3 className="text-lg font-bold text-[#111C18] dark:text-[#EDF3F0]">
                {t.goalSetupTitle}
              </h3>
              <p className="text-xs text-[#52655E] dark:text-[#98ADA5] mt-1">
                {t.goalSetupSubtitle}
              </p>
            </div>

            <GoalCalculator
              t={t}
              initialDailyGoal={dailyGoal}
              onChangeGoal={setDraftGoal}
            />

            {/* Count Per Round Setting */}
            <div className="pt-5 border-t border-[#E2E7E4] dark:border-[#1D2F28] space-y-3">
              <div>
                <label className="block text-sm font-bold text-[#111C18] dark:text-[#EDF3F0]">
                  {t.roundTargetLabel}
                </label>
                <p className="text-xs text-[#52655E] dark:text-[#98ADA5] mt-0.5">
                  {t.roundTargetHint}
                </p>
              </div>
              <input
                type="number"
                min={1}
                max={10000}
                value={draftRound}
                onChange={(e) => setDraftRound(e.target.value)}
                className="w-full min-h-[46px] px-4 py-2 rounded-xl border border-[#E2E7E4] dark:border-[#1D2F28] bg-[#F8F9F7] dark:bg-[#0A110E] text-lg font-mono-num font-bold text-[#111C18] dark:text-[#EDF3F0] tabular-nums"
              />
              <div className="flex flex-wrap items-center gap-2">
                {roundPresets.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setDraftRound(String(preset))}
                    className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-mono-num font-semibold border transition-colors tabular-nums ${
                      Number(draftRound) === preset
                        ? 'border-[#0F4D3D] dark:border-[#DFB872] bg-[#0F4D3D]/10 dark:bg-[#2E8B6E]/20 text-[#0F4D3D] dark:text-[#DFB872]'
                        : 'border-[#E2E7E4] dark:border-[#1D2F28] text-[#52655E] dark:text-[#98ADA5] hover:text-[#111C18] dark:hover:text-[#EDF3F0]'
                    }`}
                  >
                    {preset.toLocaleString()}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleSaveGoals}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0F4D3D] dark:bg-[#2E8B6E] text-white text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                {t.save}
              </button>
              {savedFlash && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F4D3D] dark:text-[#6EE7B7]">
                  <Check className="w-4 h-4" />
                  <span>{t.savedNotice}</span>
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right: Language, Theme, Feedback, Auto-Save & Welcome Replay */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-[#E2E7E4] dark:border-[#1D2F28] bg-white dark:bg-[#111C18] p-6 space-y-5">
            <div>
              <label className="flex items-center gap-2 text-xs font-semibold text-[#52655E] dark:text-[#98ADA5] mb-2">
                <Globe className="w-4 h-4" />
                <span>{t.languageLabel}</span>
              </label>
              <select
                value={lang}
                onChange={(e) => onUpdatePreferences({ preferredLang: e.target.value as LanguageCode })}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#E2E7E4] dark:border-[#1D2F28] bg-[#F8F9F7] dark:bg-[#0A110E] text-sm font-semibold text-[#111C18] dark:text-[#EDF3F0]"
              >
                {(Object.keys(LANGUAGE_META) as LanguageCode[]).map((code) => (
                  <option key={code} value={code}>
                    {LANGUAGE_META[code].label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-[#E2E7E4] dark:border-[#1D2F28]">
              <span className="text-sm font-semibold text-[#111C18] dark:text-[#EDF3F0]">
                {t.appearanceLabel}
              </span>
              <button
                type="button"
                onClick={onToggleTheme}
                className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-xl border border-[#E2E7E4] dark:border-[#1D2F28] text-xs font-semibold text-[#111C18] dark:text-[#EDF3F0] hover:bg-[#EEF2F0] dark:hover:bg-[#172620]"
              >
                {isDark ? <Sun className="w-4 h-4 text-[#DFB872]" /> : <Moon className="w-4 h-4 text-[#0F4D3D]" />}
                <span>{isDark ? t.themeLight : t.themeDark}</span>
              </button>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-[#E2E7E4] dark:border-[#1D2F28]">
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#111C18] dark:text-[#EDF3F0]">
                <Volume2 className="w-4 h-4 text-[#52655E] dark:text-[#98ADA5]" />
                <span>{t.soundToggle}</span>
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={soundEnabled}
                onClick={() => onUpdatePreferences({ soundEnabled: !soundEnabled })}
                className={`w-12 h-7 rounded-full transition-colors p-1 flex items-center ${
                  soundEnabled
                    ? 'bg-[#0F4D3D] dark:bg-[#2E8B6E] justify-end'
                    : 'bg-[#CFD8D3] dark:bg-[#263B33] justify-start'
                }`}
              >
                <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
              </button>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-[#E2E7E4] dark:border-[#1D2F28]">
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#111C18] dark:text-[#EDF3F0]">
                <Vibrate className="w-4 h-4 text-[#52655E] dark:text-[#98ADA5]" />
                <span>{t.hapticToggle}</span>
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={hapticEnabled}
                onClick={() => onUpdatePreferences({ hapticEnabled: !hapticEnabled })}
                className={`w-12 h-7 rounded-full transition-colors p-1 flex items-center ${
                  hapticEnabled
                    ? 'bg-[#0F4D3D] dark:bg-[#2E8B6E] justify-end'
                    : 'bg-[#CFD8D3] dark:bg-[#263B33] justify-start'
                }`}
              >
                <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E2E7E4] dark:border-[#1D2F28] bg-white dark:bg-[#111C18] p-6 space-y-4">
            <div>
              <h3 className="text-base font-bold text-[#111C18] dark:text-[#EDF3F0]">
                {t.autoSaveSectionTitle}
              </h3>
              <p className="text-xs text-[#52655E] dark:text-[#98ADA5] mt-1">
                {t.autoSaveDescription}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {user ? (
                <button
                  type="button"
                  onClick={onSignOut}
                  className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-xl border border-[#E2E7E4] dark:border-[#1D2F28] text-xs font-semibold text-[#111C18] dark:text-[#EDF3F0] hover:bg-[#EEF2F0] dark:hover:bg-[#172620]"
                >
                  <LogOut className="w-4 h-4" />
                  <span>{t.syncSignOut}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onSignIn}
                  className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-xl bg-[#0F4D3D] dark:bg-[#2E8B6E] text-white text-xs font-semibold hover:opacity-90"
                >
                  <Cloud className="w-4 h-4" />
                  <span>{t.autoSaveBtn}</span>
                </button>
              )}

              <button
                type="button"
                onClick={onReplayWelcome}
                className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-xl border border-[#E2E7E4] dark:border-[#1D2F28] text-xs font-semibold text-[#52655E] dark:text-[#98ADA5] hover:text-[#111C18] dark:hover:text-[#EDF3F0]"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{t.replayWelcomeBtn}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
