import React, { useMemo, useRef, useState } from 'react';
import {
  Check,
  CheckCheck,
  Coffee,
  Flame,
  MoonStar,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
  Wind,
} from 'lucide-react';
import type {
  ChallengeItem,
  CustomPackage,
  DailyLogRecord,
  LanguageCode,
  MoodKind,
  ThemeMode,
  UserPreferences,
} from '../types/wellness';
import type { Translations } from '../utils/i18n';
import { formatNumber } from '../utils/numberFormat';
import { pickDailySurpriseNote } from '../utils/studioEffects';
import {
  calculateChallengeProgress,
  calculateChallengeSets,
  calculatePackageCompletion,
  findOverloadCandidate,
  getRecentDays,
  getShortDayChipLabel,
  getTimeGreeting,
} from '../utils/wellnessLogic';
import { AvatarBadge } from './AvatarBadge';
import { DuotoneChallengeIcon, DuotoneNavIcon, TINT_STYLES } from './DuotoneIcons';
import { ConfettiBurst, RollingNumber } from './MotionWidgets';

interface HomeViewProps {
  preferences: UserPreferences;
  activeChallenges: ChallengeItem[];
  allChallenges: ChallengeItem[];
  packages: CustomPackage[];
  todayLog: DailyLogRecord;
  logsByDate: Record<string, DailyLogRecord>;
  todayKey: string;
  isLateNight: boolean;
  customAvatarDataUrl: string | null;
  googlePhotoUrl: string | null;
  avatarAccentHex: string | null;
  summary: {
    totalEnabled: number;
    completedCount: number;
    overallPercent: number;
    isAllDone: boolean;
  };
  streak: number;
  copy: Translations;
  onSelectChallenge: (item: ChallengeItem) => void;
  onQuickStep: (challengeId: string) => void;
  onSetProgress: (challengeId: string, nextValue: number) => void;
  onCompleteAll: () => void;
  onAcceptOverload: (challengeId: string, nextTarget: number) => void;
  onApplyPackage: (packageId: string) => void;
  onSetMood: (mood: MoodKind) => void;
  onToggleRestDay: () => void;
  onOpenChallenges: () => void;
  onOpenSettings: () => void;
  onOpenStats: () => void;
  onOpenNote: () => void;
  onOpenBreathPacer: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  preferences,
  activeChallenges,
  allChallenges,
  packages,
  todayLog,
  logsByDate,
  todayKey,
  isLateNight,
  customAvatarDataUrl,
  googlePhotoUrl,
  avatarAccentHex,
  summary,
  streak,
  copy,
  onSelectChallenge,
  onQuickStep,
  onSetProgress,
  onCompleteAll,
  onAcceptOverload,
  onApplyPackage,
  onSetMood,
  onToggleRestDay,
  onOpenChallenges,
  onOpenSettings,
  onOpenStats,
  onOpenNote,
  onOpenBreathPacer,
}) => {
  const [overloadDismissed, setOverloadDismissed] = useState(false);
  const longPressTimerRef = useRef<number | null>(null);
  const longPressTriggeredRef = useRef(false);
  const longPressOriginRef = useRef<{ x: number; y: number } | null>(null);

  const isDark: boolean = (preferences.theme as ThemeMode) === 'dark';
  const lang: LanguageCode = preferences.language;
  const isCompact = preferences.cardLayout === 'compact';
  const greeting = getTimeGreeting(new Date().getHours(), lang);
  const recentDays = getRecentDays(todayKey, 7);
  const rotatingNote = pickDailySurpriseNote(
    preferences.loveNote,
    summary.completedCount,
    todayKey
  );

  const overloadCandidate = useMemo(
    () =>
      overloadDismissed
        ? null
        : findOverloadCandidate(logsByDate, activeChallenges, todayKey),
    [overloadDismissed, logsByDate, activeChallenges, todayKey]
  );

  const dayRatios = useMemo(
    () =>
      recentDays.map((dayKey) => {
        const log = logsByDate[dayKey];
        const doneCount = log
          ? activeChallenges.filter((c) => log.completedIds.includes(c.id)).length
          : 0;
        const ratio = log?.isRestDay
          ? 1
          : activeChallenges.length > 0
          ? doneCount / activeChallenges.length
          : 0;
        return {
          dayKey,
          ratio,
          isRestDay: Boolean(log?.isRestDay),
          isToday: dayKey === todayKey,
          label: getShortDayChipLabel(dayKey, lang),
        };
      }),
    [recentDays, logsByDate, activeChallenges, todayKey, lang]
  );

  // Smooth SVG sparkline polyline across the 7-day trend
  const sparklinePoints = useMemo(() => {
    const width = 280;
    const height = 40;
    return dayRatios
      .map((d, idx) => {
        const x = (idx / Math.max(1, dayRatios.length - 1)) * width;
        const y = height - 4 - d.ratio * (height - 10);
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  }, [dayRatios]);

  const gridColsClass =
    activeChallenges.length === 1
      ? 'grid-cols-1'
      : activeChallenges.length === 2 || activeChallenges.length === 4
      ? 'grid-cols-2'
      : 'grid-cols-2 sm:grid-cols-3';

  const moodOptions: Array<{ id: Exclude<MoodKind, ''>; label: string; Icon: React.ElementType }> = [
    { id: 'energized', label: copy.moodEnergized, Icon: Flame },
    { id: 'calm', label: copy.moodCalm, Icon: Sparkles },
    { id: 'stretch', label: copy.moodStretch, Icon: MoonStar },
  ];

  const handleTilePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = `${Math.round(e.clientX - rect.left)}px`;
    const y = `${Math.round(e.clientY - rect.top)}px`;
    e.currentTarget.style.setProperty('--sheen-x', x);
    e.currentTarget.style.setProperty('--sheen-y', y);
  };

  const clearLongPress = () => {
    if (longPressTimerRef.current) {
      window.clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
    longPressOriginRef.current = null;
  };

  const startLongPress = (
    e: React.PointerEvent<HTMLButtonElement>,
    item: ChallengeItem,
    alreadyDone: boolean
  ) => {
    if (alreadyDone) return;
    longPressTriggeredRef.current = false;
    longPressOriginRef.current = { x: e.clientX, y: e.clientY };
    clearLongPress();
    longPressOriginRef.current = { x: e.clientX, y: e.clientY };
    longPressTimerRef.current = window.setTimeout(() => {
      longPressTriggeredRef.current = true;
      onSetProgress(item.id, item.target);
    }, 650);
  };

  const moveLongPress = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!longPressOriginRef.current) return;
    const dx = Math.abs(e.clientX - longPressOriginRef.current.x);
    const dy = Math.abs(e.clientY - longPressOriginRef.current.y);
    if (dx > 10 || dy > 10) {
      clearLongPress();
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Bar: Avatar with Golden/Progress Ring + Breath Pacer, Stats & Love Note */}
      <header className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onOpenSettings}
          aria-label={copy.settingsTitle}
          className="group flex items-center rounded-full p-1 transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400"
        >
          <AvatarBadge
            displayName={preferences.displayName}
            avatarMode={preferences.avatarMode}
            customAvatarDataUrl={customAvatarDataUrl}
            googlePhotoUrl={googlePhotoUrl}
            progressPercent={summary.overallPercent}
            ringColorHex={avatarAccentHex}
          />
        </button>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenBreathPacer}
            aria-label={copy.breathPacerBtn}
            title={copy.breathPacerBtn}
            data-testid="open-breath-pacer"
            className="glass-tile flex h-11 w-11 items-center justify-center rounded-full text-teal-800 dark:text-teal-200 transition-transform hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400"
          >
            <Wind className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onOpenStats}
            aria-label={copy.statsLabel}
            className="glass-tile flex h-11 w-11 items-center justify-center rounded-full text-stone-800 dark:text-stone-100 transition-transform hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400"
          >
            <DuotoneNavIcon kind="stats" active size={20} />
          </button>
          <button
            type="button"
            onClick={onOpenNote}
            aria-label={copy.loveNoteLabel}
            className="glass-tile flex h-11 w-11 items-center justify-center rounded-full text-stone-800 dark:text-stone-100 transition-transform hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400"
          >
            <DuotoneNavIcon kind="heart" active size={20} />
          </button>
        </div>
      </header>

      {/* Responsive 2-Column Split on Desktop, Vertical Stack on iPhone */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <section className="space-y-5 lg:col-span-7">
          <div className="space-y-1.5 px-1">
            <div className="flex flex-wrap items-center gap-2 text-sm text-stone-600 dark:text-stone-400">
              <span>{preferences.displayName}</span>
              {preferences.subtitle && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{preferences.subtitle}</span>
                </>
              )}
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-stone-900 dark:text-stone-50 [text-wrap:balance]">
              {greeting}
            </h1>
            <p className="text-sm text-stone-600 dark:text-stone-400 tabular-nums">
              {todayLog.isRestDay
                ? copy.restDayActive
                : copy.completedOf(summary.completedCount, summary.totalEnabled)}
            </p>
            {isLateNight && !todayLog.isRestDay && (
              <p className="text-xs text-indigo-800/80 dark:text-indigo-200/80">
                {copy.lateNightBanner}
              </p>
            )}
          </div>

          {/* Gentle Progressive Overload Offer after 7-day Streak */}
          {overloadCandidate && (
            <div
              data-testid="progressive-overload-card"
              className="glass-surface flex flex-wrap items-center justify-between gap-3 rounded-3xl px-4 py-3 border-emerald-500/25"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                  <TrendingUp className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <p className="text-xs sm:text-sm font-medium text-stone-800 dark:text-stone-100 leading-snug">
                  {copy.overloadPrompt(
                    lang === 'en'
                      ? overloadCandidate.challenge.titleEn
                      : overloadCandidate.challenge.titleFa,
                    overloadCandidate.delta,
                    overloadCandidate.challenge.mode === 'seconds'
                      ? copy.secondsUnit
                      : copy.repsUnit
                  )}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    onAcceptOverload(
                      overloadCandidate.challenge.id,
                      overloadCandidate.suggestedTarget
                    );
                    setOverloadDismissed(true);
                  }}
                  className="min-h-[34px] rounded-xl bg-stone-900 px-3 text-xs font-medium text-white dark:bg-stone-100 dark:text-stone-900"
                >
                  {copy.overloadAccept}
                </button>
                <button
                  type="button"
                  onClick={() => setOverloadDismissed(true)}
                  className="glass-tile min-h-[34px] rounded-xl px-3 text-xs font-medium text-stone-700 dark:text-stone-300"
                >
                  {copy.overloadDismiss}
                </button>
              </div>
            </div>
          )}

          {/* Quick Package Switcher Bar with Mini Completion Badges */}
          {packages.length > 0 && (
            <div
              data-no-swipe="true"
              className="flex items-center gap-2 overflow-x-auto pb-1"
              aria-label={copy.myPackagesHeading}
            >
              {packages.map((pkg) => {
                const selected = preferences.activePackageId === pkg.id;
                const pkgStats = calculatePackageCompletion(pkg, allChallenges, todayLog);
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => onApplyPackage(pkg.id)}
                    aria-pressed={selected}
                    className={`inline-flex min-h-[36px] shrink-0 items-center gap-2 rounded-2xl px-3.5 text-xs font-medium transition-all whitespace-nowrap ${
                      selected
                        ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 shadow-sm'
                        : 'glass-tile text-stone-700 dark:text-stone-200 hover:bg-white/80 dark:hover:bg-white/12'
                    }`}
                  >
                    <span>{pkg.name}</span>
                    {pkgStats.total > 0 && (
                      <span
                        className={`rounded-lg px-1.5 py-0.5 text-[10px] font-semibold tabular-nums ${
                          selected
                            ? 'bg-white/20 text-white dark:bg-stone-900/15 dark:text-stone-900'
                            : 'bg-stone-900/8 text-stone-600 dark:bg-white/10 dark:text-stone-300'
                        }`}
                      >
                        {formatNumber(pkgStats.percent, lang)}
                        {lang === 'fa' ? '٪' : '%'}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {activeChallenges.length === 0 ? (
            <div className="glass-surface rounded-3xl p-8 text-center space-y-4">
              <p className="text-base font-semibold text-stone-900 dark:text-stone-100">
                {copy.emptyChallengesTitle}
              </p>
              <p className="text-sm text-stone-600 dark:text-stone-400 max-w-sm mx-auto">
                {copy.emptyChallengesBody}
              </p>
              <button
                type="button"
                onClick={onOpenChallenges}
                className="inline-flex min-h-[44px] items-center justify-center rounded-2xl bg-stone-900 px-5 py-2.5 text-sm font-medium text-white dark:bg-stone-100 dark:text-stone-900 transition-transform active:scale-95"
              >
                {copy.goToChallenges}
              </button>
            </div>
          ) : isCompact ? (
            /* Compact Horizontal List Card Layout */
            <div className="space-y-3" data-testid="challenge-grid">
              {activeChallenges.map((item) => {
                const current = todayLog.progressMap[item.id] ?? 0;
                const { percent, isDone } = calculateChallengeProgress(item, current);
                const markedDone = isDone || todayLog.completedIds.includes(item.id);
                const title = lang === 'en' ? item.titleEn : item.titleFa;
                const unit = item.mode === 'seconds' ? copy.secondsUnit : copy.repsUnit;
                const tintStyle =
                  TINT_STYLES[item.tint]?.[isDark ? 'dark' : 'light'] ?? TINT_STYLES.sage.light;

                return (
                  <div
                    key={item.id}
                    onPointerMove={handleTilePointerMove}
                    className="glass-tile glass-tile-sheen relative flex items-center justify-between gap-3 rounded-3xl p-3.5 transition-all"
                  >
                    <button
                      type="button"
                      onPointerDown={(e) => startLongPress(e, item, markedDone)}
                      onPointerMove={moveLongPress}
                      onPointerUp={clearLongPress}
                      onPointerCancel={clearLongPress}
                      onClick={() => {
                        if (longPressTriggeredRef.current) {
                          longPressTriggeredRef.current = false;
                          return;
                        }
                        onSelectChallenge(item);
                      }}
                      className="relative flex flex-1 items-center gap-3 min-w-0 text-start focus-visible:outline-none"
                    >
                      <ConfettiBurst active={markedDone} tint={item.tint} />
                      <div
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
                        style={{ backgroundColor: tintStyle.badgeBg }}
                      >
                        <DuotoneChallengeIcon
                          icon={item.icon}
                          tint={item.tint}
                          isDark={isDark}
                          completed={markedDone}
                          size={28}
                        />
                      </div>
                      <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-stone-900 dark:text-stone-50 truncate">
                            {title}
                          </span>
                          <span className="text-xs text-stone-600 dark:text-stone-300 tabular-nums shrink-0">
                            <RollingNumber value={formatNumber(current, lang)} /> /{' '}
                            {formatNumber(item.target, lang)} {unit}
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-stone-900/10 dark:bg-white/10">
                          <div
                            className="h-full rounded-full transition-all duration-200"
                            style={{
                              width: `${markedDone ? 100 : Math.max(percent, current > 0 ? 8 : 0)}%`,
                              backgroundColor: tintStyle.stroke,
                            }}
                          />
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => onQuickStep(item.id)}
                      aria-label={`${title} ${markedDone ? copy.quickDone : copy.addStep(item.step, unit)}`}
                      className={`min-h-[40px] shrink-0 rounded-2xl px-3.5 text-xs font-medium transition-all active:scale-95 whitespace-nowrap ${
                        markedDone
                          ? 'bg-emerald-600/18 text-emerald-800 dark:bg-emerald-400/20 dark:text-emerald-200'
                          : 'bg-stone-900/8 text-stone-800 hover:bg-stone-900/14 dark:bg-white/10 dark:text-stone-100'
                      }`}
                    >
                      {markedDone ? (
                        <Check className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <span className="tabular-nums">{copy.addStep(item.step, unit)}</span>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            /* Standard 2-Column Glass Tile Grid */
            <div className={`grid gap-3.5 ${gridColsClass}`} data-testid="challenge-grid">
              {activeChallenges.map((item, idx) => {
                const current = todayLog.progressMap[item.id] ?? 0;
                const { percent, isDone } = calculateChallengeProgress(item, current);
                const markedDone = isDone || todayLog.completedIds.includes(item.id);
                const { setsCount, perSet, completedSets } = calculateChallengeSets(item, current);
                const title = lang === 'en' ? item.titleEn : item.titleFa;
                const unit = item.mode === 'seconds' ? copy.secondsUnit : copy.repsUnit;
                const tintStyle =
                  TINT_STYLES[item.tint]?.[isDark ? 'dark' : 'light'] ?? TINT_STYLES.sage.light;
                const isOddTrailingMobile =
                  activeChallenges.length > 1 &&
                  activeChallenges.length % 2 === 1 &&
                  idx === activeChallenges.length - 1;

                return (
                  <div
                    key={item.id}
                    onPointerMove={handleTilePointerMove}
                    className={`glass-tile glass-tile-sheen group relative flex flex-col justify-between rounded-3xl p-4 transition-all duration-200 hover:-translate-y-0.5 ${
                      isOddTrailingMobile ? 'col-span-2 sm:col-span-1' : ''
                    }`}
                    style={
                      isDark
                        ? {
                            backgroundImage: `radial-gradient(circle at 50% 18%, ${tintStyle.badgeBg}, transparent 72%)`,
                          }
                        : undefined
                    }
                  >
                    <ConfettiBurst active={markedDone} tint={item.tint} />

                    <button
                      type="button"
                      onPointerDown={(e) => startLongPress(e, item, markedDone)}
                      onPointerMove={moveLongPress}
                      onPointerUp={clearLongPress}
                      onPointerCancel={clearLongPress}
                      onClick={() => {
                        if (longPressTriggeredRef.current) {
                          longPressTriggeredRef.current = false;
                          return;
                        }
                        onSelectChallenge(item);
                      }}
                      title={copy.longPressHint}
                      className="flex flex-col items-center text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 rounded-2xl py-2"
                    >
                      <div
                        className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-200 group-hover:scale-105"
                        style={{ backgroundColor: tintStyle.badgeBg }}
                      >
                        <DuotoneChallengeIcon
                          icon={item.icon}
                          tint={item.tint}
                          isDark={isDark}
                          completed={markedDone}
                          size={34}
                        />
                      </div>

                      <span className="text-sm sm:text-base font-semibold text-stone-900 dark:text-stone-50 leading-snug">
                        {title}
                      </span>

                      <span className="mt-1 text-xs text-stone-600 dark:text-stone-400 tabular-nums">
                        <RollingNumber value={formatNumber(current, lang)} /> /{' '}
                        {formatNumber(item.target, lang)} {unit}
                      </span>
                    </button>

                    {setsCount > 1 && (
                      <div className="mt-2 flex flex-wrap items-center justify-center gap-1">
                        {Array.from({ length: setsCount }, (_, sIdx) => {
                          const setDone = sIdx < completedSets;
                          const setTarget = Math.min(item.target, (sIdx + 1) * perSet);
                          return (
                            <button
                              key={sIdx}
                              type="button"
                              onClick={() =>
                                onSetProgress(
                                  item.id,
                                  setDone ? sIdx * perSet : setTarget
                                )
                              }
                              aria-pressed={setDone}
                              className={`min-h-[26px] rounded-lg px-1.5 sm:px-2 text-[10px] sm:text-[11px] font-medium transition-colors tabular-nums whitespace-nowrap ${
                                setDone
                                  ? 'bg-emerald-600/18 text-emerald-800 dark:bg-emerald-400/22 dark:text-emerald-200'
                                  : 'bg-stone-900/6 text-stone-600 hover:bg-stone-900/12 dark:bg-white/8 dark:text-stone-300'
                              }`}
                            >
                              {copy.setLabel(sIdx + 1)}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    <div className="mt-3 space-y-2.5">
                      <div className="relative flex h-4 items-center">
                        <div
                          className="h-2.5 w-full overflow-hidden rounded-full bg-stone-900/10 dark:bg-white/10"
                          aria-hidden="true"
                        >
                          <div
                            className="h-full rounded-full transition-all duration-150"
                            style={{
                              width: `${markedDone ? 100 : Math.max(percent, current > 0 ? 8 : 0)}%`,
                              backgroundColor: tintStyle.stroke,
                            }}
                          />
                        </div>
                        <input
                          type="range"
                          min={0}
                          max={item.target}
                          step={1}
                          value={current}
                          onChange={(e) => onSetProgress(item.id, Number(e.target.value))}
                          aria-label={`${title} ${formatNumber(current, lang)} / ${formatNumber(item.target, lang)}`}
                          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                        />
                      </div>

                      <button
                        type="button"
                        onClick={() => onQuickStep(item.id)}
                        aria-label={`${title} ${markedDone ? copy.quickDone : copy.addStep(item.step, unit)}`}
                        className={`flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition-all active:scale-[0.97] whitespace-nowrap ${
                          markedDone
                            ? 'bg-emerald-600/15 text-emerald-800 dark:bg-emerald-400/20 dark:text-emerald-200'
                            : 'bg-stone-900/8 text-stone-800 hover:bg-stone-900/14 dark:bg-white/10 dark:text-stone-100 dark:hover:bg-white/16'
                        }`}
                      >
                        {markedDone ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{copy.quickDone}</span>
                          </>
                        ) : (
                          <span className="tabular-nums">{copy.addStep(item.step, unit)}</span>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Complete Entire Routine One-Tap Action */}
          {activeChallenges.length > 0 && !summary.isAllDone && (
            <button
              type="button"
              onClick={onCompleteAll}
              data-testid="complete-all-routine"
              className="glass-tile flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl px-4 text-xs font-semibold text-stone-800 dark:text-stone-100 hover:bg-white/85 dark:hover:bg-white/12 transition-transform active:scale-[0.99]"
            >
              <CheckCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <span>{copy.completeAllBtn}</span>
            </button>
          )}
        </section>

        {/* Secondary Column: Daily Rhythm Progress Card + 7-Day Sparkline + Mood + Surprise Note */}
        <aside className="space-y-4 lg:col-span-5">
          <div className="glass-surface rounded-3xl p-5 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                  {copy.todayProgress}
                </p>
                <p className="mt-0.5 text-2xl font-bold text-stone-900 dark:text-stone-50 tabular-nums">
                  <RollingNumber value={formatNumber(summary.overallPercent, lang)} />
                  {lang === 'fa' ? '٪' : '%'}
                </p>
              </div>
              <div className="text-end">
                <p className="text-xs text-stone-500 dark:text-stone-400">{copy.last7Days}</p>
                <p className="mt-0.5 text-sm font-semibold text-stone-800 dark:text-stone-200 tabular-nums">
                  {copy.streakDays(streak)}
                </p>
              </div>
            </div>

            <div className="h-3 w-full overflow-hidden rounded-full bg-stone-900/10 dark:bg-white/12 p-0.5">
              <div
                className="h-full rounded-full bg-stone-900 dark:bg-white transition-all duration-300"
                style={{
                  width: `${Math.max(summary.overallPercent, summary.overallPercent > 0 ? 6 : 0)}%`,
                }}
              />
            </div>

            {summary.isAllDone && (
              <div className="relative overflow-hidden rounded-2xl bg-emerald-500/12 dark:bg-emerald-400/15 px-4 py-3">
                <span
                  aria-hidden="true"
                  className="animate-petal pointer-events-none absolute top-2 end-4 h-2.5 w-2.5 rounded-full bg-emerald-400/60"
                />
                <span
                  aria-hidden="true"
                  className="animate-petal pointer-events-none absolute bottom-2 end-10 h-2 w-2 rounded-full bg-amber-300/70"
                  style={{ animationDelay: '0.8s' }}
                />
                <p className="text-sm font-semibold text-emerald-900 dark:text-emerald-200">
                  {copy.allDoneTitle}
                </p>
                <p className="mt-0.5 text-xs text-emerald-800/80 dark:text-emerald-300/80">
                  {copy.allDoneSubtitle}
                </p>
              </div>
            )}

            {/* 7-Day Rhythm Bars + Smooth SVG Sparkline Trend Overlay */}
            <div className="relative pt-1">
              <svg
                viewBox="0 0 280 40"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-2 top-1 h-11 w-[calc(100%-16px)] overflow-visible opacity-75"
              >
                <polyline
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={sparklinePoints}
                  className="text-emerald-600/55 dark:text-emerald-300/55"
                />
              </svg>

              <div className="grid grid-cols-7 gap-2">
                {dayRatios.map(({ dayKey, ratio, isRestDay, isToday, label }) => (
                  <div key={dayKey} className="flex flex-col items-center gap-1">
                    <div
                      className={`flex h-12 w-full items-end justify-center rounded-xl bg-stone-900/6 dark:bg-white/6 p-1 ${
                        isToday ? 'ring-1 ring-stone-900/20 dark:ring-white/25' : ''
                      }`}
                    >
                      <div
                        className={`w-full rounded-lg transition-all ${
                          isRestDay
                            ? 'bg-sky-400/70 dark:bg-sky-300/65'
                            : ratio >= 1
                            ? 'bg-emerald-600 dark:bg-emerald-400'
                            : ratio > 0
                            ? 'bg-stone-700 dark:bg-stone-300'
                            : 'bg-transparent'
                        }`}
                        style={{ height: `${Math.max(ratio * 100, ratio > 0 ? 22 : 0)}%` }}
                      />
                    </div>
                    <span
                      className={`text-[10px] leading-tight tabular-nums ${
                        isToday
                          ? 'font-bold text-stone-900 dark:text-stone-50'
                          : 'text-stone-500 dark:text-stone-400'
                      }`}
                    >
                      {label.weekday} {label.dayNum}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Mood Check-in + Rest Day Toggle */}
            <div className="space-y-2.5 pt-2 border-t border-stone-900/8 dark:border-white/10">
              <p className="text-xs font-medium text-stone-600 dark:text-stone-300">
                {copy.moodPrompt}
              </p>
              <div className="grid grid-cols-3 gap-1.5">
                {moodOptions.map(({ id, label, Icon }) => {
                  const selected = todayLog.mood === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onSetMood(id)}
                      aria-pressed={selected}
                      className={`flex min-h-[36px] items-center justify-center gap-1.5 rounded-xl px-2 text-[11px] font-medium transition-colors ${
                        selected
                          ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                          : 'bg-white/55 text-stone-700 hover:bg-white/80 dark:bg-white/6 dark:text-stone-300'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">{label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={onToggleRestDay}
                  aria-pressed={Boolean(todayLog.isRestDay)}
                  title={copy.restDayHint}
                  className={`flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-2xl px-3 text-xs font-medium transition-colors ${
                    todayLog.isRestDay
                      ? 'bg-sky-500/18 text-sky-900 dark:bg-sky-400/20 dark:text-sky-200'
                      : 'bg-white/50 text-stone-700 hover:bg-white/80 dark:bg-white/6 dark:text-stone-300'
                  }`}
                >
                  <Coffee className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copy.restDayMark}</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenChallenges}
                  className="flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-2xl border border-stone-900/10 dark:border-white/15 bg-white/50 dark:bg-white/5 px-3 text-xs font-medium text-stone-800 dark:text-stone-100 hover:bg-white/80 dark:hover:bg-white/10 transition-colors"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copy.customizeHome}</span>
                </button>
              </div>
            </div>
          </div>

          {rotatingNote && (
            <button
              type="button"
              onClick={onOpenNote}
              className="glass-tile note-warm-halo w-full rounded-3xl p-4 text-start transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400"
            >
              <div className="flex items-start gap-3">
                <span className="animate-breath flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-rose-500/12 text-rose-700 dark:text-rose-300">
                  <DuotoneNavIcon kind="heart" active size={18} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                    {copy.surpriseHeading}
                  </p>
                  <p className="mt-1 text-sm text-stone-800 dark:text-stone-200 line-clamp-2 leading-relaxed">
                    {rotatingNote}
                  </p>
                </div>
              </div>
            </button>
          )}
        </aside>
      </div>
    </div>
  );
};
