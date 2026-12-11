import type {
  ChallengeItem,
  CustomPackage,
  DailyLogRecord,
  DuotoneIconId,
  LanguageCode,
  StudioPalette,
  TintId,
  UserPreferences,
} from '../types/wellness';
import { DEFAULT_PREFERENCES } from './challengePresets';
import { DUOTONE_ICON_CATALOG } from './iconCatalog';
import { toPersianDigits } from './numberFormat';

export const VALID_ICONS: Set<string> = new Set(DUOTONE_ICON_CATALOG.map((i) => i.id));
export const VALID_TINTS: TintId[] = ['sage', 'blush', 'lavender', 'amber', 'sky', 'rose'];
export const VALID_PALETTES: StudioPalette[] = [
  'bloom',
  'sage-studio',
  'lavender-calm',
  'coral-sunset',
  'ice-mint',
];

export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function dateKeyToDate(dateKey: string): Date {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1, 12, 0, 0);
}

export function getTimeGreeting(hour: number, lang: LanguageCode): string {
  if (lang === 'fa') {
    if (hour >= 5 && hour < 12) return 'صبح بخیر';
    if (hour >= 12 && hour < 17) return 'ظهر بخیر';
    if (hour >= 17 && hour < 21) return 'عصر بخیر';
    return 'شب آرام بخیر';
  }
  if (hour >= 5 && hour < 12) return 'Good Morning';
  if (hour >= 12 && hour < 17) return 'Good Afternoon';
  if (hour >= 17 && hour < 21) return 'Good Evening';
  return 'Peaceful Night';
}

export function getJalaliParts(dateKey: string): {
  year: number;
  month: number;
  day: number;
  monthName: string;
} {
  const dt = dateKeyToDate(dateKey);
  try {
    const parts = new Intl.DateTimeFormat('en-u-ca-persian', {
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
    }).formatToParts(dt);
    const year = Number(parts.find((p) => p.type === 'year')?.value ?? 1405);
    const month = Number(parts.find((p) => p.type === 'month')?.value ?? 1);
    const day = Number(parts.find((p) => p.type === 'day')?.value ?? 1);
    const monthName = new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
      month: 'long',
    }).format(dt);
    return { year, month, day, monthName };
  } catch {
    return {
      year: dt.getFullYear(),
      month: dt.getMonth() + 1,
      day: dt.getDate(),
      monthName: '',
    };
  }
}

const PERSIAN_WEEKDAY_INITIALS = ['ی', 'د', 'س', 'چ', 'پ', 'ج', 'ش'] as const;
const ENGLISH_WEEKDAY_INITIALS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'] as const;

export function getShortDayChipLabel(
  dateKey: string,
  lang: LanguageCode
): { weekday: string; dayNum: string } {
  const dt = dateKeyToDate(dateKey);
  const dow = dt.getDay();
  if (lang === 'fa') {
    const { day } = getJalaliParts(dateKey);
    return {
      weekday: PERSIAN_WEEKDAY_INITIALS[dow] ?? 'ش',
      dayNum: toPersianDigits(day),
    };
  }
  return {
    weekday: ENGLISH_WEEKDAY_INITIALS[dow] ?? 'Mo',
    dayNum: String(dt.getDate()),
  };
}

export function formatReadableDate(dateKey: string, lang: LanguageCode): string {
  const dt = dateKeyToDate(dateKey);
  try {
    if (lang === 'fa') {
      return toPersianDigits(
        new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
          weekday: 'long',
          day: 'numeric',
          month: 'long',
        }).format(dt)
      );
    }
    return new Intl.DateTimeFormat('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    }).format(dt);
  } catch {
    return lang === 'fa' ? toPersianDigits(dateKey) : dateKey;
  }
}

export interface CalendarMonthGrid {
  monthLabel: string;
  weekdays: string[];
  leadingBlanks: number;
  days: Array<{ dateKey: string; dayNum: number; isToday: boolean; isFuture: boolean }>;
}

