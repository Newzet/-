import React, { useState } from 'react';
import { Award, Bell, Check, Copy, Download, Lock, Plus, Share2, Trash2, Volume2 } from 'lucide-react';
import { MILLION_TARGET, REWARD_MILESTONES } from '../data/dhikrContent';
import type { LanguageCode, ReminderItem } from '../types';
import type { Translations } from '../i18n/translations';
import { playReminderChime } from '../utils/audio';

interface RewardsAndRemindersProps {
  t: Translations;
  lang: LanguageCode;
  totalIstighfar: number;
  bestStreak: number;
  unlockedBadges: string[];
  reminders: ReminderItem[];
  onSaveReminder: (reminder: ReminderItem) => void;
  onDeleteReminder: (id: string) => void;
}

export const RewardsAndReminders: React.FC<RewardsAndRemindersProps> = ({
  t,
  lang,
  totalIstighfar,
  bestStreak,
  unlockedBadges,
  reminders,
  onSaveReminder,
  onDeleteReminder,
}) => {
  const [copied, setCopied] = useState(false);
  const [notifPerm, setNotifPerm] = useState<string>(
    typeof Notification !== 'undefined' ? Notification.permission : 'default'
  );
  const [newLabel, setNewLabel] = useState('');
  const [newTime, setNewTime] = useState('08:00');
  const [newRepeat, setNewRepeat] = useState<ReminderItem['repeatType']>('daily');

  const millionPct = ((totalIstighfar / MILLION_TARGET) * 100).toFixed(2);
  const shareText =
    lang === 'ar'
      ? `وصلت بحمد الله إلى ${totalIstighfar.toLocaleString()} استغفار (${millionPct}%) في رحلة المليون استغفار، وبسلسلة التزام ${bestStreak} أيام. انضم إلينا في هذا الذكر المبارك.`
      : `Alhamdulillah, I have reached ${totalIstighfar.toLocaleString()} Istighfar (${millionPct}%) on my Million Istighfar journey with a ${bestStreak}-day streak.`;

  const shareUrl = typeof window !== 'undefined' ? window.location.origin : '';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: t.brandTitle,
          text: shareText,
          url: shareUrl,
        });
      } catch {
        // User cancelled share
      }
    } else {
      void handleCopy();
    }
  };

  const handleDownloadCard = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 600;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Deep Sanctuary Emerald canvas
    ctx.fillStyle = '#0B3B2E';
    ctx.fillRect(0, 0, 1080, 600);

    // Inner gold frame
    ctx.strokeStyle = '#C69749';
    ctx.lineWidth = 4;
    ctx.strokeRect(36, 36, 1008, 528);
    ctx.strokeStyle = 'rgba(198, 151, 73, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(52, 52, 976, 496);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#DFB872';
    ctx.font = 'bold 34px Cairo, sans-serif';
    ctx.fillText(t.brandTitle, 540, 130);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 88px "JetBrains Mono", monospace';
    ctx.fillText(totalIstighfar.toLocaleString(), 540, 275);

    ctx.fillStyle = '#B8D4C9';
    ctx.font = '26px Cairo, sans-serif';
    ctx.fillText(`${millionPct}% · 1,000,000`, 540, 340);

    ctx.fillStyle = '#E5C17B';
    ctx.font = 'bold 28px Cairo, sans-serif';
    ctx.fillText(`${t.bestStreak}: ${bestStreak} ${t.daysWord}`, 540, 415);

    ctx.fillStyle = '#8FB4A5';
    ctx.font = '24px Cairo, sans-serif';
    ctx.fillText('أَسْتَغْفِرُ اللَّهَ', 540, 495);

    const link = document.createElement('a');
    link.download = `istighfar-milestone-${totalIstighfar}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const requestNotifPermission = async () => {
    if (typeof Notification === 'undefined') return;
    const res = await Notification.requestPermission();
    setNotifPerm(res);
  };

  const handleAddReminder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLabel.trim()) return;
    onSaveReminder({
      id: `rem_${Date.now()}`,
      label: newLabel.trim(),
      time: newTime,
      enabled: true,
      repeatType: newRepeat,
    });
    setNewLabel('');
  };

  return (
    <section className="space-y-8">
      {/* 1. Rewards & Milestones */}
      <div className="space-y-4">
        <div>
          <h2 className="text-2xl font-bold text-[#111C18] dark:text-[#EDF3F0]">
            {t.rewardsTitle}
          </h2>
          <p className="text-sm text-[#52655E] dark:text-[#98ADA5] mt-1">
            {t.rewardsSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {REWARD_MILESTONES.map((m) => {
            const currentVal = m.type === 'total' ? totalIstighfar : bestStreak;
            const isUnlocked = unlockedBadges.includes(m.id) || currentVal >= m.target;
            const pct = Math.min(100, Math.round((currentVal / m.target) * 100));

            return (
              <div
                key={m.id}
                className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-colors ${
                  isUnlocked
                    ? 'border-[#C69749]/60 bg-white dark:bg-[#111C18]'
                    : 'border-[#E2E7E4] dark:border-[#1D2F28] bg-[#F8F9F7] dark:bg-[#0D1612]'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-bold text-[#111C18] dark:text-[#EDF3F0]">
                      {m.title[lang]}
                    </h3>
                    <p className="text-xs text-[#52655E] dark:text-[#98ADA5] mt-1">
                      {m.description[lang]}
                    </p>
                  </div>
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      isUnlocked
                        ? 'bg-[#C69749]/15 text-[#C69749] dark:text-[#DFB872]'
                        : 'bg-[#E2E7E4] dark:bg-[#1D2F28] text-[#879891]'
                    }`}
                  >
                    {isUnlocked ? <Award className="w-5 h-5" /> : <Lock className="w-4 h-4" />}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span
                      className={
                        isUnlocked
                          ? 'font-semibold text-[#0F4D3D] dark:text-[#6EE7B7]'
                          : 'text-[#52655E] dark:text-[#98ADA5]'
                      }
                    >
                      {isUnlocked ? t.unlockedLabel : t.lockedLabel}
                    </span>
                    <span className="font-mono-num text-[#52655E] dark:text-[#98ADA5] tabular-nums">
                      {Math.min(currentVal, m.target).toLocaleString()} / {m.target.toLocaleString()}
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-[#E2E7E4] dark:bg-[#1D2F28] overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        isUnlocked
                          ? 'bg-[#C69749] dark:bg-[#DFB872]'
                          : 'bg-[#0F4D3D] dark:bg-[#2E8B6E]'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Social Sharing Integration */}
      <div className="rounded-2xl border border-[#E2E7E4] dark:border-[#1D2F28] bg-white dark:bg-[#111C18] p-6 space-y-4">
        <div>
          <h3 className="text-lg font-bold text-[#111C18] dark:text-[#EDF3F0]">
            {t.shareSectionTitle}
          </h3>
          <p className="text-sm text-[#52655E] dark:text-[#98ADA5] mt-1">
            {t.shareSectionSubtitle}
          </p>
        </div>

        <p className="p-4 rounded-xl bg-[#F8F9F7] dark:bg-[#0A110E] border border-[#E2E7E4] dark:border-[#1D2F28] text-sm text-[#111C18] dark:text-[#EDF3F0]">
          {shareText}
        </p>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => void handleNativeShare()}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-[#0F4D3D] dark:bg-[#2E8B6E] text-white text-xs font-semibold hover:opacity-90 transition-opacity"
          >
            <Share2 className="w-4 h-4" />
            <span>{t.shareNative}</span>
          </button>

          <a
            href={`https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center min-h-[44px] px-4 py-2 rounded-xl border border-[#E2E7E4] dark:border-[#1D2F28] text-xs font-semibold text-[#111C18] dark:text-[#EDF3F0] hover:bg-[#EEF2F0] dark:hover:bg-[#172620] transition-colors"
          >
            {t.shareWhatsApp}
          </a>

          <a
            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center min-h-[44px] px-4 py-2 rounded-xl border border-[#E2E7E4] dark:border-[#1D2F28] text-xs font-semibold text-[#111C18] dark:text-[#EDF3F0] hover:bg-[#EEF2F0] dark:hover:bg-[#172620] transition-colors"
          >
            {t.shareX}
          </a>

          <a
            href={`https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center min-h-[44px] px-4 py-2 rounded-xl border border-[#E2E7E4] dark:border-[#1D2F28] text-xs font-semibold text-[#111C18] dark:text-[#EDF3F0] hover:bg-[#EEF2F0] dark:hover:bg-[#172620] transition-colors"
          >
            {t.shareTelegram}
          </a>

          <button
            type="button"
            onClick={() => void handleCopy()}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl border border-[#E2E7E4] dark:border-[#1D2F28] text-xs font-semibold text-[#111C18] dark:text-[#EDF3F0] hover:bg-[#EEF2F0] dark:hover:bg-[#172620] transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-[#0F4D3D] dark:text-[#6EE7B7]" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? t.copiedConfirm : t.copyMessage}</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadCard}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl border border-[#C69749]/60 text-xs font-semibold text-[#9A712B] dark:text-[#DFB872] hover:bg-[#C69749]/10 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>{t.downloadCard}</span>
          </button>
        </div>
      </div>

      {/* 3. Custom Dhikr Reminders */}
      <div className="rounded-2xl border border-[#E2E7E4] dark:border-[#1D2F28] bg-white dark:bg-[#111C18] p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-[#111C18] dark:text-[#EDF3F0]">
              {t.remindersTitle}
            </h3>
            <p className="text-sm text-[#52655E] dark:text-[#98ADA5] mt-1">
              {t.remindersSubtitle}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={playReminderChime}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg border border-[#E2E7E4] dark:border-[#1D2F28] text-xs font-semibold text-[#111C18] dark:text-[#EDF3F0] hover:bg-[#EEF2F0] dark:hover:bg-[#172620]"
            >
              <Volume2 className="w-4 h-4" />
              <span>{t.testChime}</span>
            </button>
            {typeof Notification !== 'undefined' && (
              <button
                type="button"
                onClick={() => void requestNotifPermission()}
                disabled={notifPerm === 'granted'}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg bg-[#0F4D3D] dark:bg-[#2E8B6E] text-white text-xs font-semibold disabled:opacity-70"
              >
                <Bell className="w-4 h-4" />
                <span>
                  {notifPerm === 'granted' ? t.notificationsEnabled : t.enableNotifications}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Add Reminder Form */}
        <form onSubmit={handleAddReminder} className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <input
            type="text"
            maxLength={80}
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
            placeholder={t.reminderLabelPlaceholder}
            className="sm:col-span-5 min-h-[44px] px-3.5 py-2 rounded-xl border border-[#E2E7E4] dark:border-[#1D2F28] bg-[#F8F9F7] dark:bg-[#0A110E] text-sm text-[#111C18] dark:text-[#EDF3F0]"
          />
          <input
            type="time"
            value={newTime}
            onChange={(e) => setNewTime(e.target.value)}
            aria-label={t.reminderTimeLabel}
            className="sm:col-span-3 min-h-[44px] px-3.5 py-2 rounded-xl border border-[#E2E7E4] dark:border-[#1D2F28] bg-[#F8F9F7] dark:bg-[#0A110E] text-sm font-mono-num text-[#111C18] dark:text-[#EDF3F0]"
          />
          <select
            value={newRepeat}
            onChange={(e) => setNewRepeat(e.target.value as ReminderItem['repeatType'])}
            className="sm:col-span-2 min-h-[44px] px-3 py-2 rounded-xl border border-[#E2E7E4] dark:border-[#1D2F28] bg-[#F8F9F7] dark:bg-[#0A110E] text-sm text-[#111C18] dark:text-[#EDF3F0]"
          >
            <option value="daily">{t.repeatDaily}</option>
            <option value="morning">{t.repeatMorning}</option>
            <option value="evening">{t.repeatEvening}</option>
            <option value="custom">{t.repeatCustom}</option>
          </select>
          <button
            type="submit"
            className="sm:col-span-2 min-h-[44px] px-4 py-2 rounded-xl bg-[#0F4D3D] dark:bg-[#2E8B6E] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity"
          >
            <Plus className="w-4 h-4" />
            <span>{t.addReminder}</span>
          </button>
        </form>

        {/* Reminders List */}
        <div className="divide-y divide-[#E2E7E4] dark:divide-[#1D2F28]">
          {reminders.map((r) => (
            <div
              key={r.id}
              className="py-3.5 flex items-center justify-between gap-4"
            >
              <div className="min-w-0">
                <div className="text-sm font-semibold text-[#111C18] dark:text-[#EDF3F0] truncate">
                  {r.label}
                </div>
                <div className="text-xs text-[#52655E] dark:text-[#98ADA5] font-mono-num tabular-nums mt-0.5">
                  {r.time} ·{' '}
                  {r.repeatType === 'morning'
                    ? t.repeatMorning
                    : r.repeatType === 'evening'
                    ? t.repeatEvening
                    : r.repeatType === 'custom'
                    ? t.repeatCustom
                    : t.repeatDaily}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  role="switch"
                  aria-checked={r.enabled}
                  onClick={() => onSaveReminder({ ...r, enabled: !r.enabled })}
                  className={`w-12 h-7 rounded-full transition-colors p-1 flex items-center ${
                    r.enabled
                      ? 'bg-[#0F4D3D] dark:bg-[#2E8B6E] justify-end'
                      : 'bg-[#CFD8D3] dark:bg-[#263B33] justify-start'
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteReminder(r.id)}
                  aria-label={t.deleteLabel}
                  className="min-h-[40px] min-w-[40px] rounded-lg flex items-center justify-center text-[#52655E] dark:text-[#98ADA5] hover:text-red-600 dark:hover:text-red-400 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
