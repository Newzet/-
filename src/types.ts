export type LanguageCode =
  | 'ar'
  | 'en'
  | 'fr'
  | 'ur'
  | 'tr'
  | 'id'
  | 'ms'
  | 'bn'
  | 'fa'
  | 'es'
  | 'de'
  | 'ru'
  | 'zh'
  | 'hi'
  | 'sw'
  | 'bs';

export type NavSection = 'tasbih' | 'orchard' | 'analytics' | 'rewards' | 'settings';

export interface DailyLogEntry {
  dateKey: string; // YYYY-MM-DD
  count: number;
  goalSnapshot: number;
}

export interface ReminderItem {
  id: string;
  label: string;
  time: string; // HH:MM
  enabled: boolean;
  repeatType: 'daily' | 'morning' | 'evening' | 'custom';
}

export interface BadgeMilestone {
  id: string;
  target: number;
  type: 'total' | 'streak';
  title: Record<LanguageCode, string>;
  description: Record<LanguageCode, string>;
}

export interface LocalStoreState {
  totalIstighfar: number;
  dailyGoal: number;
  roundTarget: number;
  currentStreak: number;
  bestStreak: number;
  lastActiveDate: string;
  selectedDhikrId: string;
  unlockedBadges: string[];
  soundEnabled: boolean;
  hapticEnabled: boolean;
  preferredLang: LanguageCode;
  dailyLogs: Record<string, DailyLogEntry>;
  reminders: ReminderItem[];
}
