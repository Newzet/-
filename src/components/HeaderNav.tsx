import React from 'react';
import { BarChart3, Cloud, CloudOff, Gift, Settings, Sparkles, Trees } from 'lucide-react';
import type { User } from 'firebase/auth';
import type { NavSection } from '../types';
import type { Translations } from '../i18n/translations';

interface HeaderNavProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  t: Translations;
  user: User | null;
  isSyncing: boolean;
  onSignIn: () => void;
  onSyncNow: () => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  activeSection,
  onSelectSection,
  t,
  user,
  isSyncing,
  onSignIn,
  onSyncNow,
}) => {
  const navItems: { id: NavSection; label: string; icon: React.ReactNode }[] = [
    { id: 'tasbih', label: t.navTasbih, icon: <Sparkles className="w-5 h-5" /> },
    { id: 'orchard', label: t.navOrchard, icon: <Trees className="w-5 h-5" /> },
    { id: 'analytics', label: t.navAnalytics, icon: <BarChart3 className="w-5 h-5" /> },
    { id: 'rewards', label: t.navRewards, icon: <Gift className="w-5 h-5" /> },
    { id: 'settings', label: t.navSettings, icon: <Settings className="w-5 h-5" /> },
  ];

  return (
    <>
      {/* Desktop & Mobile Top Bar (Strict 3-zone contract) */}
      <header className="sticky top-0 z-30 border-b border-[#E2E7E4] dark:border-[#1D2F28] bg-[#F8F9F7]/90 dark:bg-[#0A110E]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => onSelectSection('tasbih')}
            className="font-sacred text-xl sm:text-2xl font-bold text-[#0F4D3D] dark:text-[#6EE7B7] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4D3D] rounded"
          >
            {t.brandTitle}
          </button>

          {/* Zone 2: 4 concise single-line text nav links */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectSection(item.id)}
                  className={`py-2 text-sm font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                    isActive
                      ? 'border-[#0F4D3D] dark:border-[#DFB872] text-[#111C18] dark:text-[#EDF3F0]'
                      : 'border-transparent text-[#52655E] dark:text-[#98ADA5] hover:text-[#111C18] dark:hover:text-[#EDF3F0]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action (Auto-Save / حفظ تلقائي) */}
          <div className="flex items-center shrink-0">
            {user ? (
              <button
                type="button"
                onClick={onSyncNow}
                disabled={isSyncing}
                className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg bg-[#0F4D3D] dark:bg-[#2E8B6E] text-white text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 disabled:opacity-60"
              >
                <Cloud className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
                <span>{isSyncing ? '...' : t.autoSaveActive}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onSignIn}
                className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg bg-[#0F4D3D] dark:bg-[#2E8B6E] text-white text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
              >
                <CloudOff className="w-4 h-4" />
                <span>{t.autoSaveBtn}</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Bottom Tab Bar (5 tabs, h-14) */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-white/95 dark:bg-[#111C18]/95 backdrop-blur-md border-t border-[#E2E7E4] dark:border-[#1D2F28] grid grid-cols-5 items-center"
      >
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSection(item.id)}
              className={`flex flex-col items-center justify-center h-full min-w-[44px] px-1 transition-colors ${
                isActive
                  ? 'text-[#0F4D3D] dark:text-[#DFB872]'
                  : 'text-[#52655E] dark:text-[#98ADA5]'
              }`}
            >
              {item.icon}
              <span className="text-[10px] font-semibold mt-0.5 truncate max-w-[76px]">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
};
