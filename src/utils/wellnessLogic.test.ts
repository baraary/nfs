import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyCustomPackage,
  buildBackupPayload,
  calculateChallengeProgress,
  calculateChallengeSets,
  calculateDailySummary,
  calculateDailyTotals,
  calculatePackageCompletion,
  calculateStreak,
  findOverloadCandidate,
  getCalendarMonthGrid,
  getLocalDateKey,
  getMonthCalendarDays,
  getRecentDays,
  getShortDayChipLabel,
  getTimeGreeting,
  incrementProgress,
  parseBackupPayload,
  reorderChallenges,
  sanitizePreferences,
  shiftDateKey,
  validateAndBuildChallenge,
  validateAndBuildPackage,
  validateAndUpdateChallenge,
} from './wellnessLogic';
import { buildDefaultChallenges, DEFAULT_PREFERENCES, PALETTE_OPTIONS } from './challengePresets';
import { DUOTONE_ICON_CATALOG } from './iconCatalog';
import { suggestIconsForQuery } from './iconSearch';
import { formatNumber, sanitizeNumericInput, toAsciiDigits, toPersianDigits } from './numberFormat';
import { buildReminderICS, isLateNightHour, pickDailySurpriseNote } from './studioEffects';
import type { DailyLogRecord } from '../types/wellness';

test('duotone icon catalog has at least 160 distinct icons and 5 palettes exist', () => {
  assert.ok(DUOTONE_ICON_CATALOG.length >= 160);
  const uniqueIds = new Set(DUOTONE_ICON_CATALOG.map((i) => i.id));
  assert.equal(uniqueIds.size, DUOTONE_ICON_CATALOG.length);
  assert.equal(PALETTE_OPTIONS.length, 5);
});

test('smart icon suggestion stays empty until query is typed and matches Persian and English queries', () => {
  assert.deepEqual(suggestIconsForQuery('   ', 8), []);

  const pushupMatches = suggestIconsForQuery('شنا', 8);
  assert.ok(pushupMatches.length >= 5);
  assert.ok(pushupMatches.some((m) => m.id === 'knee-pushups'));
  assert.ok(pushupMatches.some((m) => m.id === 'diamond-pushup'));

  const squatMatches = suggestIconsForQuery('اسکوات', 8);
  assert.ok(squatMatches.length >= 5);
  assert.ok(squatMatches.some((m) => m.id === 'sumo-squat'));

  const plankMatches = suggestIconsForQuery('پلانک پهلو', 5);
  assert.equal(plankMatches[0]?.id, 'side-plank');
});

test('Persian digit formatting converts numbers properly for fa locale', () => {
  assert.equal(toPersianDigits('0123456789'), '۰۱۲۳۴۵۶۷۸۹');
  assert.equal(toPersianDigits('٠١٢٣٤٥٦٧٨٩'), '۰۱۲۳۴۵۶۷۸۹');
  assert.equal(toAsciiDigits('۳۰۵'), '305');
  assert.equal(sanitizeNumericInput('۳۰a۵!'), '305');
  assert.equal(formatNumber(30, 'fa'), '۳۰');
  assert.equal(formatNumber(30, 'en'), '30');
  assert.equal(formatNumber('08:30', 'fa'), '۰۸:۳۰');
});

test('default daily challenge includes squats, plank, and knee push-ups', () => {
  const defaults = buildDefaultChallenges('user1');
  assert.equal(defaults.length, 3);
  assert.deepEqual(
    defaults.map((d) => d.icon),
    ['squats', 'plank', 'knee-pushups']
  );
});

test('calculateChallengeSets derives per-set reps and completed sets', () => {
  assert.deepEqual(calculateChallengeSets({ target: 30, setsCount: 3 }, 0), {
    setsCount: 3,
    perSet: 10,
    completedSets: 0,
  });
  assert.deepEqual(calculateChallengeSets({ target: 30, setsCount: 3 }, 20), {
    setsCount: 3,
    perSet: 10,
    completedSets: 2,
  });
});

