import { Capacitor } from '@capacitor/core';
import { Haptics, ImpactStyle } from '@capacitor/haptics';

export function triggerTapHaptic(): void {
  if (Capacitor.isNativePlatform()) {
    void Haptics.impact({ style: ImpactStyle.Light }).catch(() => {});
    return;
  }
  if (typeof navigator !== 'undefined' && navigator.vibrate) {
    try {
      navigator.vibrate(12);
    } catch {
      // Ignore unsupported vibrate calls
    }
  }
}

export function triggerCompletionVibration(): void {
  if (Capacitor.isNativePlatform()) {
    void Haptics.vibrate({ duration: 220 }).catch(() => {});
    return;
  }
  if (typeof navigator !== 'undefined' && navigator.vibrate) {
    try {
      navigator.vibrate([100, 60, 140]);
    } catch {
      // Ignore unsupported vibrate calls
    }
  }
}