export function getCalendarMonthGrid(todayKey: string, lang: LanguageCode): CalendarMonthGrid {
  if (lang === 'fa') {
    const target = getJalaliParts(todayKey);
    const weekdays = ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'];
    const matched: Array<{ dateKey: string; dayNum: number; isToday: boolean; isFuture: boolean }> =
      [];

    for (let offset = -33; offset <= 33; offset++) {
      const dk = shiftDateKey(todayKey, offset);
      const parts = getJalaliParts(dk);
      if (parts.year === target.year && parts.month === target.month) {
        matched.push({
          dateKey: dk,
          dayNum: parts.day,
          isToday: dk === todayKey,
          isFuture: dk > todayKey,
        });
      }
    }
    matched.sort((a, b) => a.dayNum - b.dayNum);
    const firstDate = matched[0] ? dateKeyToDate(matched[0].dateKey) : dateKeyToDate(todayKey);
    const leadingBlanks = (firstDate.getDay() + 1) % 7; // Saturday = 0
    return {
      monthLabel: `${target.monthName} ${toPersianDigits(target.year)}`,
      weekdays,
      leadingBlanks,
      days: matched,
    };
  }

  const [y, m] = todayKey.split('-').map(Number);
  const daysInMonth = new Date(y, m, 0).getDate();
  const days: Array<{ dateKey: string; dayNum: number; isToday: boolean; isFuture: boolean }> = [];
  for (let d = 1; d <= daysInMonth; d++) {
    const dk = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    days.push({
      dateKey: dk,
      dayNum: d,
      isToday: dk === todayKey,
      isFuture: dk > todayKey,
    });
  }
  const firstDate = new Date(y, m - 1, 1);
  const monthLabel = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric',
  }).format(firstDate);
  return {
    monthLabel,
    weekdays: ['S', 'M', 'T', 'W', 'T', 'F', 'S'],
    leadingBlanks: firstDate.getDay(),
    days,
  };
}

export function calculateChallengeProgress(
  item: Pick<ChallengeItem, 'target'>,
  currentValue: number
): { percent: number; isDone: boolean } {
  const safeTarget = Math.max(1, item.target);
  const safeValue = Math.max(0, currentValue);
  const percent = Math.min(100, Math.round((safeValue / safeTarget) * 100));
  return {
    percent,
    isDone: safeValue >= safeTarget,
  };
}

export function calculateChallengeSets(
  item: Pick<ChallengeItem, 'target' | 'setsCount'>,
  currentValue: number
): { setsCount: number; perSet: number; completedSets: number } {
  const setsCount =
    item.setsCount && item.setsCount > 1 ? Math.min(12, Math.round(item.setsCount)) : 0;
  if (!setsCount) {
    return { setsCount: 0, perSet: item.target, completedSets: 0 };
  }
  const perSet = Math.max(1, Math.ceil(item.target / setsCount));
  const completedSets =
    currentValue >= item.target ? setsCount : Math.min(setsCount, Math.floor(currentValue / perSet));
  return { setsCount, perSet, completedSets };
}

export function calculateDailySummary(
  challenges: ChallengeItem[],
  log: Pick<DailyLogRecord, 'progressMap' | 'completedIds'>
): {
  totalEnabled: number;
  completedCount: number;
  overallPercent: number;
  isAllDone: boolean;
} {
  const enabled = challenges.filter((c) => c.enabled);
  if (enabled.length === 0) {
    return {
      totalEnabled: 0,
      completedCount: 0,
      overallPercent: 0,
      isAllDone: false,
    };
  }

  let sumPercent = 0;
  let completedCount = 0;

  for (const item of enabled) {
    const val = log.progressMap[item.id] ?? 0;
    const { percent, isDone } = calculateChallengeProgress(item, val);
    const markedDone = isDone || log.completedIds.includes(item.id);
    if (markedDone) {
      completedCount += 1;
      sumPercent += 100;
    } else {
      sumPercent += percent;
    }
  }

  const overallPercent = Math.round(sumPercent / enabled.length);
  return {
    totalEnabled: enabled.length,
    completedCount,
    overallPercent,
    isAllDone: completedCount === enabled.length,
  };
}