test('custom package builder validates, computes completion percent, and toggles home challenges', () => {
  const emptyName = validateAndBuildPackage('   ', ['squats']);
  assert.equal(emptyName.valid, false);

  const built = validateAndBuildPackage('روتین صبح', ['squats', 'plank']);
  assert.equal(built.valid, true);
  assert.ok(built.pkg);

  const defaults = buildDefaultChallenges('local');
  const updated = applyCustomPackage(defaults, built.pkg!);
  assert.deepEqual(
    updated.map((c) => c.enabled),
    [true, true, false]
  );

  const pkgProgress = calculatePackageCompletion(built.pkg!, defaults, {
    progressMap: { squats: 30, plank: 30 },
    completedIds: ['squats'],
  });
  assert.equal(pkgProgress.total, 2);
  assert.equal(pkgProgress.done, 1);
  assert.equal(pkgProgress.percent, 75);
});

test('reorderChallenges and validateAndUpdateChallenge update challenge order and fields', () => {
  const defaults = buildDefaultChallenges('local');
  const reordered = reorderChallenges(defaults, 'plank', 'up');
  assert.deepEqual(
    reordered.map((c) => c.id),
    ['plank', 'squats', 'knee-pushups']
  );

  const edited = validateAndUpdateChallenge(defaults[0], {
    titleFa: 'اسکوات سومو',
    titleEn: 'Sumo Squat',
    icon: 'sumo-squat',
    tint: 'lavender',
    mode: 'reps',
    target: 40,
    step: 10,
    setsCount: 4,
  });
  assert.equal(edited.valid, true);
  assert.equal(edited.item?.icon, 'sumo-squat');
  assert.equal(edited.item?.setsCount, 4);
});

test('calculateChallengeProgress clamps between 0 and 100 and marks done at target', () => {
  assert.deepEqual(calculateChallengeProgress({ target: 30 }, 0), { percent: 0, isDone: false });
  assert.deepEqual(calculateChallengeProgress({ target: 30 }, 15), { percent: 50, isDone: false });
  assert.deepEqual(calculateChallengeProgress({ target: 30 }, 45), { percent: 100, isDone: true });
});

test('calculateDailySummary and calculateDailyTotals aggregate accurately', () => {
  const challenges = buildDefaultChallenges('local');
  challenges[2].enabled = false;
  const log: DailyLogRecord = {
    ownerId: 'local',
    dateKey: '2026-12-11',
    progressMap: { squats: 30, plank: 30, 'knee-pushups': 15 },
    completedIds: ['squats'],
    mood: 'energized',
  };
  const summary = calculateDailySummary(challenges, log);
  assert.equal(summary.totalEnabled, 2);
  assert.equal(summary.completedCount, 1);
  assert.equal(summary.overallPercent, 75);
  assert.equal(summary.isAllDone, false);

  const totals = calculateDailyTotals(challenges, log);
  assert.equal(totals.totalReps, 45);
  assert.equal(totals.totalSeconds, 30);
});

test('incrementProgress caps at target and returns completed state', () => {
  const step1 = incrementProgress(25, { target: 30, step: 5 });
  assert.deepEqual(step1, { nextValue: 30, completed: true });

  const step2 = incrementProgress(30, { target: 30, step: 5 });
  assert.deepEqual(step2, { nextValue: 30, completed: true });
});

test('calculateStreak and findOverloadCandidate work across 7-day streaks', () => {
  const defaults = buildDefaultChallenges('local');
  const logs: Record<string, DailyLogRecord> = {};
  for (let i = 0; i < 7; i++) {
    const dk = shiftDateKey('2026-12-11', -i);
    logs[dk] = {
      ownerId: 'local',
      dateKey: dk,
      progressMap: { squats: 30, plank: 60 },
      completedIds: ['squats', 'plank'],
      mood: 'energized',
    };
  }
  assert.equal(calculateStreak(logs, ['squats', 'plank'], '2026-12-11'), 7);

  const overload = findOverloadCandidate(logs, defaults, '2026-12-11');
  assert.ok(overload);
  assert.equal(overload?.challenge.id, 'squats');
  assert.equal(overload?.delta, 5);
  assert.equal(overload?.suggestedTarget, 35);
});

