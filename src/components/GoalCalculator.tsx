import React, { useEffect, useState } from 'react';
import { MILLION_TARGET } from '../data/dhikrContent';
import type { Translations } from '../i18n/translations';

interface GoalCalculatorProps {
  t: Translations;
  initialDailyGoal: number;
  onChangeGoal: (dailyGoal: number) => void;
}

export function calculateDurationFromDaily(daily: number): { years: number; days: number; totalDays: number } {
  const safeDaily = Math.max(1, Math.min(MILLION_TARGET, Math.round(daily)));
  const totalDays = Math.ceil(MILLION_TARGET / safeDaily);
  const years = Math.floor(totalDays / 365);
  const days = totalDays % 365;
  return { years, days, totalDays };
}

export function calculateDailyFromDuration(years: number, days: number): number {
  const totalDays = Math.max(1, Math.round(years) * 365 + Math.round(days));
  return Math.min(MILLION_TARGET, Math.max(1, Math.ceil(MILLION_TARGET / totalDays)));
}

export const GoalCalculator: React.FC<GoalCalculatorProps> = ({
  t,
  initialDailyGoal,
  onChangeGoal,
}) => {
  const [mode, setMode] = useState<'count' | 'duration'>('count');
  const [dailyInput, setDailyInput] = useState<string>(String(initialDailyGoal));
  const initialDur = calculateDurationFromDaily(initialDailyGoal);
  const [yearsInput, setYearsInput] = useState<string>(String(initialDur.years));
  const [daysInput, setDaysInput] = useState<string>(String(initialDur.days));

  useEffect(() => {
    setDailyInput(String(initialDailyGoal));
    const dur = calculateDurationFromDaily(initialDailyGoal);
    setYearsInput(String(dur.years));
    setDaysInput(String(dur.days));
  }, [initialDailyGoal]);

  const handleDailyChange = (val: string) => {
    setDailyInput(val);
    const num = parseInt(val, 10);
    if (!Number.isNaN(num) && num >= 1 && num <= MILLION_TARGET) {
      const dur = calculateDurationFromDaily(num);
      setYearsInput(String(dur.years));
      setDaysInput(String(dur.days));
      onChangeGoal(num);
    }
  };

  const handleDurationChange = (nextYearsStr: string, nextDaysStr: string) => {
    setYearsInput(nextYearsStr);
    setDaysInput(nextDaysStr);
    const y = Math.max(0, Math.min(200, parseInt(nextYearsStr || '0', 10) || 0));
    const d = Math.max(0, Math.min(364, parseInt(nextDaysStr || '0', 10) || 0));
    if (y === 0 && d === 0) return;
    const computed = calculateDailyFromDuration(y, d);
    setDailyInput(String(computed));
    onChangeGoal(computed);
  };

  const parsedDaily = Math.max(1, Math.min(MILLION_TARGET, parseInt(dailyInput || '1', 10) || 1));
  const durationResult = calculateDurationFromDaily(parsedDaily);
  const parsedYears = Math.max(0, parseInt(yearsInput || '0', 10) || 0);
  const parsedDays = Math.max(0, parseInt(daysInput || '0', 10) || 0);
  const requiredDaily = calculateDailyFromDuration(parsedYears, parsedDays);

  const quickPresets = [100, 300, 1000, 3000];

  return (
    <div className="space-y-4">
      {/* Mode Switch */}
      <div className="inline-flex items-center p-1 rounded-xl bg-[#EEF2F0] dark:bg-[#172620]">
        <button
          type="button"
          onClick={() => setMode('count')}
          className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
            mode === 'count'
              ? 'bg-white dark:bg-[#111C18] text-[#111C18] dark:text-[#EDF3F0] shadow-sm'
              : 'text-[#52655E] dark:text-[#98ADA5] hover:text-[#111C18] dark:hover:text-[#EDF3F0]'
          }`}
        >
          {t.calcModeByCount}
        </button>
        <button
          type="button"
          onClick={() => setMode('duration')}
          className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
            mode === 'duration'
              ? 'bg-white dark:bg-[#111C18] text-[#111C18] dark:text-[#EDF3F0] shadow-sm'
              : 'text-[#52655E] dark:text-[#98ADA5] hover:text-[#111C18] dark:hover:text-[#EDF3F0]'
          }`}
        >
          {t.calcModeByDuration}
        </button>
      </div>

      {mode === 'count' ? (
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#52655E] dark:text-[#98ADA5] mb-1.5">
              {t.dailyCountInputLabel}
            </label>
            <input
              type="number"
              min={1}
              max={MILLION_TARGET}
              value={dailyInput}
              onChange={(e) => handleDailyChange(e.target.value)}
              className="w-full min-h-[46px] px-4 py-2 rounded-xl border border-[#E2E7E4] dark:border-[#1D2F28] bg-[#F8F9F7] dark:bg-[#0A110E] text-lg font-mono-num font-bold text-[#111C18] dark:text-[#EDF3F0] tabular-nums"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {quickPresets.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => handleDailyChange(String(preset))}
                className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-mono-num font-semibold border transition-colors tabular-nums ${
                  parsedDaily === preset
                    ? 'border-[#0F4D3D] dark:border-[#DFB872] bg-[#0F4D3D]/10 dark:bg-[#2E8B6E]/20 text-[#0F4D3D] dark:text-[#DFB872]'
                    : 'border-[#E2E7E4] dark:border-[#1D2F28] text-[#52655E] dark:text-[#98ADA5] hover:text-[#111C18] dark:hover:text-[#EDF3F0]'
                }`}
              >
                {preset.toLocaleString()}
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-[#F8F9F7] dark:bg-[#0A110E] border border-[#E2E7E4] dark:border-[#1D2F28] p-4">
            <div className="text-xs text-[#52655E] dark:text-[#98ADA5]">
              {t.estimatedDurationResult}
            </div>
            <div className="mt-1 font-mono-num text-xl font-bold text-[#0F4D3D] dark:text-[#6EE7B7] tabular-nums">
              {durationResult.years > 0 && `${durationResult.years.toLocaleString()} ${t.yearsUnit} · `}
              {durationResult.days.toLocaleString()} {t.daysUnit}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#52655E] dark:text-[#98ADA5] mb-1.5">
                {t.yearsInputLabel}
              </label>
              <input
                type="number"
                min={0}
                max={200}
                value={yearsInput}
                onChange={(e) => handleDurationChange(e.target.value, daysInput)}
                className="w-full min-h-[46px] px-4 py-2 rounded-xl border border-[#E2E7E4] dark:border-[#1D2F28] bg-[#F8F9F7] dark:bg-[#0A110E] text-lg font-mono-num font-bold text-[#111C18] dark:text-[#EDF3F0] tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#52655E] dark:text-[#98ADA5] mb-1.5">
                {t.daysInputLabel}
              </label>
              <input
                type="number"
                min={0}
                max={364}
                value={daysInput}
                onChange={(e) => handleDurationChange(yearsInput, e.target.value)}
                className="w-full min-h-[46px] px-4 py-2 rounded-xl border border-[#E2E7E4] dark:border-[#1D2F28] bg-[#F8F9F7] dark:bg-[#0A110E] text-lg font-mono-num font-bold text-[#111C18] dark:text-[#EDF3F0] tabular-nums"
              />
            </div>
          </div>

          <div className="rounded-xl bg-[#F8F9F7] dark:bg-[#0A110E] border border-[#E2E7E4] dark:border-[#1D2F28] p-4">
            <div className="text-xs text-[#52655E] dark:text-[#98ADA5]">
              {t.requiredDailyResult}
            </div>
            <div className="mt-1 font-mono-num text-xl font-bold text-[#0F4D3D] dark:text-[#6EE7B7] tabular-nums">
              {requiredDaily.toLocaleString()} {t.perDayUnit}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