export function calculatePackageCompletion(
  pkg: CustomPackage,
  challenges: ChallengeItem[],
  log: Pick<DailyLogRecord, 'progressMap' | 'completedIds'>
): { done: number; total: number; percent: number } {
  const items = challenges.filter((c) => pkg.challengeIds.includes(c.id));
  if (items.length === 0) return { done: 0, total: 0, percent: 0 };
  let done = 0;
  let sum = 0;
  for (const item of items) {
    const val = log.progressMap[item.id] ?? 0;
    const { percent, isDone } = calculateChallengeProgress(item, val);
    if (isDone || log.completedIds.includes(item.id)) {
      done += 1;
      sum += 100;
    } else {
      sum += percent;
    }
  }
  return {
    done,
    total: items.length,
    percent: Math.round(sum / items.length),
  };
}

export function calculateDailyTotals(
  challenges: ChallengeItem[],
  log: Pick<DailyLogRecord, 'progressMap'>
): { totalReps: number; totalSeconds: number } {
  let totalReps = 0;
  let totalSeconds = 0;
  for (const ch of challenges) {
    const val = Math.max(0, Math.round(log.progressMap[ch.id] ?? 0));
    if (ch.mode === 'seconds') totalSeconds += val;
    else totalReps += val;
  }
  return { totalReps, totalSeconds };
}

export function incrementProgress(
  current: number,
  item: Pick<ChallengeItem, 'target' | 'step'>,
  delta: number = item.step
): { nextValue: number; completed: boolean } {
  const nextValue = Math.min(item.target, Math.max(0, current + delta));
  return {
    nextValue,
    completed: nextValue >= item.target,
  };
}

export function shiftDateKey(dateKey: string, deltaDays: number): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + deltaDays);
  return getLocalDateKey(dt);
}

export function getRecentDays(todayKey: string, count = 7): string[] {
  const days: string[] = [];
  for (let i = count - 1; i >= 0; i--) {
    days.push(shiftDateKey(todayKey, -i));
  }
  return days;
}

export function getMonthCalendarDays(
  todayKey: string
): Array<{ dateKey: string; dayNum: number; isToday: boolean; isFuture: boolean }> {
  const [y, m] = todayKey.split('-').map(Number);
  const daysInMonth = new Date(y, m, 0).getDate();
  const result: Array<{ dateKey: string; dayNum: number; isToday: boolean; isFuture: boolean }> =
    [];
  for (let d = 1; d <= daysInMonth; d++) {
    const dk = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    result.push({
      dateKey: dk,
      dayNum: d,
      isToday: dk === todayKey,
      isFuture: dk > todayKey,
    });
  }
  return result;
}

export function calculateStreak(
  logsByDate: Record<string, DailyLogRecord>,
  activeChallengeIds: string[],
  todayKey: string
): number {
  if (activeChallengeIds.length === 0) return 0;

  const isDayPreserved = (dateKey: string): boolean => {
    const log = logsByDate[dateKey];
    if (!log) return false;
    if (log.isRestDay) return true;
    return activeChallengeIds.some((id) => log.completedIds.includes(id));
  };

  let streak = 0;
  let cursor = todayKey;

  if (!isDayPreserved(cursor)) {
    cursor = shiftDateKey(todayKey, -1);
  }

  for (let i = 0; i < 365; i++) {
    if (isDayPreserved(cursor)) {
      streak += 1;
      cursor = shiftDateKey(cursor, -1);
    } else {
      break;
    }
  }

  return streak;
}

export interface OverloadCandidate {
  challenge: ChallengeItem;
  delta: number;
  suggestedTarget: number;
}

