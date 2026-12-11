import React, { useEffect, useState } from 'react';
import {
  Check,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Timer,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { ChallengeItem, LanguageCode } from '../types/wellness';
import type { Translations } from '../utils/i18n';
import { formatNumber } from '../utils/numberFormat';
import {
  acquireScreenWakeLock,
  playCompletionChime,
  playIntervalBeep,
  type WakeLockController,
} from '../utils/studioEffects';
import { calculateChallengeProgress, calculateChallengeSets } from '../utils/wellnessLogic';
import { DuotoneChallengeIcon, TINT_STYLES } from './DuotoneIcons';
import { RollingNumber } from './MotionWidgets';

interface ChallengeSheetProps {
  item: ChallengeItem | null;
  currentValue: number;
  dailyNote: string;
  isDark: boolean;
  lang: LanguageCode;
  copy: Translations;
  onClose: () => void;
  onSetProgress: (challengeId: string, nextValue: number) => void;
  onStep: (challengeId: string, delta?: number) => void;
  onToggleComplete: (challengeId: string) => void;
  onSetChallengeNote: (challengeId: string, note: string) => void;
}

export const ChallengeSheet: React.FC<ChallengeSheetProps> = ({
  item,
  currentValue,
  dailyNote,
  isDark,
  lang,
  copy,
  onClose,
  onSetProgress,
  onStep,
  onToggleComplete,
  onSetChallengeNote,
}) => {
  const [timerRunning, setTimerRunning] = useState(false);
  const [prepCountdown, setPrepCountdown] = useState<number | null>(null);
  const [intervalBeepEnabled, setIntervalBeepEnabled] = useState(true);
  const [confirmReset, setConfirmReset] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [restSeconds, setRestSeconds] = useState<number | null>(null);

  useEffect(() => {
    setTimerRunning(false);
    setPrepCountdown(null);
    setConfirmReset(false);
    setFocusMode(false);
    setRestSeconds(null);
  }, [item?.id]);

  // Wake Lock when countdown, workout timer, or rest timer is active
  useEffect(() => {
    if (!timerRunning && prepCountdown === null && restSeconds === null) return;
    let controller: WakeLockController | null = null;
    let active = true;
    void acquireScreenWakeLock().then((ctrl) => {
      if (active) {
        controller = ctrl;
      } else {
        void ctrl?.release();
      }
    });
    return () => {
      active = false;
      void controller?.release();
    };
  }, [timerRunning, prepCountdown, restSeconds]);

  // 3-2-1 Preparation Countdown before timed workout begins
  useEffect(() => {
    if (prepCountdown === null) return;
    if (prepCountdown <= 0) {
      setPrepCountdown(null);
      setTimerRunning(true);
      if (intervalBeepEnabled) playIntervalBeep();
      return;
    }
    const id = window.setTimeout(() => {
      if (intervalBeepEnabled) playIntervalBeep();
      setPrepCountdown((prev) => (prev !== null ? prev - 1 : null));
    }, 1000);
    return () => window.clearTimeout(id);
  }, [prepCountdown, intervalBeepEnabled]);

  // Main workout timer tick + soft 15-second cue beep
  useEffect(() => {
    if (!item || !timerRunning || item.mode !== 'seconds') return;
    if (currentValue >= item.target) {
      setTimerRunning(false);
      return;
    }
    const id = window.setInterval(() => {
      const nextVal = currentValue + 1;
      if (intervalBeepEnabled && nextVal > 0 && nextVal < item.target && nextVal % 15 === 0) {
        playIntervalBeep();
      }
      onStep(item.id, 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [item, timerRunning, currentValue, intervalBeepEnabled, onStep]);

  // 30s Rest countdown tick
  useEffect(() => {
    if (restSeconds === null) return;
    if (restSeconds <= 0) {
      playCompletionChime();
      setRestSeconds(null);
      return;
    }
    const id = window.setInterval(() => {
      setRestSeconds((prev) => (prev !== null ? prev - 1 : null));
    }, 1000);
    return () => window.clearInterval(id);
  }, [restSeconds]);

  if (!item) return null;

  const title = lang === 'en' ? item.titleEn : item.titleFa;
  const unit = item.mode === 'seconds' ? copy.secondsUnit : copy.repsUnit;
  const { percent, isDone } = calculateChallengeProgress(item, currentValue);
  const { setsCount, perSet, completedSets } = calculateChallengeSets(item, currentValue);
  const tintStyle = TINT_STYLES[item.tint]?.[isDark ? 'dark' : 'light'] ?? TINT_STYLES.sage.light;

  const ringRadius = focusMode ? 76 : 54;
  const circumference = 2 * Math.PI * ringRadius;
  const dashOffset = circumference - (percent / 100) * circumference;

  const handleToggleTimer = () => {
    if (timerRunning) {
      setTimerRunning(false);
      return;
    }
    if (prepCountdown !== null) {
      setPrepCountdown(null);
      return;
    }
    // Start a calm 3-2-1 prep countdown so user can place the phone down
    setPrepCountdown(3);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-md p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className={`glass-surface w-full max-h-[92dvh] overflow-y-auto transition-all ${
          focusMode
            ? 'h-full sm:h-auto sm:max-w-xl rounded-none sm:rounded-3xl flex flex-col justify-between p-6 sm:p-8'
            : 'max-w-md rounded-t-3xl sm:rounded-3xl p-6 pb-8 sm:pb-6 space-y-5'
        }`}
      >
        {!focusMode && (
          <div className="mx-auto h-1.5 w-10 rounded-full bg-stone-400/40 sm:hidden" aria-hidden="true" />
        )}

        <div className="flex items-center justify-between gap-2">
          <h2 className="text-xl font-bold text-stone-900 dark:text-stone-50 truncate">{title}</h2>
          <div className="flex items-center gap-2 shrink-0">
            {item.mode === 'seconds' && (
              <button
                type="button"
                onClick={() => setIntervalBeepEnabled((b) => !b)}
                aria-label={copy.intervalBeepToggle}
                title={copy.intervalBeepToggle}
                aria-pressed={intervalBeepEnabled}
                className="glass-tile flex h-11 w-11 items-center justify-center rounded-full text-stone-700 dark:text-stone-200 hover:scale-105 transition-transform"
              >
                {intervalBeepEnabled ? (
                  <Volume2 className="h-4.5 w-4.5" aria-hidden="true" />
                ) : (
                  <VolumeX className="h-4.5 w-4.5 opacity-60" aria-hidden="true" />
                )}
              </button>
            )}
            <button
              type="button"
              onClick={() => setFocusMode((f) => !f)}
              aria-label={focusMode ? copy.focusModeClose : copy.focusModeOpen}
              className="glass-tile flex h-11 w-11 items-center justify-center rounded-full text-stone-700 dark:text-stone-200 hover:scale-105 transition-transform"
            >
              {focusMode ? (
                <Minimize2 className="h-4.5 w-4.5" aria-hidden="true" />
              ) : (
                <Maximize2 className="h-4.5 w-4.5" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={copy.close}
              className="glass-tile flex h-11 w-11 items-center justify-center rounded-full text-stone-700 dark:text-stone-200 hover:scale-105 transition-transform"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex flex-col items-center py-1">
          <div
            className={`relative flex items-center justify-center ${
              focusMode ? 'h-52 w-52' : 'h-36 w-36'
            }`}
          >
            <svg
              className={`-rotate-90 ${focusMode ? 'h-52 w-52' : 'h-36 w-36'}`}
              viewBox={focusMode ? '0 0 180 180' : '0 0 128 128'}
              aria-hidden="true"
            >
              <circle
                cx={focusMode ? 90 : 64}
                cy={focusMode ? 90 : 64}
                r={ringRadius}
                fill="none"
                stroke="currentColor"
                strokeWidth={focusMode ? 10 : 8}
                className="text-stone-900/10 dark:text-white/12"
              />
              <circle
                cx={focusMode ? 90 : 64}
                cy={focusMode ? 90 : 64}
                r={ringRadius}
                fill="none"
                stroke={tintStyle.stroke}
                strokeWidth={focusMode ? 10 : 8}
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                className="transition-all duration-300"
              />
            </svg>
            <div
              className={`absolute flex items-center justify-center rounded-full ${
                focusMode ? 'h-32 w-32' : 'h-24 w-24'
              }`}
              style={{ backgroundColor: tintStyle.badgeBg }}
            >
              <DuotoneChallengeIcon
                icon={item.icon}
                tint={item.tint}
                isDark={isDark}
                completed={isDone}
                breathing={timerRunning}
                size={focusMode ? 64 : 46}
              />
            </div>
          </div>

          {prepCountdown !== null ? (
            <p
              data-testid="prep-countdown-label"
              className="mt-4 text-2xl font-bold text-amber-700 dark:text-amber-300 tabular-nums animate-pulse"
            >
              {copy.prepCountdownLabel(prepCountdown)}
            </p>
          ) : (
            <p
              className={`mt-4 font-bold text-stone-900 dark:text-stone-50 tabular-nums ${
                focusMode ? 'text-5xl' : 'text-3xl'
              }`}
            >
              <RollingNumber value={formatNumber(currentValue, lang)} />{' '}
              <span className="text-base font-normal text-stone-500 dark:text-stone-400">
                / {formatNumber(item.target, lang)} {unit}
              </span>
            </p>
          )}

          {setsCount > 1 && (
            <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5">
              {Array.from({ length: setsCount }, (_, idx) => {
                const setDone = idx < completedSets;
                const setTarget = Math.min(item.target, (idx + 1) * perSet);
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onSetProgress(item.id, setDone ? idx * perSet : setTarget)}
                    aria-pressed={setDone}
                    className={`min-h-[32px] rounded-xl px-3 text-xs font-medium transition-colors tabular-nums ${
                      setDone
                        ? 'bg-emerald-600/18 text-emerald-800 dark:bg-emerald-400/22 dark:text-emerald-200'
                        : 'glass-tile text-stone-700 dark:text-stone-200'
                    }`}
                  >
                    {copy.setLabel(idx + 1)}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="space-y-3">
          {item.mode === 'seconds' ? (
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleToggleTimer}
                disabled={isDone}
                className="flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-stone-900 px-4 py-3 text-sm font-medium text-white dark:bg-stone-100 dark:text-stone-900 disabled:opacity-45 transition-transform active:scale-95"
              >
                {timerRunning || prepCountdown !== null ? (
                  <Pause className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Play className="h-4 w-4" aria-hidden="true" />
                )}
                <span>
                  {prepCountdown !== null
                    ? copy.cancel
                    : timerRunning
                    ? copy.pauseTimer
                    : copy.startTimer}
                </span>
              </button>
              <button
                type="button"
                onClick={() => onStep(item.id, item.step)}
                disabled={isDone}
                className="glass-tile flex min-h-[48px] items-center justify-center rounded-2xl px-4 py-3 text-sm font-medium text-stone-900 dark:text-stone-100 disabled:opacity-45 tabular-nums"
              >
                {copy.addStep(item.step, unit)}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onStep(item.id, item.step)}
                disabled={isDone}
                className="flex min-h-[48px] items-center justify-center rounded-2xl bg-stone-900 px-4 py-3 text-sm font-medium text-white dark:bg-stone-100 dark:text-stone-900 disabled:opacity-45 transition-transform active:scale-95 tabular-nums"
              >
                {copy.addStep(item.step, unit)}
              </button>
              <button
                type="button"
                onClick={() => onStep(item.id, 1)}
                disabled={isDone}
                className="glass-tile flex min-h-[48px] items-center justify-center rounded-2xl px-4 py-3 text-sm font-medium text-stone-900 dark:text-stone-100 disabled:opacity-45 tabular-nums"
              >
                +{formatNumber(1, lang)} {unit}
              </button>
            </div>
          )}

          {/* 30-second Rest Timer between sets */}
          <button
            type="button"
            onClick={() => setRestSeconds((prev) => (prev === null ? 30 : null))}
            className={`flex min-h-[42px] w-full items-center justify-center gap-2 rounded-2xl px-4 text-xs font-medium transition-colors tabular-nums ${
              restSeconds !== null
                ? 'bg-amber-500/18 text-amber-900 dark:bg-amber-400/20 dark:text-amber-200'
                : 'glass-tile text-stone-700 dark:text-stone-200'
            }`}
          >
            <Timer className="h-4 w-4" aria-hidden="true" />
            <span>
              {restSeconds !== null ? copy.restTimerRunning(restSeconds) : copy.restTimerBtn}
            </span>
          </button>

          {/* One-line Today's Workout Note */}
          <div>
            <label
              htmlFor="daily-exercise-note"
              className="block text-[11px] font-medium text-stone-500 dark:text-stone-400 mb-1"
            >
              {copy.dailyNoteLabel}
            </label>
            <input
              id="daily-exercise-note"
              type="text"
              maxLength={140}
              value={dailyNote}
              onChange={(e) => onSetChallengeNote(item.id, e.target.value)}
              placeholder={copy.dailyNotePlaceholder}
              className="w-full min-h-[38px] rounded-xl border border-stone-900/10 dark:border-white/15 bg-white/65 dark:bg-white/6 px-3 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-stone-400"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                setTimerRunning(false);
                setPrepCountdown(null);
                onToggleComplete(item.id);
              }}
              className={`flex min-h-[44px] items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors ${
                isDone
                  ? 'bg-emerald-600/18 text-emerald-800 dark:bg-emerald-400/20 dark:text-emerald-200'
                  : 'glass-tile text-stone-800 dark:text-stone-100'
              }`}
            >
              <Check className="h-4 w-4" aria-hidden="true" />
              <span>{isDone ? copy.quickDone : copy.completeNow}</span>
            </button>

            {confirmReset ? (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setTimerRunning(false);
                    setPrepCountdown(null);
                    setConfirmReset(false);
                    onSetProgress(item.id, 0);
                  }}
                  className="flex-1 min-h-[44px] rounded-2xl bg-rose-600 px-2 text-xs font-medium text-white"
                >
                  {copy.resetConfirmYes}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="glass-tile min-h-[44px] rounded-2xl px-2.5 text-xs font-medium text-stone-700 dark:text-stone-200"
                >
                  {copy.cancel}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  if (isDone || currentValue > 0) {
                    setConfirmReset(true);
                  } else {
                    setTimerRunning(false);
                    onSetProgress(item.id, 0);
                  }
                }}
                className="glass-tile flex min-h-[44px] items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-medium text-stone-700 dark:text-stone-300"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>{copy.resetToday}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
