import React, { useMemo, useState } from 'react';
import { ImageDown, Share, X } from 'lucide-react';
import type { ChallengeItem, DailyLogRecord, LanguageCode } from '../types/wellness';
import type { Translations } from '../utils/i18n';
import { formatNumber } from '../utils/numberFormat';
import { generateWeeklySummaryPng, pickDailySurpriseNote } from '../utils/studioEffects';
import {
  calculateDailySummary,
  calculateDailyTotals,
  formatReadableDate,
  getCalendarMonthGrid,
  getRecentDays,
  getShortDayChipLabel,
} from '../utils/wellnessLogic';
import { DuotoneNavIcon } from './DuotoneIcons';

interface NoteModalProps {
  open: boolean;
  displayName: string;
  loveNote: string;
  completedCount: number;
  todayKey: string;
  copy: Translations;
  onClose: () => void;
}

export const NoteModal: React.FC<NoteModalProps> = ({
  open,
  displayName,
  loveNote,
  completedCount,
  todayKey,
  copy,
  onClose,
}) => {
  if (!open) return null;
  const activeNote = pickDailySurpriseNote(loveNote, completedCount, todayKey);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label={copy.surpriseHeading}
    >
      <div className="glass-surface w-full max-w-md rounded-3xl p-6 space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="animate-breath flex h-10 w-10 items-center justify-center rounded-full bg-rose-500/15 text-rose-700 dark:text-rose-300">
              <DuotoneNavIcon kind="heart" active size={20} />
            </span>
            <h2 className="text-lg font-bold text-stone-900 dark:text-stone-50">
              {copy.surpriseHeading}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.close}
            className="glass-tile flex h-10 w-10 items-center justify-center rounded-full text-stone-700 dark:text-stone-200"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="rounded-2xl bg-white/55 dark:bg-white/6 p-4 space-y-2">
          <p className="text-xs font-medium text-stone-500 dark:text-stone-400">{displayName}</p>
          <p className="text-base leading-relaxed text-stone-800 dark:text-stone-100">
            {activeNote}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="min-h-[44px] w-full rounded-2xl bg-stone-900 text-sm font-medium text-white dark:bg-stone-100 dark:text-stone-900"
        >
          {copy.close}
        </button>
      </div>
    </div>
  );
};

interface StatsModalProps {
  open: boolean;
  displayName: string;
  todayKey: string;
  streak: number;
  isDark: boolean;
  activeChallenges: ChallengeItem[];
  allChallenges: ChallengeItem[];
  logsByDate: Record<string, DailyLogRecord>;
  lang: LanguageCode;
  copy: Translations;
  onClose: () => void;
}