export function findOverloadCandidate(
  logsByDate: Record<string, DailyLogRecord>,
  activeChallenges: ChallengeItem[],
  todayKey: string
): OverloadCandidate | null {
  const streak = calculateStreak(
    logsByDate,
    activeChallenges.map((c) => c.id),
    todayKey
  );
  if (streak < 7 || activeChallenges.length === 0) return null;

  const recent = getRecentDays(todayKey, 7);
  for (const ch of activeChallenges) {
    if (ch.target >= 3500) continue;
    let hitDays = 0;
    for (const dk of recent) {
      const log = logsByDate[dk];
      if (!log) continue;
      if (log.completedIds.includes(ch.id) || (log.progressMap[ch.id] ?? 0) >= ch.target) {
        hitDays += 1;
      }
    }
    if (hitDays >= 5) {
      const delta = ch.mode === 'seconds' ? 10 : 5;
      return {
        challenge: ch,
        delta,
        suggestedTarget: Math.min(3600, ch.target + delta),
      };
    }
  }
  return null;
}

export interface NewChallengeDraft {
  titleFa: string;
  titleEn: string;
  icon: DuotoneIconId;
  tint: TintId;
  mode: 'reps' | 'seconds';
  target: number;
  step: number;
  setsCount?: number;
}

export function validateAndBuildChallenge(
  draft: NewChallengeDraft,
  ownerId = 'local',
  sortOrder = 0
): { valid: boolean; error?: string; item?: ChallengeItem } {
  const titleFa = draft.titleFa.trim().slice(0, 60);
  const titleEn = (draft.titleEn.trim() || titleFa).slice(0, 60);
  if (titleFa.length === 0) {
    return { valid: false, error: 'title_required' };
  }
  const target = Math.round(Number(draft.target));
  if (!Number.isFinite(target) || target < 1 || target > 3600) {
    return { valid: false, error: 'invalid_target' };
  }
  const step = Math.max(1, Math.min(300, Math.round(Number(draft.step) || 5)));
  const setsCount =
    draft.setsCount && Number.isFinite(Number(draft.setsCount))
      ? Math.max(0, Math.min(20, Math.round(Number(draft.setsCount))))
      : 0;
  const icon = VALID_ICONS.has(draft.icon) ? draft.icon : 'squats';
  const tint = VALID_TINTS.includes(draft.tint) ? draft.tint : 'sage';
  const slug = `custom_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;

  return {
    valid: true,
    item: {
      id: slug,
      ownerId,
      titleFa,
      titleEn,
      icon,
      tint,
      mode: draft.mode === 'seconds' ? 'seconds' : 'reps',
      target,
      step,
      setsCount,
      enabled: true,
      sortOrder: Math.max(0, Math.min(100, sortOrder)),
    },
  };
}

export function validateAndUpdateChallenge(
  existing: ChallengeItem,
  draft: NewChallengeDraft
): { valid: boolean; error?: string; item?: ChallengeItem } {
  const titleFa = draft.titleFa.trim().slice(0, 60);
  const titleEn = (draft.titleEn.trim() || titleFa).slice(0, 60);
  if (titleFa.length === 0) {
    return { valid: false, error: 'title_required' };
  }
  const target = Math.round(Number(draft.target));
  if (!Number.isFinite(target) || target < 1 || target > 3600) {
    return { valid: false, error: 'invalid_target' };
  }
  const step = Math.max(1, Math.min(300, Math.round(Number(draft.step) || 5)));
  const setsCount =
    draft.setsCount && Number.isFinite(Number(draft.setsCount))
      ? Math.max(0, Math.min(20, Math.round(Number(draft.setsCount))))
      : 0;
  const icon = VALID_ICONS.has(draft.icon) ? draft.icon : existing.icon;
  const tint = VALID_TINTS.includes(draft.tint) ? draft.tint : existing.tint;

  return {
    valid: true,
    item: {
      ...existing,
      titleFa,
      titleEn,
      icon,
      tint,
      mode: draft.mode === 'seconds' ? 'seconds' : 'reps',
      target,
      step,
      setsCount,
    },
  };
}

export function reorderChallenges(
  challenges: ChallengeItem[],
  id: string,
  direction: 'up' | 'down'
): ChallengeItem[] {
  const sorted = [...challenges].sort((a, b) => a.sortOrder - b.sortOrder);
  const idx = sorted.findIndex((c) => c.id === id);
  if (idx === -1) return sorted;
  const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
  if (targetIdx < 0 || targetIdx >= sorted.length) return sorted;
  const [moved] = sorted.splice(idx, 1);
  sorted.splice(targetIdx, 0, moved);
  return sorted.map((c, i) => ({ ...c, sortOrder: i }));
}

export function moveChallengeByDrag(
  challenges: ChallengeItem[],
  fromId: string,
  toId: string
): ChallengeItem[] {
  if (fromId === toId) return challenges;
  const sorted = [...challenges].sort((a, b) => a.sortOrder - b.sortOrder);
  const fromIdx = sorted.findIndex((c) => c.id === fromId);
  const toIdx = sorted.findIndex((c) => c.id === toId);
  if (fromIdx === -1 || toIdx === -1) return sorted;
  const [moved] = sorted.splice(fromIdx, 1);
  sorted.splice(toIdx, 0, moved);
  return sorted.map((c, i) => ({ ...c, sortOrder: i }));
}

export function validateAndBuildPackage(
  name: string,
  challengeIds: string[],
  ownerId = 'local'
): { valid: boolean; error?: string; pkg?: CustomPackage } {
  const cleanName = name.trim().slice(0, 60);
  if (!cleanName) {
    return { valid: false, error: 'package_name_required' };
  }
  const uniqueIds = Array.from(new Set(challengeIds.filter(Boolean))).slice(0, 30);
  if (uniqueIds.length === 0) {
    return { valid: false, error: 'package_items_required' };
  }
  return {
    valid: true,
    pkg: {
      id: `pkg_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
      ownerId,
      name: cleanName,
      challengeIds: uniqueIds,
    },
  };
}

