import { useCallback, useEffect, useRef, useState } from 'react';
import {
  getRedirectResult,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../firebase';
import { REWARD_MILESTONES } from '../data/dhikrContent';
import type { DailyLogEntry, LanguageCode, LocalStoreState, ReminderItem } from '../types';
import { playReminderChime, playTasbihClick } from '../utils/audio';
import { triggerCompletionVibration, triggerTapHaptic } from '../utils/haptics';

const STORAGE_KEY = 'million_istighfar_state_v1';

export function getTodayKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return getTodayKey(d);
}

const DEFAULT_REMINDERS: ReminderItem[] = [
  {
    id: 'morning_adhkar',
    label: 'استغفار الصباح',
    time: '06:30',
    enabled: false,
    repeatType: 'morning',
  },
  {
    id: 'evening_adhkar',
    label: 'استغفار المساء',
    time: '17:30',
    enabled: false,
    repeatType: 'evening',
  },
];

const DEFAULT_STATE: LocalStoreState = {
  totalIstighfar: 0,
  dailyGoal: 100,
  roundTarget: 33,
  currentStreak: 0,
  bestStreak: 0,
  lastActiveDate: '',
  selectedDhikrId: 'astaghfirullah',
  unlockedBadges: [],
  soundEnabled: true,
  hapticEnabled: true,
  preferredLang: 'ar',
  dailyLogs: {},
  reminders: DEFAULT_REMINDERS,
};