export const StatsModal: React.FC<StatsModalProps> = ({
  open,
  displayName,
  todayKey,
  streak,
  isDark,
  activeChallenges,
  allChallenges,
  logsByDate,
  lang,
  copy,
  onClose,
}) => {
  const [selectedDayKey, setSelectedDayKey] = useState<string>(todayKey);
  const [exportingCard, setExportingCard] = useState(false);

  const recentDays = useMemo(() => getRecentDays(todayKey, 7), [todayKey]);
  const monthGrid = useMemo(() => getCalendarMonthGrid(todayKey, lang), [todayKey, lang]);

  const todayLog = logsByDate[todayKey] ?? {
    ownerId: 'local',
    dateKey: todayKey,
    progressMap: {},
    completedIds: [],
    mood: '',
  };
  const totals = calculateDailyTotals(allChallenges, todayLog);
  const todaySummary = calculateDailySummary(allChallenges, todayLog);

  if (!open) return null;

  const inspectedLog = logsByDate[selectedDayKey];

  const handleShareWeekly = async () => {
    setExportingCard(true);
    try {
      const dayRatios = recentDays.map((dk) => {
        const log = logsByDate[dk];
        const doneCount = log
          ? activeChallenges.filter((c) => log.completedIds.includes(c.id)).length
          : 0;
        const ratio = log?.isRestDay
          ? 1
          : activeChallenges.length > 0
          ? doneCount / activeChallenges.length
          : 0;
        const chip = getShortDayChipLabel(dk, lang);
        return {
          label: chip.weekday,
          ratio,
          isRest: Boolean(log?.isRestDay),
        };
      });
      await generateWeeklySummaryPng({
        displayName,
        streak,
        overallPercent: todaySummary.overallPercent,
        lang,
        dayRatios,
        isDark,
      });
    } finally {
      setExportingCard(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label={copy.weeklyOverviewHeading}
    >
      <div className="glass-surface w-full max-w-md max-h-[88dvh] overflow-y-auto rounded-3xl p-6 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-stone-900 dark:text-stone-50">
              {copy.weeklyOverviewHeading}
            </h2>
            <p className="text-xs text-stone-600 dark:text-stone-400 tabular-nums mt-0.5">
              {copy.todayTotalsSummary(totals.totalReps, totals.totalSeconds)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.close}
            className="glass-tile flex h-10 w-10 items-center justify-center rounded-full text-stone-700 dark:text-stone-200"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="rounded-2xl bg-white/55 dark:bg-white/6 p-4 flex items-center justify-between">
          <span className="text-sm text-stone-600 dark:text-stone-300">{copy.last7Days}</span>
          <span className="text-base font-bold text-stone-900 dark:text-stone-50 tabular-nums">
            {copy.streakDays(streak)}
          </span>
        </div>

        <div className="space-y-2.5">
          {recentDays.map((dayKey) => {
            const log = logsByDate[dayKey];
            const doneCount = log
              ? activeChallenges.filter((c) => log.completedIds.includes(c.id)).length
              : 0;
            const total = activeChallenges.length || 1;
            const pct = log?.isRestDay ? 100 : Math.round((doneCount / total) * 100);
            return (
              <div key={dayKey} className="flex items-center gap-3">
                <span className="w-28 text-xs text-stone-600 dark:text-stone-400 truncate tabular-nums">
                  {formatReadableDate(dayKey, lang)}
                </span>
                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-stone-900/10 dark:bg-white/10">
                  <div
                    className={`h-full rounded-full transition-all ${
                      log?.isRestDay
                        ? 'bg-sky-400 dark:bg-sky-300'
                        : 'bg-emerald-600 dark:bg-emerald-400'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="w-10 text-end text-xs font-medium text-stone-700 dark:text-stone-300 tabular-nums">
                  {formatNumber(pct, lang)}
                  {lang === 'fa' ? '٪' : '%'}
                </span>
              </div>
            );
          })}
        </div>

        {/* Interactive Jalali / Gregorian Monthly Glass Dot Calendar */}
        <div className="space-y-2.5 pt-2 border-t border-stone-900/8 dark:border-white/10">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-semibold text-stone-600 dark:text-stone-300">
              {copy.monthlyOverviewHeading}
            </h3>
            <span className="text-xs font-medium text-stone-700 dark:text-stone-200">
              {monthGrid.monthLabel}
            </span>
          </div>

          <div className="grid grid-cols-7 gap-1.5 text-center">
            {monthGrid.weekdays.map((wd, idx) => (
              <span
                key={idx}
                className="text-[10px] font-medium text-stone-500 dark:text-stone-400 py-0.5"
              >
                {wd}
              </span>
            ))}

            {Array.from({ length: monthGrid.leadingBlanks }, (_, i) => (
              <div key={`blank-${i}`} aria-hidden="true" />
            ))}

            {monthGrid.days.map(({ dateKey, dayNum, isToday, isFuture }) => {
              const log = logsByDate[dateKey];
              const doneCount = log
                ? activeChallenges.filter((c) => log.completedIds.includes(c.id)).length
                : 0;
              const total = activeChallenges.length || 1;
              const selected = selectedDayKey === dateKey;
              const statusClass = log?.isRestDay
                ? 'bg-sky-400/35 text-sky-950 dark:text-sky-100'
                : doneCount >= total && total > 0
                ? 'bg-emerald-500/30 text-emerald-950 dark:text-emerald-100 font-bold'
                : doneCount > 0
                ? 'bg-amber-400/30 text-amber-950 dark:text-amber-100'
                : 'bg-white/45 dark:bg-white/6 text-stone-600 dark:text-stone-400';

              return (
                <button
                  key={dateKey}
                  type="button"
                  onClick={() => setSelectedDayKey(dateKey)}
                  aria-pressed={selected}
                  className={`flex h-8 items-center justify-center rounded-xl text-[11px] tabular-nums transition-transform active:scale-90 ${statusClass} ${
                    selected
                      ? 'ring-2 ring-stone-900 dark:ring-white font-bold'
                      : isToday
                      ? 'ring-1 ring-stone-700/50 dark:ring-white/50'
                      : ''
                  } ${isFuture ? 'opacity-40' : ''}`}
                >
                  {formatNumber(dayNum, lang)}
                </button>
              );
            })}
          </div>

          {/* Interactive Selected Day Detail Card */}
          <div
            data-testid="day-detail-panel"
            className="rounded-2xl bg-white/55 dark:bg-white/6 p-3.5 space-y-2"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-stone-800 dark:text-stone-100">
                {formatReadableDate(selectedDayKey, lang)}
              </p>
              {inspectedLog?.mood && (
                <span className="rounded-lg bg-stone-900/8 dark:bg-white/10 px-2 py-0.5 text-[10px] font-medium text-stone-700 dark:text-stone-200">
                  {inspectedLog.mood === 'energized'
                    ? copy.moodEnergized
                    : inspectedLog.mood === 'calm'
                    ? copy.moodCalm
                    : copy.moodStretch}
                </span>
              )}
            </div>

            {!inspectedLog ? (
              <p className="text-xs text-stone-500 dark:text-stone-400">{copy.dayDetailEmpty}</p>
            ) : inspectedLog.isRestDay ? (
              <p className="text-xs text-sky-800 dark:text-sky-200">{copy.dayDetailRest}</p>
            ) : (
              <div className="space-y-1.5">
                {allChallenges
                  .filter(
                    (c) =>
                      (inspectedLog.progressMap[c.id] ?? 0) > 0 ||
                      inspectedLog.completedIds.includes(c.id)
                  )
                  .map((ch) => {
                    const val = inspectedLog.progressMap[ch.id] ?? 0;
                    const note = inspectedLog.notesMap?.[ch.id];
                    const unit = ch.mode === 'seconds' ? copy.secondsUnit : copy.repsUnit;
                    return (
                      <div key={ch.id} className="text-xs text-stone-700 dark:text-stone-200">
                        <div className="flex items-center justify-between gap-2">
                          <span>{lang === 'en' ? ch.titleEn : ch.titleFa}</span>
                          <span className="font-semibold tabular-nums">
                            {formatNumber(val, lang)} / {formatNumber(ch.target, lang)} {unit}
                          </span>
                        </div>
                        {note && (
                          <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5">
                            “{note}”
                          </p>
                        )}
                      </div>
                    );
                  })}
                {Object.keys(inspectedLog.progressMap).length === 0 &&
                  inspectedLog.completedIds.length === 0 && (
                    <p className="text-xs text-stone-500 dark:text-stone-400">
                      {copy.dayDetailEmpty}
                    </p>
                  )}
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            disabled={exportingCard}
            onClick={() => void handleShareWeekly()}
            className="glass-tile flex min-h-[44px] items-center justify-center gap-2 rounded-2xl px-3 text-xs font-semibold text-stone-800 dark:text-stone-100"
          >
            <ImageDown className="h-4 w-4" aria-hidden="true" />
            <span>{copy.shareWeeklyCardBtn}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] rounded-2xl bg-stone-900 text-sm font-medium text-white dark:bg-stone-100 dark:text-stone-900"
          >
            {copy.close}
          </button>
        </div>
      </div>
    </div>
  );
};

interface IOSInstallModalProps {
  open: boolean;
  copy: Translations;
  onClose: () => void;
}

export const IOSInstallModal: React.FC<IOSInstallModalProps> = ({ open, copy, onClose }) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label={copy.installOnIosTitle}
    >
      <div className="glass-surface w-full max-w-sm rounded-3xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-900/8 dark:bg-white/10 text-stone-800 dark:text-stone-100">
              <Share className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="text-lg font-bold text-stone-900 dark:text-stone-50">
              {copy.installOnIosTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.close}
            className="glass-tile flex h-10 w-10 items-center justify-center rounded-full text-stone-700 dark:text-stone-200"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-2.5 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
          <p>{copy.installOnIosBody1}</p>
          <p>{copy.installOnIosBody2}</p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="min-h-[44px] w-full rounded-2xl bg-stone-900 text-sm font-medium text-white dark:bg-stone-100 dark:text-stone-900"
        >
          {copy.close}
        </button>
      </div>
    </div>
  );
};
