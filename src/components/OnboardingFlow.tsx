import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Globe, Moon, Sun } from 'lucide-react';
import { GoalCalculator } from './GoalCalculator';
import { LANGUAGE_META, type Translations } from '../i18n/translations';
import type { LanguageCode } from '../types';

interface OnboardingFlowProps {
  t: Translations;
  lang: LanguageCode;
  isDark: boolean;
  initialDailyGoal: number;
  onToggleTheme: () => void;
  onChangeLang: (lang: LanguageCode) => void;
  onComplete: (dailyGoal: number) => void;
}

export const OnboardingFlow: React.FC<OnboardingFlowProps> = ({
  t,
  lang,
  isDark,
  initialDailyGoal,
  onToggleTheme,
  onChangeLang,
  onComplete,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedGoal, setSelectedGoal] = useState<number>(initialDailyGoal);
  const isRtl = LANGUAGE_META[lang].dir === 'rtl';

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9F7] dark:bg-[#0A110E] text-[#111C18] dark:text-[#EDF3F0]">
      {/* Minimal Top Bar for Language & Theme during Welcome */}
      <div className="max-w-3xl w-full mx-auto px-5 py-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <img
            src="/icon.svg"
            alt={t.brandTitle}
            className="w-9 h-9 rounded-xl shrink-0"
          />
          <span className="font-sacred text-lg font-bold text-[#0F4D3D] dark:text-[#6EE7B7] whitespace-nowrap">
            {t.brandTitle}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 min-h-[40px] rounded-lg border border-[#E2E7E4] dark:border-[#1D2F28] bg-white dark:bg-[#111C18]">
            <Globe className="w-3.5 h-3.5 text-[#52655E] dark:text-[#98ADA5]" />
            <select
              aria-label={t.languageLabel}
              value={lang}
              onChange={(e) => onChangeLang(e.target.value as LanguageCode)}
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
            onClick={onToggleTheme}
            aria-label={isDark ? t.themeLight : t.themeDark}
            className="min-h-[40px] min-w-[40px] rounded-lg border border-[#E2E7E4] dark:border-[#1D2F28] bg-white dark:bg-[#111C18] flex items-center justify-center text-[#111C18] dark:text-[#EDF3F0]"
          >
            {isDark ? <Sun className="w-4 h-4 text-[#DFB872]" /> : <Moon className="w-4 h-4 text-[#0F4D3D]" />}
          </button>
        </div>
      </div>

      {/* Centered Sacred Card */}
      <main className="flex-1 flex items-center justify-center px-5 pb-12">
        <div className="max-w-xl w-full rounded-2xl border border-[#E2E7E4] dark:border-[#1D2F28] bg-white dark:bg-[#111C18] p-7 sm:p-10 space-y-8">
          {/* Step Progress Dots */}
          <div className="flex items-center justify-center gap-2 text-xs text-[#52655E] dark:text-[#98ADA5] font-mono-num">
            <span>{step} / 3</span>
          </div>

          {step === 1 && (
            <div className="text-center space-y-6">
              <div className="mx-auto w-16 h-16 rounded-2xl overflow-hidden">
                <img src="/icon.svg" alt={t.brandTitle} className="w-full h-full" />
              </div>
              <div className="space-y-4">
                <p className="text-sm font-semibold text-[#C69749] dark:text-[#DFB872]">
                  {t.hadithPrefix}
                </p>
                <blockquote className="font-sacred text-2xl sm:text-3xl leading-[1.9] text-[#0F4D3D] dark:text-[#EDF3F0]">
                  «{t.hadithText}»
                </blockquote>
              </div>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-full min-h-[48px] px-6 py-3 rounded-xl bg-[#0F4D3D] dark:bg-[#2E8B6E] text-white text-sm font-bold inline-flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
              >
                <span>{t.nextStep}</span>
                {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="text-center space-y-8 py-4">
              <div className="mx-auto w-16 h-16 rounded-2xl overflow-hidden">
                <img src="/icon.svg" alt={t.brandTitle} className="w-full h-full" />
              </div>
              <h1 className="font-sacred text-3xl sm:text-4xl leading-relaxed font-bold text-[#0F4D3D] dark:text-[#EDF3F0]">
                {t.bismillahPrompt}
              </h1>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="w-full min-h-[48px] px-6 py-3 rounded-xl bg-[#0F4D3D] dark:bg-[#2E8B6E] text-white text-sm font-bold inline-flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
              >
                <span>{t.startJourney}</span>
                {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#111C18] dark:text-[#EDF3F0]">
                  {t.goalSetupTitle}
                </h2>
                <p className="text-sm text-[#52655E] dark:text-[#98ADA5] mt-1">
                  {t.goalSetupSubtitle}
                </p>
              </div>

              <GoalCalculator
                t={t}
                initialDailyGoal={selectedGoal}
                onChangeGoal={setSelectedGoal}
              />

              <button
                type="button"
                onClick={() => onComplete(selectedGoal)}
                className="w-full min-h-[48px] px-6 py-3 rounded-xl bg-[#0F4D3D] dark:bg-[#2E8B6E] text-white text-sm font-bold hover:opacity-90 transition-opacity"
              >
                {t.saveAndBegin}
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
