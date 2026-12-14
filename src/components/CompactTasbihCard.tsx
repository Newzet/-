import React, { useEffect, useState } from 'react';
import { Check, Edit3, Vibrate, Volume2, VolumeX } from 'lucide-react';
import { MILLION_TARGET, SINGLE_ISTIGHFAR } from '../data/dhikrContent';
import type { LanguageCode } from '../types';
import type { Translations } from '../i18n/translations';

interface CompactTasbihCardProps {
  t: Translations;
  lang: LanguageCode;
  totalIstighfar: number;
  todayCount: number;
  dailyGoal: number;
  roundTarget: number;
  currentStreak: number;
  bestStreak: number;
  soundEnabled: boolean;
  hapticEnabled: boolean;
  roundJustCompleted: boolean;
  onIncrement: (amount: number) => void;
  onOpenSettings: () => void;
  onUpdatePreferences: (patch: {
    soundEnabled?: boolean;
    hapticEnabled?: boolean;
  }) => void;
}

export const CompactTasbihCard: React.FC<CompactTasbihCardProps> = ({
  t,
  lang,
  totalIstighfar,
  todayCount,
  dailyGoal,
  roundTarget,
  currentStreak,
  bestStreak,
  soundEnabled,
  hapticEnabled,
  roundJustCompleted,
  onIncrement,
  onOpenSettings,
  onUpdatePreferences,
}) => {
  const [tapScale, setTapScale] = useState(false);

  const safeRoundTarget = Math.max(1, roundTarget || 33);
  const roundProgress = totalIstighfar % safeRoundTarget;
  const completedRounds = Math.floor(totalIstighfar / safeRoundTarget);
  const millionPct = Math.min(100, (totalIstighfar / MILLION_TARGET) * 100);
  const todayPct = Math.min(100, Math.round((todayCount / Math.max(1, dailyGoal)) * 100));
  const remaining = Math.max(0, MILLION_TARGET - totalIstighfar);

  const triggerTap = (amount: number) => {
    setTapScale(true);
    onIncrement(amount);
    window.setTimeout(() => setTapScale(false), 110);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')
      ) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        triggerTap(1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  // Visual bead ring: exact beads up to 48, otherwise 36 proportional beads
  const visualBeadCount = safeRoundTarget <= 48 ? safeRoundTarget : 36;
  const ratio = roundProgress === 0 && totalIstighfar > 0 && roundJustCompleted ? 1 : roundProgress / safeRoundTarget;
  const activeBeads = Math.round(ratio * visualBeadCount);

  const beads = Array.from({ length: visualBeadCount }, (_, idx) => {
    const angle = (idx / visualBeadCount) * Math.PI * 2 - Math.PI / 2;
    const x = 130 + 112 * Math.cos(angle);
    const y = 130 + 112 * Math.sin(angle);
    const active = idx < activeBeads;
    const isCurrent = idx === activeBeads % visualBeadCount && roundProgress > 0;
    return { idx, x, y, active, isCurrent };
  });

  const displayRoundCount =
    roundProgress === 0 && roundJustCompleted ? safeRoundTarget : roundProgress;

  return (
    <section className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Enlarged Tasbih Counter */}
        <div
          className={`lg:col-span-5 rounded-2xl border bg-white dark:bg-[#111C18] p-6 flex flex-col items-center justify-between transition-colors ${
            roundJustCompleted
              ? 'border-[#C69749] dark:border-[#DFB872]'
              : 'border-[#E2E7E4] dark:border-[#1D2F28]'
          }`}
        >
          <div className="w-full flex items-center justify-between gap-3">
            <div className="text-xs sm:text-sm font-semibold text-[#52655E] dark:text-[#98ADA5] tabular-nums">
              {t.roundLabel}: {displayRoundCount.toLocaleString()}/{safeRoundTarget.toLocaleString()} · ×{completedRounds.toLocaleString()}
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => onUpdatePreferences({ soundEnabled: !soundEnabled })}
                aria-label={t.soundToggle}
                title={t.soundToggle}
                className={`min-h-[38px] min-w-[38px] rounded-lg flex items-center justify-center transition-colors ${
                  soundEnabled
                    ? 'text-[#0F4D3D] dark:text-[#6EE7B7] bg-[#EEF2F0] dark:bg-[#172620]'
                    : 'text-[#879891] hover:text-[#111C18] dark:hover:text-[#EDF3F0]'
                }`}
              >
                {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={() => onUpdatePreferences({ hapticEnabled: !hapticEnabled })}
                aria-label={t.hapticToggle}
                title={t.hapticToggle}
                className={`min-h-[38px] min-w-[38px] rounded-lg flex items-center justify-center transition-colors ${
                  hapticEnabled
                    ? 'text-[#0F4D3D] dark:text-[#6EE7B7] bg-[#EEF2F0] dark:bg-[#172620]'
                    : 'text-[#879891] hover:text-[#111C18] dark:hover:text-[#EDF3F0]'
                }`}
              >
                <Vibrate className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Enlarged Beaded Ring + Central Tap Button */}
          <div className="flex-1 flex items-center justify-center py-4 sm:py-5">
            <div className="relative w-[236px] h-[236px] sm:w-[272px] sm:h-[272px] flex items-center justify-center select-none">
              <svg
                viewBox="0 0 260 260"
                aria-hidden="true"
                className="absolute inset-0 w-full h-full"
              >
                <circle
                  cx="130"
                  cy="130"
                  r="112"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  className="text-[#E2E7E4] dark:text-[#1D2F28]"
                />
                {beads.map((b) => (
                  <circle
                    key={b.idx}
                    cx={b.x}
                    cy={b.y}
                    r={b.isCurrent ? 5.6 : b.active ? 4.3 : 3.2}
                    className={
                      b.isCurrent || roundJustCompleted
                        ? 'fill-[#C69749] dark:fill-[#DFB872] transition-all duration-150'
                        : b.active
                        ? 'fill-[#0F4D3D] dark:fill-[#2E8B6E] transition-colors duration-150'
                        : 'fill-[#CFD8D3] dark:fill-[#263B33]'
                    }
                  />
                ))}
              </svg>

              <button
                type="button"
                onClick={() => triggerTap(1)}
                aria-label="أستغفر الله"
                style={{
                  transform: tapScale ? 'scale(0.95)' : 'scale(1)',
                  transition: 'transform 110ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                className={`relative z-10 w-[164px] h-[164px] sm:w-[192px] sm:h-[192px] rounded-full bg-[#0F4D3D] dark:bg-[#163D31] text-white border-2 flex flex-col items-center justify-center shadow-sm focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#C69749]/40 cursor-pointer ${
                  roundJustCompleted
                    ? 'border-[#DFB872] ring-4 ring-[#C69749]/35'
                    : 'border-[#C69749]/55 hover:border-[#C69749]'
                }`}
              >
                <span className="font-mono-num text-3xl sm:text-4xl font-bold tracking-tight tabular-nums">
                  {displayRoundCount.toLocaleString()}
                </span>
                <span dir="rtl" className="font-sacred text-xl sm:text-2xl font-bold text-[#F5E6B8] mt-1">
                  أستغفر الله
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Single Istighfar Formula + Pronunciation + Million & Daily Progress */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-6">
          <div className="rounded-2xl border border-[#E2E7E4] dark:border-[#1D2F28] bg-white dark:bg-[#111C18] p-6 sm:p-7 text-center space-y-3">
            <p
              dir="rtl"
              className="font-sacred text-4xl sm:text-5xl leading-relaxed font-bold text-[#0F4D3D] dark:text-[#EDF3F0]"
            >
              {SINGLE_ISTIGHFAR.arabic}
            </p>

            <div className="pt-3 border-t border-[#E2E7E4] dark:border-[#1D2F28] space-y-1">
              <div className="text-xs font-medium text-[#52655E] dark:text-[#98ADA5]">
                {t.pronunciationLabel}
              </div>
              <p className="text-base sm:text-lg font-semibold text-[#C69749] dark:text-[#DFB872]">
                {SINGLE_ISTIGHFAR.pronunciation[lang]}
              </p>
              <p className="text-xs sm:text-sm text-[#52655E] dark:text-[#98ADA5]">
                {SINGLE_ISTIGHFAR.meaning[lang]}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E2E7E4] dark:border-[#1D2F28] bg-white dark:bg-[#111C18] p-6 space-y-4">
            <div>
              <div className="flex items-baseline justify-between gap-3 mb-1.5">
                <span className="text-xs sm:text-sm font-semibold text-[#111C18] dark:text-[#EDF3F0]">
                  {t.millionProgress}
                </span>
                <span className="font-mono-num text-xs sm:text-sm font-bold text-[#0F4D3D] dark:text-[#6EE7B7] tabular-nums">
                  {totalIstighfar.toLocaleString()} / 1,000,000 ({millionPct.toFixed(2)}%)
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-[#EEF2F0] dark:bg-[#172620] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#0F4D3D] dark:bg-[#2E8B6E] transition-all duration-300"
                  style={{ width: `${Math.max(millionPct, totalIstighfar > 0 ? 1 : 0)}%` }}
                />
              </div>
              <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#52655E] dark:text-[#98ADA5] tabular-nums">
                <span>
                  {t.remainingToMillion}: {remaining.toLocaleString()}
                </span>
                <span>
                  {t.streakDays}: {currentStreak} · {t.bestStreak}: {bestStreak}
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E2E7E4] dark:border-[#1D2F28]">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs sm:text-sm font-semibold text-[#111C18] dark:text-[#EDF3F0]">
                    {t.todayGoalTitle}
                  </span>
                  <span className="text-xs text-[#52655E] dark:text-[#98ADA5] font-mono-num tabular-nums">
                    {todayCount.toLocaleString()} / {dailyGoal.toLocaleString()} ({todayPct}%)
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onOpenSettings}
                  className="inline-flex items-center gap-1 min-h-[34px] px-2 text-xs font-medium text-[#0F4D3D] dark:text-[#DFB872] hover:underline"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>{t.editGoal}</span>
                </button>
              </div>

              <div className="w-full h-2 rounded-full bg-[#EEF2F0] dark:bg-[#172620] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#C69749] dark:bg-[#DFB872] transition-all duration-300"
                  style={{ width: `${todayPct}%` }}
                />
              </div>

              <p className="mt-2 text-xs flex items-center gap-1.5 text-[#52655E] dark:text-[#98ADA5]">
                {todayCount >= dailyGoal && (
                  <Check className="w-3.5 h-3.5 text-[#0F4D3D] dark:text-[#6EE7B7] shrink-0" />
                )}
                <span>
                  {todayCount >= dailyGoal ? t.goalMetMessage : t.keepGoingMessage}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Compact Summary Banner */}
      <div className="rounded-2xl border border-[#E2E7E4] dark:border-[#1D2F28] bg-white dark:bg-[#111C18] px-5 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <img src="/icon.svg" alt="" className="w-10 h-10 rounded-xl shrink-0" />
          <div>
            <h2 className="text-sm font-bold text-[#111C18] dark:text-[#EDF3F0]">
              {t.tasbihHeading}
            </h2>
            <p className="text-xs text-[#52655E] dark:text-[#98ADA5]">
              {t.tasbihSubheading}
            </p>
          </div>
        </div>
        <div className="text-xs font-medium text-[#52655E] dark:text-[#98ADA5] tabular-nums">
          {t.totalRecorded}: <strong className="font-mono-num text-[#111C18] dark:text-[#EDF3F0]">{totalIstighfar.toLocaleString()}</strong>
        </div>
      </div>
    </section>
  );
};