test('Jalali calendar grid & Persian weekday chips build valid month days', () => {
  const gridFa = getCalendarMonthGrid('2026-12-11', 'fa');
  assert.deepEqual(gridFa.weekdays, ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج']);
  assert.ok(gridFa.days.length >= 29 && gridFa.days.length <= 31);
  assert.ok(gridFa.days.some((d) => d.dateKey === '2026-12-11' && d.isToday));

  const chip = getShortDayChipLabel('2026-12-11', 'fa');
  assert.ok(chip.weekday.length >= 1);
  assert.ok(/[۰-۹]+/.test(chip.dayNum));
});

test('JSON backup export and import validates payloads cleanly', () => {
  const defaults = buildDefaultChallenges('local');
  const json = buildBackupPayload({
    preferences: DEFAULT_PREFERENCES,
    challenges: defaults,
    packages: [],
    logsByDate: {},
  });
  const imported = parseBackupPayload(json);
  assert.equal(imported.valid, true);
  assert.equal(imported.data?.challenges.length, 3);

  const invalid = parseBackupPayload('{"bad": true}');
  assert.equal(invalid.valid, false);
});

test('validateAndBuildChallenge rejects empty title or invalid target and builds valid custom item', () => {
  const bad = validateAndBuildChallenge({
    titleFa: '   ',
    titleEn: '',
    icon: 'squats',
    tint: 'sage',
    mode: 'reps',
    target: 20,
    step: 5,
  });
  assert.equal(bad.valid, false);
  assert.equal(bad.error, 'title_required');

  const ok = validateAndBuildChallenge({
    titleFa: 'شنا الماسی',
    titleEn: 'Diamond Push-up',
    icon: 'diamond-pushup',
    tint: 'lavender',
    mode: 'reps',
    target: 15,
    step: 5,
    setsCount: 3,
  });
  assert.equal(ok.valid, true);
  assert.equal(ok.item?.icon, 'diamond-pushup');
  assert.equal(ok.item?.setsCount, 3);
});

test('getRecentDays, getMonthCalendarDays, late night, rotating surprise notes, ICS export, and sanitizePreferences work', () => {
  assert.equal(getLocalDateKey(new Date(2026, 11, 11)), '2026-12-11');
  assert.deepEqual(getRecentDays('2026-12-11', 3), ['2026-12-09', '2026-12-10', '2026-12-11']);
  assert.equal(getMonthCalendarDays('2026-12-11').length, 31);
  assert.equal(getTimeGreeting(9, 'fa'), 'صبح بخیر');
  assert.equal(getTimeGreeting(9, 'en'), 'Good Morning');
  assert.equal(isLateNightHour(22), true);
  assert.equal(isLateNightHour(14), false);

  const rotated = pickDailySurpriseNote('پیام اول\n---\nپیام دوم', 1, '2026-12-11');
  assert.ok(rotated === 'پیام اول' || rotated === 'پیام دوم');

  const ics = buildReminderICS('08:30', 'fa');
  assert.ok(ics.includes('BEGIN:VCALENDAR'));
  assert.ok(ics.includes('RRULE:FREQ=DAILY'));

  const sanitized = sanitizePreferences({
    displayName: '   سارا   ',
    subtitle: 'x'.repeat(120),
    loveNote: 'y'.repeat(900),
    avatarMode: 'google',
    theme: 'dark',
    palette: 'coral-sunset',
    language: 'en',
    reminderEnabled: true,
    reminderTime: 'invalid',
    activePackageId: 'bad$id',
    outdoorMode: true,
    cardLayout: 'compact',
  });
  assert.equal(sanitized.displayName, 'سارا');
  assert.equal(sanitized.avatarMode, 'google');
  assert.equal(sanitized.palette, 'coral-sunset');
  assert.equal(sanitized.outdoorMode, true);
  assert.equal(sanitized.cardLayout, 'compact');
  assert.equal(sanitized.subtitle.length, 80);
  assert.equal(sanitized.loveNote.length, 800);
  assert.equal(sanitized.reminderTime, '08:30');
  assert.equal(sanitized.activePackageId, '');
});
