import React, { useState } from 'react';
import { Download } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import type { Translations } from '../i18n/translations';

interface PWAInstallButtonProps {
  t: Translations;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ t }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => void install()}
        className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-lg border border-[#E2E7E4] dark:border-[#1D2F28] bg-white dark:bg-[#111C18] text-xs font-semibold text-[#0F4D3D] dark:text-[#6EE7B7] hover:bg-[#EEF2F0] dark:hover:bg-[#172620] transition-colors whitespace-nowrap shrink-0"
      >
        <Download className="w-3.5 h-3.5" />
        <span>{t.installApp}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-lg border border-[#E2E7E4] dark:border-[#1D2F28] bg-white dark:bg-[#111C18] text-xs font-semibold text-[#0F4D3D] dark:text-[#6EE7B7] hover:bg-[#EEF2F0] dark:hover:bg-[#172620] transition-colors whitespace-nowrap shrink-0"
        >
          <Download className="w-3.5 h-3.5" />
          <span>{t.installIOS}</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="w-full max-w-sm rounded-2xl bg-white dark:bg-[#111C18] border border-[#E2E7E4] dark:border-[#1D2F28] p-6">
              <h3 className="text-lg font-bold text-[#111C18] dark:text-[#EDF3F0]">
                {t.installIOSGuideTitle}
              </h3>
              <div className="mt-3 space-y-2 text-sm text-[#52655E] dark:text-[#98ADA5]">
                <p>{t.installIOSStep1}</p>
                <p>{t.installIOSStep2}</p>
              </div>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full min-h-[44px] rounded-xl bg-[#0F4D3D] dark:bg-[#2E8B6E] text-white text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                {t.close}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