function loadInitialState(): LocalStoreState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<LocalStoreState>;
    const roundTarget =
      typeof parsed.roundTarget === 'number' && parsed.roundTarget >= 1 && parsed.roundTarget <= 10000
        ? Math.round(parsed.roundTarget)
        : 33;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      roundTarget,
      dailyLogs: parsed.dailyLogs || {},
      reminders: Array.isArray(parsed.reminders) && parsed.reminders.length > 0 ? parsed.reminders : DEFAULT_REMINDERS,
      unlockedBadges: Array.isArray(parsed.unlockedBadges) ? parsed.unlockedBadges : [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function computeUnlockedBadges(total: number, bestStreak: number, existing: string[]): string[] {
  const set = new Set(existing);
  for (const m of REWARD_MILESTONES) {
    if (m.type === 'total' && total >= m.target) set.add(m.id);
    if (m.type === 'streak' && bestStreak >= m.target) set.add(m.id);
  }
  return Array.from(set).slice(0, 20);
}

export function useIstighfarStore() {
  const [state, setState] = useState<LocalStoreState>(loadInitialState);
  const [sessionCount, setSessionCount] = useState(0);
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSyncedAt, setLastSyncedAt] = useState<Date | null>(null);
  const [activeReminderToast, setActiveReminderToast] = useState<ReminderItem | null>(null);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [roundJustCompleted, setRoundJustCompleted] = useState(false);

  const stateRef = useRef(state);
  stateRef.current = state;

  const dirtyDatesRef = useRef<Set<string>>(new Set());
  const syncTimerRef = useRef<number | null>(null);
  const lastFiredReminderRef = useRef<string>('');

  // Persist locally immediately
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues gracefully
    }
  }, [state]);

  // Listen to Firebase Auth & complete pending mobile redirect logins
  useEffect(() => {
    void getRedirectResult(auth).catch(() => {});
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  // Merge cloud data with local data on sign-in
  const syncWithCloud = useCallback(async (targetUser: User) => {
    if (!targetUser) return;
    setIsSyncing(true);
    setSyncError(null);
    const uid = targetUser.uid;
    const userDocPath = `users/${uid}`;

    try {
      const userSnap = await getDoc(doc(db, 'users', uid));
      const logsSnap = await getDocs(
        query(collection(db, 'users', uid, 'dailyLogs'), where('uid', '==', uid), limit(365))
      );
      const remSnap = await getDocs(
        query(collection(db, 'users', uid, 'reminders'), where('uid', '==', uid), limit(30))
      );

      const local = stateRef.current;
      const mergedLogs: Record<string, DailyLogEntry> = { ...local.dailyLogs };
      logsSnap.forEach((d) => {
        const remote = d.data() as DailyLogEntry;
        const existingLocal = mergedLogs[remote.dateKey];
        mergedLogs[remote.dateKey] = {
          dateKey: remote.dateKey,
          count: Math.max(remote.count || 0, existingLocal?.count || 0),
          goalSnapshot: existingLocal?.goalSnapshot || remote.goalSnapshot || local.dailyGoal,
        };
      });

      const mergedTotalFromLogs = Object.values(mergedLogs).reduce((acc, item) => acc + item.count, 0);
      const remoteData = userSnap.exists() ? userSnap.data() : null;
      const mergedTotal = Math.max(
        local.totalIstighfar,
        (remoteData?.totalIstighfar as number) || 0,
        mergedTotalFromLogs
      );

      const mergedBestStreak = Math.max(local.bestStreak, (remoteData?.bestStreak as number) || 0);
      const mergedCurrentStreak = Math.max(local.currentStreak, (remoteData?.currentStreak as number) || 0);
      const mergedBadges = computeUnlockedBadges(
        mergedTotal,
        mergedBestStreak,
        Array.from(
          new Set([
            ...local.unlockedBadges,
            ...((remoteData?.unlockedBadges as string[]) || []),
          ])
        )
      );

      const remoteReminders: ReminderItem[] = [];
      remSnap.forEach((d) => {
        const r = d.data() as ReminderItem;
        remoteReminders.push({
          id: r.id,
          label: r.label,
          time: r.time,
          enabled: r.enabled,
          repeatType: r.repeatType,
        });
      });

      const mergedReminders = remoteReminders.length > 0 ? remoteReminders : local.reminders;
      const nextLastActive =
        local.lastActiveDate >= ((remoteData?.lastActiveDate as string) || '')
          ? local.lastActiveDate
          : ((remoteData?.lastActiveDate as string) || '');

      const nextState: LocalStoreState = {
        ...local,
        totalIstighfar: mergedTotal,
        roundTarget:
          typeof remoteData?.roundTarget === 'number' && remoteData.roundTarget >= 1
            ? Math.round(remoteData.roundTarget)
            : local.roundTarget,
        currentStreak: mergedCurrentStreak,
        bestStreak: mergedBestStreak,
        lastActiveDate: nextLastActive,
        unlockedBadges: mergedBadges,
        reminders: mergedReminders,
      };

      setState(nextState);

      // Push merged profile back cleanly
      const profilePayload = {
        uid,
        displayName: (targetUser.displayName || 'Muslim Believer').slice(0, 100),
        preferredLang: nextState.preferredLang,
        totalIstighfar: Math.min(100000000, Math.max(0, Math.round(nextState.totalIstighfar))),
        dailyGoal: Math.min(1000000, Math.max(1, Math.round(nextState.dailyGoal))),
        roundTarget: Math.min(10000, Math.max(1, Math.round(nextState.roundTarget || 33))),
        currentStreak: Math.min(10000, Math.max(0, Math.round(nextState.currentStreak))),
        bestStreak: Math.min(10000, Math.max(0, Math.round(nextState.bestStreak))),
        lastActiveDate: nextState.lastActiveDate,
        selectedDhikrId: nextState.selectedDhikrId,
        unlockedBadges: nextState.unlockedBadges.slice(0, 20),
        soundEnabled: nextState.soundEnabled,
        hapticEnabled: nextState.hapticEnabled,
        updatedAt: serverTimestamp(),
      };

      if (!userSnap.exists()) {
        await setDoc(doc(db, 'users', uid), {
          ...profilePayload,
          createdAt: serverTimestamp(),
        });
      } else {
        await setDoc(doc(db, 'users', uid), profilePayload, { merge: true });
      }

      // Sync today's or dirty logs
      const datesToPush = new Set(dirtyDatesRef.current);
      const todayKey = getTodayKey();
      if (nextState.dailyLogs[todayKey]) {
        datesToPush.add(todayKey);
      }
      for (const dateKey of datesToPush) {
        const entry = nextState.dailyLogs[dateKey];
        if (entry) {
          await setDoc(doc(db, 'users', uid, 'dailyLogs', dateKey), {
            dateKey,
            uid,
            count: Math.min(1000000, Math.max(0, Math.round(entry.count))),
            goalSnapshot: Math.min(1000000, Math.max(1, Math.round(entry.goalSnapshot))),
            updatedAt: serverTimestamp(),
          });
        }
      }
      dirtyDatesRef.current.clear();

      // Seed reminders in cloud if none existed remotely
      if (remoteReminders.length === 0) {
        for (const rem of mergedReminders) {
          await setDoc(doc(db, 'users', uid, 'reminders', rem.id), {
            id: rem.id,
            uid,
            label: rem.label.slice(0, 80),
            time: rem.time,
            enabled: rem.enabled,
            repeatType: rem.repeatType,
            updatedAt: serverTimestamp(),
          });
        }
      }

      setLastSyncedAt(new Date());
    } catch (error) {
      setSyncError(error instanceof Error ? error.message : 'Sync failed');
      handleFirestoreError(error, OperationType.WRITE, userDocPath);
    } finally {
      setIsSyncing(false);
    }
  }, []);

  useEffect(() => {
    if (authReady && user && navigator.onLine) {
      void syncWithCloud(user);
    }
  }, [authReady, user, syncWithCloud]);

  // Debounced cloud push after mutations
  const scheduleCloudPush = useCallback(() => {
    if (!user || !navigator.onLine) return;
    if (syncTimerRef.current) {
      window.clearTimeout(syncTimerRef.current);
    }
    syncTimerRef.current = window.setTimeout(() => {
      void syncWithCloud(user);
    }, 1500);
  }, [user, syncWithCloud]);

  // Reminder minute-tick watcher
  useEffect(() => {
    const checkReminders = () => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const currentHHMM = `${hh}:${mm}`;
      const fireStamp = `${getTodayKey(now)}_${currentHHMM}`;

      if (lastFiredReminderRef.current === fireStamp) return;

      const matched = stateRef.current.reminders.find(
        (r) => r.enabled && r.time === currentHHMM
      );
      if (matched) {
        lastFiredReminderRef.current = fireStamp;
        setActiveReminderToast(matched);
        if (stateRef.current.soundEnabled) {
          playReminderChime();
        }
        if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
          try {
            new Notification(matched.label, {
              body: 'أستغفر الله',
              icon: '/pwa-192x192.png',
            });
          } catch {
            // Ignore notification errors in sandboxed iframes
          }
        }
      }
    };

    const interval = window.setInterval(checkReminders, 15000);
    return () => window.clearInterval(interval);
  }, []);

  const incrementIstighfar = useCallback(
    (amount = 1) => {
      const todayKey = getTodayKey();
      const yesterdayKey = getYesterdayKey();

      setState((prev) => {
        const prevToday = prev.dailyLogs[todayKey]?.count || 0;
        const nextToday = Math.max(0, prevToday + amount);
        const nextTotal = Math.max(0, prev.totalIstighfar + amount);

        let nextStreak = prev.currentStreak;
        if (nextToday >= prev.dailyGoal) {
          if (prev.lastActiveDate === todayKey) {
            nextStreak = Math.max(1, prev.currentStreak);
          } else if (prev.lastActiveDate === yesterdayKey) {
            nextStreak = prev.currentStreak + 1;
          } else {
            nextStreak = 1;
          }
        } else if (prev.lastActiveDate !== todayKey && prev.lastActiveDate !== yesterdayKey) {
          nextStreak = 0;
        }

        const nextBestStreak = Math.max(prev.bestStreak, nextStreak);
        const nextLastActive = nextToday > 0 ? (nextToday >= prev.dailyGoal ? todayKey : prev.lastActiveDate) : prev.lastActiveDate;
        const nextBadges = computeUnlockedBadges(nextTotal, nextBestStreak, prev.unlockedBadges);

        const roundSize = Math.max(1, prev.roundTarget || 33);
        const isRoundEnd =
          amount > 0 && Math.floor(nextTotal / roundSize) > Math.floor(prev.totalIstighfar / roundSize);
        const isDailyGoalEnd =
          amount > 0 && prevToday < prev.dailyGoal && nextToday >= prev.dailyGoal;
        const isCompletionEnd = isRoundEnd || isDailyGoalEnd;

        // Replace sound at completion with silent vibration alert
        if (isCompletionEnd) {
          setRoundJustCompleted(true);
          window.setTimeout(() => setRoundJustCompleted(false), 900);
          triggerCompletionVibration();
        } else {
          if (prev.soundEnabled && amount > 0) {
            playTasbihClick();
          }
          if (prev.hapticEnabled && amount > 0) {
            triggerTapHaptic();
          }
        }

        return {
          ...prev,
          totalIstighfar: nextTotal,
          currentStreak: nextStreak,
          bestStreak: nextBestStreak,
          lastActiveDate: nextLastActive,
          unlockedBadges: nextBadges,
          dailyLogs: {
            ...prev.dailyLogs,
            [todayKey]: {
              dateKey: todayKey,
              count: nextToday,
              goalSnapshot: prev.dailyGoal,
            },
          },
        };
      });

      if (amount > 0) {
        setSessionCount((s) => s + amount);
      } else if (amount < 0) {
        setSessionCount((s) => Math.max(0, s + amount));
      }
      dirtyDatesRef.current.add(todayKey);
      scheduleCloudPush();
    },
    [scheduleCloudPush]
  );

  const resetSession = useCallback(() => setSessionCount(0), []);

  const updatePreferences = useCallback(
    (
      patch: Partial<
        Pick<
          LocalStoreState,
          'dailyGoal' | 'roundTarget' | 'selectedDhikrId' | 'soundEnabled' | 'hapticEnabled' | 'preferredLang'
        >
      >
    ) => {
      setState((prev) => ({ ...prev, ...patch }));
      scheduleCloudPush();
    },
    [scheduleCloudPush]
  );

  const addOrUpdateReminder = useCallback(
    async (reminder: ReminderItem) => {
      const sanitizedId = reminder.id.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64) || `rem_${Date.now()}`;
      const clean: ReminderItem = {
        ...reminder,
        id: sanitizedId,
        label: reminder.label.trim().slice(0, 80) || 'استغفار',
      };
      setState((prev) => {
        const exists = prev.reminders.some((r) => r.id === clean.id);
        return {
          ...prev,
          reminders: exists
            ? prev.reminders.map((r) => (r.id === clean.id ? clean : r))
            : [...prev.reminders, clean],
        };
      });
      if (user && navigator.onLine) {
        try {
          await setDoc(doc(db, 'users', user.uid, 'reminders', clean.id), {
            id: clean.id,
            uid: user.uid,
            label: clean.label,
            time: clean.time,
            enabled: clean.enabled,
            repeatType: clean.repeatType,
            updatedAt: serverTimestamp(),
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.WRITE, `users/${user.uid}/reminders/${clean.id}`);
        }
      }
    },
    [user]
  );

  const deleteReminder = useCallback(
    async (id: string) => {
      setState((prev) => ({
        ...prev,
        reminders: prev.reminders.filter((r) => r.id !== id),
      }));
      if (user && navigator.onLine) {
        try {
          await deleteDoc(doc(db, 'users', user.uid, 'reminders', id));
        } catch (error) {
          handleFirestoreError(error, OperationType.DELETE, `users/${user.uid}/reminders/${id}`);
        }
      }
    },
    [user]
  );

  const signInWithGoogle = useCallback(async () => {
    setSyncError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      const code = (error as { code?: string })?.code;
      if (code === 'auth/popup-blocked' || code === 'auth/operation-not-supported-in-this-environment') {
        try {
          await signInWithRedirect(auth, googleProvider);
          return;
        } catch (redirectError) {
          setSyncError(redirectError instanceof Error ? redirectError.message : 'Sign-in cancelled');
          return;
        }
      }
      setSyncError(error instanceof Error ? error.message : 'Sign-in cancelled');
    }
  }, []);

  const signOutUser = useCallback(async () => {
    await signOut(auth);
  }, []);

  const todayKey = getTodayKey();
  const todayCount = state.dailyLogs[todayKey]?.count || 0;

  return {
    state,
    todayCount,
    sessionCount,
    roundJustCompleted,
    user,
    authReady,
    isSyncing,
    lastSyncedAt,
    syncError,
    activeReminderToast,
    dismissReminderToast: () => setActiveReminderToast(null),
    incrementIstighfar,
    resetSession,
    updatePreferences,
    addOrUpdateReminder,
    deleteReminder,
    signInWithGoogle,
    signOutUser,
    syncNow: () => (user ? syncWithCloud(user) : Promise.resolve()),
  };
}
