import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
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
  writeBatch,
} from 'firebase/firestore';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../firebase';
import type {
  AvatarMode,
  ChallengeItem,
  CustomPackage,
  DailyLogRecord,
  MoodKind,
  UserPreferences,
} from '../types/wellness';
import { buildDefaultChallenges, DEFAULT_PREFERENCES } from '../utils/challengePresets';
import {
  extractAvatarAccentHex,
  getTimeOfDayBand,
  isLateNightHour,
  playCompletionChime,
} from '../utils/studioEffects';
import {
  applyCustomPackage,
  buildBackupPayload,
  calculateDailySummary,
  calculateStreak,
  getLocalDateKey,
  incrementProgress,
  moveChallengeByDrag,
  parseBackupPayload,
  reorderChallenges,
  sanitizePreferences,
  VALID_PALETTES,
  validateAndBuildChallenge,
  validateAndBuildPackage,
  validateAndUpdateChallenge,
  type NewChallengeDraft,
} from '../utils/wellnessLogic';

const STORAGE_KEY = 'nafas_wellness_v2';

interface StoredSnapshot {
  preferences: UserPreferences;
  challenges: ChallengeItem[];
  packages: CustomPackage[];
  logsByDate: Record<string, DailyLogRecord>;
  customAvatarDataUrl: string | null;
}

interface UndoSnapshot {
  challengeId: string;
  previousValue: number;
}

function loadLocalSnapshot(): StoredSnapshot {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        preferences: DEFAULT_PREFERENCES,
        challenges: buildDefaultChallenges('local'),
        packages: [],
        logsByDate: {},
        customAvatarDataUrl: null,
      };
    }
    const parsed = JSON.parse(raw) as Partial<StoredSnapshot>;
    return {
      preferences: sanitizePreferences({ ...DEFAULT_PREFERENCES, ...(parsed.preferences ?? {}) }),
      challenges:
        Array.isArray(parsed.challenges) && parsed.challenges.length > 0
          ? parsed.challenges
          : buildDefaultChallenges('local'),
      packages: Array.isArray(parsed.packages) ? parsed.packages : [],
      logsByDate: parsed.logsByDate && typeof parsed.logsByDate === 'object' ? parsed.logsByDate : {},
      customAvatarDataUrl:
        typeof parsed.customAvatarDataUrl === 'string' ? parsed.customAvatarDataUrl : null,
    };
  } catch {
    return {
      preferences: DEFAULT_PREFERENCES,
      challenges: buildDefaultChallenges('local'),
      packages: [],
      logsByDate: {},
      customAvatarDataUrl: null,
    };
  }
}

function saveLocalSnapshot(snapshot: StoredSnapshot): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
  } catch {
    // Ignore storage quota issues in restricted modes
  }
}

function queryLimitCollection(
  uid: string,
  sub: 'challenges' | 'dailyLogs' | 'packages',
  max: number
) {
  return query(collection(db, 'users', uid, sub), where('ownerId', '==', uid), limit(max));
}