export function applyCustomPackage(
  challenges: ChallengeItem[],
  pkg: CustomPackage
): ChallengeItem[] {
  const included = new Set(pkg.challengeIds);
  return challenges.map((c) => ({
    ...c,
    enabled: included.has(c.id),
  }));
}

export function sanitizePreferences(prefs: Partial<UserPreferences>): UserPreferences {
  const merged = { ...DEFAULT_PREFERENCES, ...prefs };
  const displayName = String(merged.displayName ?? '').trim().slice(0, 60) || 'مربی عزیز';
  const subtitle = String(merged.subtitle ?? '').trim().slice(0, 80);
  const loveNote = String(merged.loveNote ?? '').trim().slice(0, 800);
  const avatarMode =
    merged.avatarMode === 'google' || merged.avatarMode === 'custom' ? merged.avatarMode : 'none';
  const palette: StudioPalette = VALID_PALETTES.includes(merged.palette)
    ? merged.palette
    : 'bloom';
  const reminderTime = /^[0-2][0-9]:[0-5][0-9]$/.test(String(merged.reminderTime))
    ? String(merged.reminderTime)
    : '08:30';
  const activePackageId = /^[a-zA-Z0-9_\-]+$/.test(String(merged.activePackageId))
    ? String(merged.activePackageId).slice(0, 64)
    : '';

  return {
    displayName,
    subtitle,
    loveNote,
    avatarMode,
    theme: merged.theme === 'dark' ? 'dark' : 'light',
    palette,
    language: merged.language === 'en' ? 'en' : 'fa',
    reminderEnabled: Boolean(merged.reminderEnabled),
    reminderTime,
    activePackageId,
    outdoorMode: Boolean(merged.outdoorMode),
    cardLayout: merged.cardLayout === 'compact' ? 'compact' : 'grid',
  };
}

export interface WellnessBackupPayload {
  version: 1;
  exportedAt: string;
  preferences: UserPreferences;
  challenges: ChallengeItem[];
  packages: CustomPackage[];
  logsByDate: Record<string, DailyLogRecord>;
}

