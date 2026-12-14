import React, { useMemo, useState } from 'react';
import { Check, Clock } from 'lucide-react';
import { MILLION_TARGET } from '../data/dhikrContent';
import type { DailyLogEntry, LanguageCode } from '../types';
import type { Translations } from '../i18n/translations';

interface AnalyticsDashboardProps {
  t: Translations;
  lang: LanguageCode;
  totalIstighfar: number;
  dailyGoal: number;
  dailyLogs: Record<string, DailyLogEntry>;
  onGoToTasbih: () => void;
}

type ChartRange = '7d' | '30d' | '12m';

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({
  t,
  lang,
  totalIstighfar,
  dailyGoal,
  dailyLogs,
  onGoToTasbih,
}) => {
  const [range, setRange] = useState<ChartRange>('7d');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const locale = lang === 'ar' ? 'ar-SA' : lang;

  const chartData = useMemo(() => {
    const today = new Date();
    if (range === '12m') {
      const months: { key: string; label: string; count: number }[] = [];
      for (let i = 11; i >= 0; i--) {
        const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
        const ym = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
        let sum = 0;
        Object.values(dailyLogs).forEach((entry) => {
          if (entry.dateKey.startsWith(ym)) {
            sum += entry.count;
          }
        });
        months.push({
          key: ym,
          label: d.toLocaleDateString(locale, { month: 'short' }),
          count: sum,
        });
      }
      return months;
    }

    const daysCount = range === '7d' ? 7 : 30;
    const days: { key: string; label: string; count: number }[] = [];
    for (let i = daysCount - 1; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      const key = `${y}-${m}-${day}`;
      days.push({
        key,
        label:
          daysCount === 7
            ? d.toLocaleDateString(locale, { weekday: 'short' })
            : `${d.getDate()}/${d.getMonth() + 1}`,
        count: dailyLogs[key]?.count || 0,
      });
    }
    return days;
  }, [dailyLogs, locale, range]);

  const sortedHistory = useMemo(() => {
    return Object.values(dailyLogs)
      .filter((entry) => entry.count > 0)
      .sort((a, b) => b.dateKey.localeCompare(a.dateKey))
      .slice(0, 30);
  }, [dailyLogs]);

  const activeDays = sortedHistory.length;
  const dailyAverage = activeDays > 0 ? Math.round(totalIstighfar / activeDays) : 0;
  const remaining = Math.max(0, MILLION_TARGET - totalIstighfar);
  const effectivePace = dailyAverage > 0 ? dailyAverage : dailyGoal;
  const estimatedDays = remaining === 0 ? 0 : Math.ceil(remaining / Math.max(1, effectivePace));

  const maxVal = Math.max(10, ...chartData.map((d) => d.count), range === '12m' ? 0 : dailyGoal);
  const svgW = 720;
  const svgH = 220;
  const padL = 16;
  const padR = 16;
  const padT = 20;
  const padB = 34;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;
  const barStep = plotW / chartData.length;
  const barW = Math.max(8, Math.min(36, barStep * 0.58));

  const goalLineY = range === '12m' ? null : padT + plotH - (dailyGoal / maxVal) * plotH;

  return (
    <section className="space-y-6">
      {/* Header & Summary Strip */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#111C18] dark:text-[#EDF3F0]">
            {t.analyticsTitle}
          </h2>
          <p className="text-sm text-[#52655E] dark:text-[#98ADA5] mt-1">
            {t.analyticsSubtitle}
          </p>
        </div>

        {/* Segmented Range Controls */}
        <div className="inline-flex items-center p-1 rounded-xl bg-[#EEF2F0] dark:bg-[#172620] self-start sm:self-auto">
          {(
            [
              { id: '7d', label: t.range7Days },
              { id: '30d', label: t.range30Days },
              { id: '12m', label: t.range12Months },
            ] as { id: ChartRange; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setRange(tab.id);
                setHoveredIdx(null);
              }}
              className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                range === tab.id
                  ? 'bg-white dark:bg-[#111C18] text-[#111C18] dark:text-[#EDF3F0] shadow-sm'
                  : 'text-[#52655E] dark:text-[#98ADA5] hover:text-[#111C18] dark:hover:text-[#EDF3F0]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 4-column KPI strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-[#E2E7E4] dark:border-[#1D2F28] bg-white dark:bg-[#111C18] p-5">
          <div className="text-xs text-[#52655E] dark:text-[#98ADA5]">{t.totalRecorded}</div>
          <div className="font-mono-num text-2xl font-bold text-[#0F4D3D] dark:text-[#6EE7B7] mt-1 tabular-nums">
            {totalIstighfar.toLocaleString()}
          </div>
        </div>
        <div className="rounded-2xl border border-[#E2E7E4] dark:border-[#1D2F28] bg-white dark:bg-[#111C18] p-5">
          <div className="text-xs text-[#52655E] dark:text-[#98ADA5]">{t.remainingToMillion}</div>
          <div className="font-mono-num text-2xl font-bold text-[#111C18] dark:text-[#EDF3F0] mt-1 tabular-nums">
            {remaining.toLocaleString()}
          </div>
        </div>
        <div className="rounded-2xl border border-[#E2E7E4] dark:border-[#1D2F28] bg-white dark:bg-[#111C18] p-5">
          <div className="text-xs text-[#52655E] dark:text-[#98ADA5]">{t.dailyAverage}</div>
          <div className="font-mono-num text-2xl font-bold text-[#111C18] dark:text-[#EDF3F0] mt-1 tabular-nums">
            {dailyAverage.toLocaleString()}
          </div>
        </div>
        <div className="rounded-2xl border border-[#E2E7E4] dark:border-[#1D2F28] bg-white dark:bg-[#111C18] p-5">
          <div className="text-xs text-[#52655E] dark:text-[#98ADA5]">{t.projectedFinish}</div>
          <div className="font-mono-num text-2xl font-bold text-[#C69749] dark:text-[#DFB872] mt-1 tabular-nums">
            {estimatedDays === 0 ? t.completedWord : `${estimatedDays.toLocaleString()} ${t.daysWord}`}
          </div>
        </div>
      </div>

      {/* SVG Growth Bar Chart */}
      <div className="rounded-2xl border border-[#E2E7E4] dark:border-[#1D2F28] bg-white dark:bg-[#111C18] p-6">
        <div className="flex items-center justify-between gap-4 mb-4 min-h-[24px]">
          <span className="text-sm font-semibold text-[#111C18] dark:text-[#EDF3F0]">
            {range === '7d' ? t.range7Days : range === '30d' ? t.range30Days : t.range12Months}
          </span>
          {hoveredIdx !== null && chartData[hoveredIdx] && (
            <span className="text-xs font-mono-num font-semibold text-[#0F4D3D] dark:text-[#DFB872] tabular-nums">
              {chartData[hoveredIdx].key} · {chartData[hoveredIdx].count.toLocaleString()}
            </span>
          )}
        </div>

        <div className="w-full overflow-x-auto">
          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            className="w-full min-w-[480px] h-56"
            role="img"
            aria-label={t.analyticsTitle}
          >
            {/* Horizontal grid lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
              const y = padT + plotH - ratio * plotH;
              return (
                <line
                  key={ratio}
                  x1={padL}
                  x2={svgW - padR}
                  y1={y}
                  y2={y}
                  stroke="currentColor"
                  strokeWidth="1"
                  className="text-[#EEF2F0] dark:text-[#172620]"
                />
              );
            })}

            {/* Daily goal dashed reference line */}
            {goalLineY !== null && goalLineY >= padT && goalLineY <= padT + plotH && (
              <line
                x1={padL}
                x2={svgW - padR}
                y1={goalLineY}
                y2={goalLineY}
                stroke="#C69749"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
            )}

            {/* Bars */}
            {chartData.map((d, idx) => {
              const h = Math.max(d.count > 0 ? 4 : 2, (d.count / maxVal) * plotH);
              const x = padL + idx * barStep + (barStep - barW) / 2;
              const y = padT + plotH - h;
              const isHovered = hoveredIdx === idx;
              const showLabel =
                range !== '30d' || idx % 5 === 0 || idx === chartData.length - 1;

              return (
                <g
                  key={d.key}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className="cursor-pointer"
                >
                  <rect
                    x={x}
                    y={y}
                    width={barW}
                    height={h}
                    rx={4}
                    className={
                      d.count === 0
                        ? 'fill-[#E2E7E4] dark:fill-[#1D2F28]'
                        : isHovered
                        ? 'fill-[#C69749] dark:fill-[#DFB872] transition-colors'
                        : 'fill-[#0F4D3D] dark:fill-[#2E8B6E] transition-colors'
                    }
                  />
                  {showLabel && (
                    <text
                      x={x + barW / 2}
                      y={svgH - 10}
                      textAnchor="middle"
                      className="fill-[#52655E] dark:fill-[#98ADA5] text-[10px]"
                    >
                      {d.label}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Daily Recorded History Table */}
      <div className="rounded-2xl border border-[#E2E7E4] dark:border-[#1D2F28] bg-white dark:bg-[#111C18] overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E2E7E4] dark:border-[#1D2F28]">
          <h3 className="text-base font-bold text-[#111C18] dark:text-[#EDF3F0]">
            {t.recentLogsTitle}
          </h3>
        </div>

        {sortedHistory.length === 0 ? (
          <div className="p-10 text-center space-y-4">
            <p className="text-sm text-[#52655E] dark:text-[#98ADA5]">{t.noLogsYet}</p>
            <button
              type="button"
              onClick={onGoToTasbih}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0F4D3D] dark:bg-[#2E8B6E] text-white text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              {t.logFirstEntry}
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E2E7E4] dark:border-[#1D2F28] text-xs text-[#52655E] dark:text-[#98ADA5]">
                  <th className="text-start font-medium px-6 py-3">{t.dateCol}</th>
                  <th className="text-end font-medium px-6 py-3">{t.countCol}</th>
                  <th className="text-end font-medium px-6 py-3">{t.goalCol}</th>
                  <th className="text-end font-medium px-6 py-3">{t.statusCol}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E7E4] dark:divide-[#1D2F28]">
                {sortedHistory.map((entry) => {
                  const goalMet = entry.count >= entry.goalSnapshot;
                  return (
                    <tr
                      key={entry.dateKey}
                      className="hover:bg-[#F8F9F7] dark:hover:bg-[#172620]/60 transition-colors"
                    >
                      <td className="px-6 py-3.5 font-mono-num text-[#111C18] dark:text-[#EDF3F0] tabular-nums">
                        {entry.dateKey}
                      </td>
                      <td className="px-6 py-3.5 text-end font-mono-num font-bold text-[#0F4D3D] dark:text-[#6EE7B7] tabular-nums">
                        {entry.count.toLocaleString()}
                      </td>
                      <td className="px-6 py-3.5 text-end font-mono-num text-[#52655E] dark:text-[#98ADA5] tabular-nums">
                        {entry.goalSnapshot.toLocaleString()}
                      </td>
                      <td className="px-6 py-3.5 text-end">
                        <span
                          className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                            goalMet
                              ? 'text-[#0F4D3D] dark:text-[#6EE7B7]'
                              : 'text-[#52655E] dark:text-[#98ADA5]'
                          }`}
                        >
                          {goalMet ? (
                            <Check className="w-3.5 h-3.5" />
                          ) : (
                            <Clock className="w-3.5 h-3.5" />
                          )}
                          <span>{goalMet ? t.metLabel : t.inProgressLabel}</span>
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};