export function useWellnessStore() {
  const initial = useMemo(() => loadLocalSnapshot(), []);
  const [preferences, setPreferences] = useState<UserPreferences>(initial.preferences);
  const [challenges, setChallenges] = useState<ChallengeItem[]>(initial.challenges);
  const [packages, setPackages] = useState<CustomPackage[]>(initial.packages);
  const [logsByDate, setLogsByDate] = useState<Record<string, DailyLogRecord>>(initial.logsByDate);
  const [customAvatarDataUrl, setCustomAvatarDataUrl] = useState<string | null>(
    initial.customAvatarDataUrl
  );
  const [avatarAccentHex, setAvatarAccentHex] = useState<string | null>(null);
  const [undoState, setUndoState] = useState<UndoSnapshot | null>(null);
  const undoTimerRef = useRef<number | null>(null);

  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const todayKey = getLocalDateKey();
  const isLateNight = isLateNightHour(new Date().getHours());

  useEffect(() => {
    const root = document.documentElement;
    if (preferences.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.dir = preferences.language === 'fa' ? 'rtl' : 'ltr';
    root.lang = preferences.language;
    root.dataset.palette = preferences.palette;
    const hour = new Date().getHours();
    root.dataset.time = getTimeOfDayBand(hour);
    root.dataset.night = isLateNightHour(hour) ? 'true' : 'false';
    root.dataset.outdoor = preferences.outdoorMode ? 'true' : 'false';
  }, [preferences.theme, preferences.language, preferences.palette, preferences.outdoorMode]);

  useEffect(() => {
    saveLocalSnapshot({ preferences, challenges, packages, logsByDate, customAvatarDataUrl });
  }, [preferences, challenges, packages, logsByDate, customAvatarDataUrl]);

  useEffect(() => {
    const activeSrc =
      preferences.avatarMode === 'custom' && customAvatarDataUrl
        ? customAvatarDataUrl
        : preferences.avatarMode === 'google' && user?.photoURL
        ? user.photoURL
        : null;
    if (!activeSrc) {
      setAvatarAccentHex(null);
      return;
    }
    let cancelled = false;
    void extractAvatarAccentHex(activeSrc).then((hex) => {
      if (!cancelled) setAvatarAccentHex(hex);
    });
    return () => {
      cancelled = true;
    };
  }, [preferences.avatarMode, customAvatarDataUrl, user?.photoURL]);

  const ensureCloudProfile = useCallback(
    async (uid: string, prefs: UserPreferences) => {
      const clean = sanitizePreferences(prefs);
      const userRef = doc(db, 'users', uid);
      try {
        const snap = await getDoc(userRef);
        if (!snap.exists()) {
          await setDoc(userRef, {
            uid,
            ...clean,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `users/${uid}`);
      }
    },
    []
  );

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);

      if (!nextUser) return;
      const uid = nextUser.uid;
      setSyncing(true);
      try {
        const userRef = doc(db, 'users', uid);
        const profileSnap = await getDoc(userRef);

        if (profileSnap.exists()) {
          const data = profileSnap.data();
          const cloudPalette = VALID_PALETTES.includes(data.palette) ? data.palette : 'bloom';
          const cloudPrefs = sanitizePreferences({
            displayName: String(data.displayName ?? DEFAULT_PREFERENCES.displayName),
            subtitle: String(data.subtitle ?? DEFAULT_PREFERENCES.subtitle),
            loveNote: String(data.loveNote ?? DEFAULT_PREFERENCES.loveNote),
            avatarMode:
              data.avatarMode === 'google' || data.avatarMode === 'custom'
                ? data.avatarMode
                : nextUser.photoURL
                ? 'google'
                : 'none',
            theme: data.theme === 'dark' ? 'dark' : 'light',
            palette: cloudPalette,
            language: data.language === 'en' ? 'en' : 'fa',
            reminderEnabled: Boolean(data.reminderEnabled),
            reminderTime: String(data.reminderTime ?? DEFAULT_PREFERENCES.reminderTime),
            activePackageId: String(data.activePackageId ?? ''),
            outdoorMode: Boolean(data.outdoorMode),
            cardLayout: data.cardLayout === 'compact' ? 'compact' : 'grid',
          });
          setPreferences(cloudPrefs);

          const chSnap = await getDocs(queryLimitCollection(uid, 'challenges', 30));
          if (!chSnap.empty) {
            const loadedChallenges: ChallengeItem[] = chSnap.docs
              .map((d) => {
                const c = d.data();
                return {
                  id: d.id,
                  ownerId: uid,
                  titleFa: String(c.titleFa ?? ''),
                  titleEn: String(c.titleEn ?? ''),
                  icon: String(c.icon ?? 'squats'),
                  tint: c.tint,
                  mode: c.mode === 'seconds' ? 'seconds' : 'reps',
                  target: Number(c.target ?? 10),
                  step: Number(c.step ?? 5),
                  setsCount: Number(c.setsCount ?? 0),
                  enabled: Boolean(c.enabled),
                  sortOrder: Number(c.sortOrder ?? 0),
                } as ChallengeItem;
              })
              .sort((a, b) => a.sortOrder - b.sortOrder);
            setChallenges(loadedChallenges);
          }

          const pkgSnap = await getDocs(queryLimitCollection(uid, 'packages', 30));
          if (!pkgSnap.empty) {
            const loadedPkgs: CustomPackage[] = pkgSnap.docs.map((d) => {
              const p = d.data();
              return {
                id: d.id,
                ownerId: uid,
                name: String(p.name ?? ''),
                challengeIds: Array.isArray(p.challengeIds) ? p.challengeIds.map(String) : [],
              };
            });
            setPackages(loadedPkgs);
          }

          const logSnap = await getDocs(queryLimitCollection(uid, 'dailyLogs', 60));
          if (!logSnap.empty) {
            const loadedLogs: Record<string, DailyLogRecord> = {};
            for (const d of logSnap.docs) {
              const l = d.data();
              loadedLogs[d.id] = {
                ownerId: uid,
                dateKey: d.id,
                progressMap: (l.progressMap as Record<string, number>) ?? {},
                completedIds: Array.isArray(l.completedIds) ? l.completedIds.map(String) : [],
                mood: String(l.mood ?? ''),
                isRestDay: Boolean(l.isRestDay),
                notesMap:
                  l.notesMap && typeof l.notesMap === 'object'
                    ? (l.notesMap as Record<string, string>)
                    : {},
              };
            }
            setLogsByDate((prev) => ({ ...prev, ...loadedLogs }));
          }
        } else {
          const initialAvatarMode: AvatarMode =
            preferences.avatarMode === 'custom' && customAvatarDataUrl
              ? 'custom'
              : nextUser.photoURL
              ? 'google'
              : 'none';
          const clean = sanitizePreferences({ ...preferences, avatarMode: initialAvatarMode });
          setPreferences(clean);
          await setDoc(userRef, {
            uid,
            ...clean,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          const batch = writeBatch(db);
          challenges.slice(0, 30).forEach((ch, idx) => {
            batch.set(doc(db, 'users', uid, 'challenges', ch.id), {
              ownerId: uid,
              titleFa: ch.titleFa.slice(0, 60),
              titleEn: ch.titleEn.slice(0, 60),
              icon: ch.icon,
              tint: ch.tint,
              mode: ch.mode,
              target: ch.target,
              step: ch.step,
              setsCount: ch.setsCount ?? 0,
              enabled: ch.enabled,
              sortOrder: idx,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          });
          packages.slice(0, 30).forEach((pkg) => {
            batch.set(doc(db, 'users', uid, 'packages', pkg.id), {
              ownerId: uid,
              name: pkg.name.slice(0, 60),
              challengeIds: pkg.challengeIds.slice(0, 30),
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          });
          await batch.commit();
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.GET, `users/${uid}`);
      } finally {
        setSyncing(false);
      }
    });
    return unsubscribe;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const todayLog: DailyLogRecord = useMemo(() => {
    return (
      logsByDate[todayKey] ?? {
        ownerId: user?.uid ?? 'local',
        dateKey: todayKey,
        progressMap: {},
        completedIds: [],
        mood: '',
        isRestDay: false,
        notesMap: {},
      }
    );
  }, [logsByDate, todayKey, user?.uid]);

  const activeChallenges = useMemo(
    () => [...challenges].filter((c) => c.enabled).sort((a, b) => a.sortOrder - b.sortOrder),
    [challenges]
  );

  const summary = useMemo(
    () => calculateDailySummary(challenges, todayLog),
    [challenges, todayLog]
  );

  const streak = useMemo(
    () =>
      calculateStreak(
        logsByDate,
        activeChallenges.map((c) => c.id),
        todayKey
      ),
    [logsByDate, activeChallenges, todayKey]
  );

  const syncTodayLogToCloud = useCallback(
    async (nextLog: DailyLogRecord) => {
      if (!user) return;
      const uid = user.uid;
      await ensureCloudProfile(uid, preferences);
      const logRef = doc(db, 'users', uid, 'dailyLogs', nextLog.dateKey);
      try {
        const snap = await getDoc(logRef);
        const safeCompleted = nextLog.completedIds.slice(0, 30);
        const safeNotes = nextLog.notesMap ?? {};
        if (snap.exists()) {
          await setDoc(
            logRef,
            {
              ownerId: uid,
              dateKey: nextLog.dateKey,
              progressMap: nextLog.progressMap,
              completedIds: safeCompleted,
              mood: nextLog.mood.slice(0, 24),
              isRestDay: Boolean(nextLog.isRestDay),
              notesMap: safeNotes,
              createdAt: snap.data().createdAt,
              updatedAt: serverTimestamp(),
            },
            { merge: false }
          );
        } else {
          await setDoc(logRef, {
            ownerId: uid,
            dateKey: nextLog.dateKey,
            progressMap: nextLog.progressMap,
            completedIds: safeCompleted,
            mood: nextLog.mood.slice(0, 24),
            isRestDay: Boolean(nextLog.isRestDay),
            notesMap: safeNotes,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `users/${uid}/dailyLogs/${nextLog.dateKey}`);
      }
    },
    [user, preferences, ensureCloudProfile]
  );

  const updatePreferences = useCallback(
    async (patch: Partial<UserPreferences>) => {
      const next = sanitizePreferences({ ...preferences, ...patch });
      setPreferences(next);
      if (!user) return;
      const uid = user.uid;
      const userRef = doc(db, 'users', uid);
      try {
        const snap = await getDoc(userRef);
        if (snap.exists()) {
          await setDoc(
            userRef,
            {
              uid,
              ...next,
              createdAt: snap.data().createdAt,
              updatedAt: serverTimestamp(),
            },
            { merge: false }
          );
        } else {
          await setDoc(userRef, {
            uid,
            ...next,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `users/${uid}`);
      }
    },
    [preferences, user]
  );

  const setCustomAvatar = useCallback(
    async (dataUrl: string | null) => {
      setCustomAvatarDataUrl(dataUrl);
      await updatePreferences({ avatarMode: dataUrl ? 'custom' : 'none' });
    },
    [updatePreferences]
  );

  const useGmailAvatar = useCallback(async () => {
    if (!user?.photoURL) return;
    await updatePreferences({ avatarMode: 'google' });
  }, [user?.photoURL, updatePreferences]);

  const removeAvatar = useCallback(async () => {
    setCustomAvatarDataUrl(null);
    await updatePreferences({ avatarMode: 'none' });
  }, [updatePreferences]);

  const pushUndoSnapshot = useCallback((challengeId: string, previousValue: number) => {
    if (undoTimerRef.current) {
      window.clearTimeout(undoTimerRef.current);
    }
    setUndoState({ challengeId, previousValue });
    undoTimerRef.current = window.setTimeout(() => {
      setUndoState(null);
      undoTimerRef.current = null;
    }, 5000);
  }, []);

  const setChallengeProgress = useCallback(
    (
      challengeId: string,
      nextValue: number,
      options?: { recordUndo?: boolean; playSound?: boolean }
    ) => {
      const item = challenges.find((c) => c.id === challengeId);
      if (!item) return;

      const previousValue = todayLog.progressMap[challengeId] ?? 0;
      const clamped = Math.max(0, Math.min(item.target, Math.round(nextValue)));
      if (clamped === previousValue) return;

      if (options?.recordUndo !== false) {
        pushUndoSnapshot(challengeId, previousValue);
      }

      const wasDone = previousValue >= item.target || todayLog.completedIds.includes(challengeId);
      const isDone = clamped >= item.target;
      if (!wasDone && isDone && options?.playSound !== false) {
        playCompletionChime();
      }

      const nextProgressMap = { ...todayLog.progressMap, [challengeId]: clamped };
      const nextCompleted = isDone
        ? Array.from(new Set([...todayLog.completedIds, challengeId]))
        : todayLog.completedIds.filter((id) => id !== challengeId);

      const nextLog: DailyLogRecord = {
        ...todayLog,
        ownerId: user?.uid ?? 'local',
        progressMap: nextProgressMap,
        completedIds: nextCompleted,
      };
      setLogsByDate((prev) => ({ ...prev, [todayKey]: nextLog }));
      void syncTodayLogToCloud(nextLog);
    },
    [challenges, todayLog, todayKey, user?.uid, syncTodayLogToCloud, pushUndoSnapshot]
  );

  const completeAllChallenges = useCallback(() => {
    if (activeChallenges.length === 0) return;
    const nextProgressMap = { ...todayLog.progressMap };
    const nextCompletedSet = new Set(todayLog.completedIds);
    for (const ch of activeChallenges) {
      nextProgressMap[ch.id] = ch.target;
      nextCompletedSet.add(ch.id);
    }
    playCompletionChime();
    const nextLog: DailyLogRecord = {
      ...todayLog,
      ownerId: user?.uid ?? 'local',
      progressMap: nextProgressMap,
      completedIds: Array.from(nextCompletedSet),
    };
    setLogsByDate((prev) => ({ ...prev, [todayKey]: nextLog }));
    void syncTodayLogToCloud(nextLog);
  }, [activeChallenges, todayLog, todayKey, user?.uid, syncTodayLogToCloud]);

  const setChallengeNote = useCallback(
    (challengeId: string, note: string) => {
      const cleanNote = note.slice(0, 140);
      const nextNotesMap = { ...(todayLog.notesMap ?? {}) };
      if (cleanNote.trim()) {
        nextNotesMap[challengeId] = cleanNote;
      } else {
        delete nextNotesMap[challengeId];
      }
      const nextLog: DailyLogRecord = {
        ...todayLog,
        ownerId: user?.uid ?? 'local',
        notesMap: nextNotesMap,
      };
      setLogsByDate((prev) => ({ ...prev, [todayKey]: nextLog }));
      void syncTodayLogToCloud(nextLog);
    },
    [todayLog, todayKey, user?.uid, syncTodayLogToCloud]
  );

  const undoLastProgress = useCallback(() => {
    if (!undoState) return;
    if (undoTimerRef.current) {
      window.clearTimeout(undoTimerRef.current);
      undoTimerRef.current = null;
    }
    const { challengeId, previousValue } = undoState;
    setUndoState(null);
    setChallengeProgress(challengeId, previousValue, { recordUndo: false, playSound: false });
  }, [undoState, setChallengeProgress]);

  const stepChallenge = useCallback(
    (challengeId: string, delta?: number) => {
      const item = challenges.find((c) => c.id === challengeId);
      if (!item) return;
      const current = todayLog.progressMap[challengeId] ?? 0;
      const { nextValue } = incrementProgress(current, item, delta ?? item.step);
      setChallengeProgress(challengeId, nextValue);
    },
    [challenges, todayLog.progressMap, setChallengeProgress]
  );

  const toggleChallengeComplete = useCallback(
    (challengeId: string) => {
      const item = challenges.find((c) => c.id === challengeId);
      if (!item) return;
      const current = todayLog.progressMap[challengeId] ?? 0;
      const isDone = current >= item.target || todayLog.completedIds.includes(challengeId);
      setChallengeProgress(challengeId, isDone ? 0 : item.target);
    },
    [challenges, todayLog, setChallengeProgress]
  );

  const setTodayMood = useCallback(
    (mood: MoodKind) => {
      const nextMood = todayLog.mood === mood ? '' : mood;
      const nextLog: DailyLogRecord = {
        ...todayLog,
        ownerId: user?.uid ?? 'local',
        mood: nextMood,
      };
      setLogsByDate((prev) => ({ ...prev, [todayKey]: nextLog }));
      void syncTodayLogToCloud(nextLog);
    },
    [todayLog, todayKey, user?.uid, syncTodayLogToCloud]
  );

  const toggleRestDay = useCallback(() => {
    const nextLog: DailyLogRecord = {
      ...todayLog,
      ownerId: user?.uid ?? 'local',
      isRestDay: !todayLog.isRestDay,
    };
    setLogsByDate((prev) => ({ ...prev, [todayKey]: nextLog }));
    void syncTodayLogToCloud(nextLog);
  }, [todayLog, todayKey, user?.uid, syncTodayLogToCloud]);

  const syncChallengesOrderToCloud = useCallback(
    async (ordered: ChallengeItem[]) => {
      if (!user) return;
      const uid = user.uid;
      try {
        const batch = writeBatch(db);
        for (const ch of ordered) {
          const ref = doc(db, 'users', uid, 'challenges', ch.id);
          const snap = await getDoc(ref);
          if (snap.exists()) {
            batch.set(ref, {
              ownerId: uid,
              titleFa: ch.titleFa,
              titleEn: ch.titleEn,
              icon: ch.icon,
              tint: ch.tint,
              mode: ch.mode,
              target: ch.target,
              step: ch.step,
              setsCount: ch.setsCount ?? 0,
              enabled: ch.enabled,
              sortOrder: ch.sortOrder,
              createdAt: snap.data().createdAt,
              updatedAt: serverTimestamp(),
            });
          }
        }
        await batch.commit();
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `users/${uid}/challenges`);
      }
    },
    [user]
  );

  const reorderChallengeItem = useCallback(
    async (challengeId: string, direction: 'up' | 'down') => {
      const next = reorderChallenges(challenges, challengeId, direction);
      setChallenges(next);
      await syncChallengesOrderToCloud(next);
    },
    [challenges, syncChallengesOrderToCloud]
  );

  const moveChallengeItem = useCallback(
    async (fromId: string, toId: string) => {
      const next = moveChallengeByDrag(challenges, fromId, toId);
      setChallenges(next);
      await syncChallengesOrderToCloud(next);
    },
    [challenges, syncChallengesOrderToCloud]
  );

  const toggleChallengeEnabled = useCallback(
    async (challengeId: string) => {
      const targetItem = challenges.find((c) => c.id === challengeId);
      if (!targetItem) return;
      const updated: ChallengeItem = { ...targetItem, enabled: !targetItem.enabled };
      setChallenges((prev) => prev.map((c) => (c.id === challengeId ? updated : c)));

      if (!user) return;
      const uid = user.uid;
      const ref = doc(db, 'users', uid, 'challenges', challengeId);
      try {
        const snap = await getDoc(ref);
        if (snap.exists()) {
          await setDoc(ref, {
            ownerId: uid,
            titleFa: updated.titleFa,
            titleEn: updated.titleEn,
            icon: updated.icon,
            tint: updated.tint,
            mode: updated.mode,
            target: updated.target,
            step: updated.step,
            setsCount: updated.setsCount ?? 0,
            enabled: updated.enabled,
            sortOrder: updated.sortOrder,
            createdAt: snap.data().createdAt,
            updatedAt: serverTimestamp(),
          });
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `users/${uid}/challenges/${challengeId}`);
      }
    },
    [challenges, user]
  );

  const addCustomChallenge = useCallback(
    async (draft: NewChallengeDraft): Promise<{ valid: boolean; error?: string }> => {
      const built = validateAndBuildChallenge(
        draft,
        user?.uid ?? 'local',
        challenges.length
      );
      if (!built.valid || !built.item) {
        return { valid: false, error: built.error };
      }
      const newItem = built.item;
      setChallenges((prev) => [...prev, newItem]);

      if (user) {
        const uid = user.uid;
        await ensureCloudProfile(uid, preferences);
        try {
          await setDoc(doc(db, 'users', uid, 'challenges', newItem.id), {
            ownerId: uid,
            titleFa: newItem.titleFa,
            titleEn: newItem.titleEn,
            icon: newItem.icon,
            tint: newItem.tint,
            mode: newItem.mode,
            target: newItem.target,
            step: newItem.step,
            setsCount: newItem.setsCount ?? 0,
            enabled: newItem.enabled,
            sortOrder: newItem.sortOrder,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, `users/${uid}/challenges/${newItem.id}`);
        }
      }
      return { valid: true };
    },
    [challenges.length, user, preferences, ensureCloudProfile]
  );

  const updateChallengeItem = useCallback(
    async (
      challengeId: string,
      draft: NewChallengeDraft
    ): Promise<{ valid: boolean; error?: string }> => {
      const targetItem = challenges.find((c) => c.id === challengeId);
      if (!targetItem) return { valid: false, error: 'not_found' };
      const built = validateAndUpdateChallenge(targetItem, draft);
      if (!built.valid || !built.item) {
        return { valid: false, error: built.error };
      }
      const updated = built.item;
      setChallenges((prev) => prev.map((c) => (c.id === challengeId ? updated : c)));

      if (user) {
        const uid = user.uid;
        const ref = doc(db, 'users', uid, 'challenges', challengeId);
        try {
          const snap = await getDoc(ref);
          if (snap.exists()) {
            await setDoc(ref, {
              ownerId: uid,
              titleFa: updated.titleFa,
              titleEn: updated.titleEn,
              icon: updated.icon,
              tint: updated.tint,
              mode: updated.mode,
              target: updated.target,
              step: updated.step,
              setsCount: updated.setsCount ?? 0,
              enabled: updated.enabled,
              sortOrder: updated.sortOrder,
              createdAt: snap.data().createdAt,
              updatedAt: serverTimestamp(),
            });
          }
        } catch (error) {
          handleFirestoreError(error, OperationType.UPDATE, `users/${uid}/challenges/${challengeId}`);
        }
      }
      return { valid: true };
    },
    [challenges, user]
  );

  const applyOverloadUpgrade = useCallback(
    async (challengeId: string, nextTarget: number) => {
      const targetItem = challenges.find((c) => c.id === challengeId);
      if (!targetItem) return;
      await updateChallengeItem(challengeId, {
        titleFa: targetItem.titleFa,
        titleEn: targetItem.titleEn,
        icon: targetItem.icon,
        tint: targetItem.tint,
        mode: targetItem.mode,
        target: nextTarget,
        step: targetItem.step,
        setsCount: targetItem.setsCount,
      });
    },
    [challenges, updateChallengeItem]
  );

  const deleteChallengeItem = useCallback(
    async (challengeId: string) => {
      setChallenges((prev) => prev.filter((c) => c.id !== challengeId));
      setPackages((prev) =>
        prev.map((pkg) => ({
          ...pkg,
          challengeIds: pkg.challengeIds.filter((id) => id !== challengeId),
        }))
      );
      if (!user) return;
      const uid = user.uid;
      try {
        await deleteDoc(doc(db, 'users', uid, 'challenges', challengeId));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `users/${uid}/challenges/${challengeId}`);
      }
    },
    [user]
  );

  const createCustomPackage = useCallback(
    async (name: string, challengeIds: string[]): Promise<{ valid: boolean; error?: string }> => {
      const built = validateAndBuildPackage(name, challengeIds, user?.uid ?? 'local');
      if (!built.valid || !built.pkg) {
        return { valid: false, error: built.error };
      }
      const newPkg = built.pkg;
      setPackages((prev) => [...prev, newPkg]);
      const nextChallenges = applyCustomPackage(challenges, newPkg);
      setChallenges(nextChallenges);
      await updatePreferences({ activePackageId: newPkg.id });

      if (user) {
        const uid = user.uid;
        await ensureCloudProfile(uid, { ...preferences, activePackageId: newPkg.id });
        try {
          await setDoc(doc(db, 'users', uid, 'packages', newPkg.id), {
            ownerId: uid,
            name: newPkg.name,
            challengeIds: newPkg.challengeIds,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, `users/${uid}/packages/${newPkg.id}`);
        }
      }
      return { valid: true };
    },
    [user, challenges, preferences, updatePreferences, ensureCloudProfile]
  );

  const applyPackage = useCallback(
    async (packageId: string) => {
      const targetPkg = packages.find((p) => p.id === packageId);
      if (!targetPkg) return;
      const nextChallenges = applyCustomPackage(challenges, targetPkg);
      setChallenges(nextChallenges);
      await updatePreferences({ activePackageId: targetPkg.id });
      await syncChallengesOrderToCloud(nextChallenges);
    },
    [packages, challenges, updatePreferences, syncChallengesOrderToCloud]
  );

  const deleteCustomPackage = useCallback(
    async (packageId: string) => {
      setPackages((prev) => prev.filter((p) => p.id !== packageId));
      if (preferences.activePackageId === packageId) {
        await updatePreferences({ activePackageId: '' });
      }
      if (!user) return;
      const uid = user.uid;
      try {
        await deleteDoc(doc(db, 'users', uid, 'packages', packageId));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `users/${uid}/packages/${packageId}`);
      }
    },
    [preferences.activePackageId, user, updatePreferences]
  );

  const exportBackupJson = useCallback((): string => {
    return buildBackupPayload({ preferences, challenges, packages, logsByDate });
  }, [preferences, challenges, packages, logsByDate]);

  const importBackupJson = useCallback((rawJson: string): { valid: boolean; error?: string } => {
    const parsed = parseBackupPayload(rawJson);
    if (!parsed.valid || !parsed.data) {
      return { valid: false, error: parsed.error };
    }
    setPreferences(parsed.data.preferences);
    setChallenges(parsed.data.challenges);
    setPackages(parsed.data.packages);
    setLogsByDate(parsed.data.logsByDate);
    return { valid: true };
  }, []);

  const connectGoogle = useCallback(async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Sign-in cancelled');
    }
  }, []);

  const disconnectGoogle = useCallback(async () => {
    setAuthError(null);
    await signOut(auth);
  }, []);

  return {
    preferences,
    challenges,
    activeChallenges,
    packages,
    todayLog,
    logsByDate,
    todayKey,
    isLateNight,
    summary,
    streak,
    authReady,
    user,
    customAvatarDataUrl,
    avatarAccentHex,
    undoAvailable: Boolean(undoState),
    syncing,
    authError,
    updatePreferences,
    setCustomAvatar,
    useGmailAvatar,
    removeAvatar,
    setChallengeProgress,
    completeAllChallenges,
    setChallengeNote,
    applyOverloadUpgrade,
    undoLastProgress,
    stepChallenge,
    toggleChallengeComplete,
    setTodayMood,
    toggleRestDay,
    reorderChallengeItem,
    moveChallengeItem,
    toggleChallengeEnabled,
    addCustomChallenge,
    updateChallengeItem,
    deleteChallengeItem,
    createCustomPackage,
    applyPackage,
    deleteCustomPackage,
    exportBackupJson,
    importBackupJson,
    connectGoogle,
    disconnectGoogle,
  };
}