export function buildBackupPayload(data: {
  preferences: UserPreferences;
  challenges: ChallengeItem[];
  packages: CustomPackage[];
  logsByDate: Record<string, DailyLogRecord>;
}): string {
  const payload: WellnessBackupPayload = {
    version: 1,
    exportedAt: new Date().toISOString(),
    preferences: sanitizePreferences(data.preferences),
    challenges: data.challenges.slice(0, 30),
    packages: data.packages.slice(0, 30),
    logsByDate: data.logsByDate,
  };
  return JSON.stringify(payload, null, 2);
}

export function parseBackupPayload(rawJson: string): {
  valid: boolean;
  error?: string;
  data?: Omit<WellnessBackupPayload, 'version' | 'exportedAt'>;
} {
  try {
    const parsed = JSON.parse(rawJson) as Partial<WellnessBackupPayload> | null;
    if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.challenges)) {
      return { valid: false, error: 'invalid_format' };
    }
    const cleanPrefs = sanitizePreferences(parsed.preferences ?? {});
    const cleanChallenges: ChallengeItem[] = parsed.challenges
      .slice(0, 30)
      .filter((c): c is ChallengeItem => Boolean(c && typeof c.id === 'string' && typeof c.titleFa === 'string'))
      .map((c, idx) => ({
        id: c.id.replace(/[^a-zA-Z0-9_\-]/g, '').slice(0, 64) || `item_${idx}`,
        ownerId: 'local',
        titleFa: String(c.titleFa).trim().slice(0, 60) || 'تمرین',
        titleEn: String(c.titleEn || c.titleFa).trim().slice(0, 60) || 'Exercise',
        icon: VALID_ICONS.has(c.icon) ? c.icon : 'squats',
        tint: VALID_TINTS.includes(c.tint) ? c.tint : 'sage',
        mode: c.mode === 'seconds' ? 'seconds' : 'reps',
        target: Math.max(1, Math.min(3600, Math.round(Number(c.target) || 20))),
        step: Math.max(1, Math.min(300, Math.round(Number(c.step) || 5))),
        setsCount: Math.max(0, Math.min(20, Math.round(Number(c.setsCount) || 0))),
        enabled: Boolean(c.enabled),
        sortOrder: Number.isFinite(Number(c.sortOrder)) ? Number(c.sortOrder) : idx,
      }));

    if (cleanChallenges.length === 0) {
      return { valid: false, error: 'no_challenges' };
    }

    const cleanPackages: CustomPackage[] = Array.isArray(parsed.packages)
      ? parsed.packages
          .slice(0, 30)
          .filter((p): p is CustomPackage => Boolean(p && typeof p.name === 'string'))
          .map((p, idx) => ({
            id: (p.id || `pkg_${idx}`).replace(/[^a-zA-Z0-9_\-]/g, '').slice(0, 64),
            ownerId: 'local',
            name: String(p.name).trim().slice(0, 60),
            challengeIds: Array.isArray(p.challengeIds)
              ? p.challengeIds.map(String).slice(0, 30)
              : [],
          }))
      : [];

    const cleanLogs: Record<string, DailyLogRecord> = {};
    if (parsed.logsByDate && typeof parsed.logsByDate === 'object') {
      for (const [k, v] of Object.entries(parsed.logsByDate)) {
        if (!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(k) || !v || typeof v !== 'object') continue;
        cleanLogs[k] = {
          ownerId: 'local',
          dateKey: k,
          progressMap:
            v.progressMap && typeof v.progressMap === 'object' ? { ...v.progressMap } : {},
          completedIds: Array.isArray(v.completedIds) ? v.completedIds.map(String).slice(0, 30) : [],
          mood: typeof v.mood === 'string' ? v.mood.slice(0, 24) : '',
          isRestDay: Boolean(v.isRestDay),
          notesMap: v.notesMap && typeof v.notesMap === 'object' ? { ...v.notesMap } : undefined,
        };
      }
    }

    return {
      valid: true,
      data: {
        preferences: cleanPrefs,
        challenges: cleanChallenges,
        packages: cleanPackages,
        logsByDate: cleanLogs,
      },
    };
  } catch {
    return { valid: false, error: 'parse_error' };
  }
}
