import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Pause, Play, Wind, X } from 'lucide-react';
import type { LanguageCode, TintId } from '../types/wellness';
import type { Translations } from '../utils/i18n';
import { formatNumber } from '../utils/numberFormat';
import { playIntervalBeep } from '../utils/studioEffects';

interface RollingNumberProps {
  value: string | number;
  className?: string;
}

export const RollingNumber: React.FC<RollingNumberProps> = ({ value, className = '' }) => {
  const keyStr = String(value);
  return (
    <span className={`relative inline-flex overflow-hidden align-baseline ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={keyStr}
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -8, opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="inline-block"
        >
          {keyStr}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

const BURST_COLORS: Record<TintId, string[]> = {
  sage: ['#6E9A84', '#97C9B3', '#F3D299'],
  lavender: ['#8E84B8', '#BEB4EA', '#F0B6C1'],
  blush: ['#D88B98', '#F0B6C1', '#F7D89C'],
  amber: ['#C99559', '#EAC793', '#97C9B3'],
  sky: ['#639BB5', '#A8D4EA', '#C8BFFF'],
  rose: ['#B87283', '#E4A8BA', '#EAC793'],
};

const PARTICLES = [
  { angle: -145, dist: 34, size: 6 },
  { angle: -100, dist: 40, size: 7 },
  { angle: -55, dist: 38, size: 5 },
  { angle: -15, dist: 32, size: 6 },
  { angle: 25, dist: 36, size: 5 },
  { angle: 155, dist: 32, size: 6 },
];

export const ConfettiBurst: React.FC<{ active: boolean; tint: TintId }> = ({ active, tint }) => {
  const [burstKey, setBurstKey] = useState(0);
  const [wasActive, setWasActive] = useState(active);

  useEffect(() => {
    if (active && !wasActive) {
      setBurstKey((k) => k + 1);
    }
    setWasActive(active);
  }, [active, wasActive]);

  if (burstKey === 0) return null;
  const palette = BURST_COLORS[tint] ?? BURST_COLORS.sage;

  return (
    <span
      key={burstKey}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible"
    >
      {PARTICLES.map((p, idx) => {
        const rad = (p.angle * Math.PI) / 180;
        const x = Math.round(Math.cos(rad) * p.dist);
        const y = Math.round(Math.sin(rad) * p.dist);
        return (
          <motion.span
            key={idx}
            initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
            animate={{ x, y, scale: 1.15, opacity: 0 }}
            transition={{ duration: 0.72, ease: 'easeOut' }}
            style={{
              width: p.size,
              height: p.size,
              backgroundColor: palette[idx % palette.length],
            }}
            className="absolute rounded-full"
          />
        );
      })}
    </span>
  );
};

interface BreathPacerModalProps {
  open: boolean;
  lang: LanguageCode;
  copy: Translations;
  onClose: () => void;
}

type BreathPhase = 'inhale' | 'hold' | 'exhale';
const PHASE_SECONDS: Record<BreathPhase, number> = {
  inhale: 4,
  hold: 7,
  exhale: 8,
};

export const BreathPacerModal: React.FC<BreathPacerModalProps> = ({
  open,
  lang,
  copy,
  onClose,
}) => {
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState<BreathPhase>('inhale');
  const [secLeft, setSecLeft] = useState(4);
  const [cycles, setCycles] = useState(0);

  useEffect(() => {
    if (!open) {
      setRunning(false);
      setPhase('inhale');
      setSecLeft(4);
      setCycles(0);
    }
  }, [open]);

  useEffect(() => {
    if (!open || !running) return;
    const id = window.setInterval(() => {
      setSecLeft((prev) => {
        if (prev > 1) return prev - 1;
        playIntervalBeep();
        setPhase((cur) => {
          if (cur === 'inhale') {
            setSecLeft(PHASE_SECONDS.hold);
            return 'hold';
          }
          if (cur === 'hold') {
            setSecLeft(PHASE_SECONDS.exhale);
            return 'exhale';
          }
          setCycles((c) => c + 1);
          setSecLeft(PHASE_SECONDS.inhale);
          return 'inhale';
        });
        return 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [open, running]);

  if (!open) return null;

  const phaseLabel =
    phase === 'inhale'
      ? copy.breathInhale
      : phase === 'hold'
      ? copy.breathHold
      : copy.breathExhale;

  const ringScale = !running ? 0.92 : phase === 'inhale' ? 1.16 : phase === 'hold' ? 1.18 : 0.84;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-md p-4"
      role="dialog"
      aria-modal="true"
      aria-label={copy.breathPacerTitle}
    >
      <div className="glass-surface w-full max-w-sm rounded-3xl p-6 space-y-5 text-center">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-500/15 text-teal-700 dark:text-teal-300">
              <Wind className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
            <h2 className="text-base font-bold text-stone-900 dark:text-stone-50">
              {copy.breathPacerTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.close}
            className="glass-tile flex h-9 w-9 items-center justify-center rounded-full text-stone-700 dark:text-stone-200"
          >
            <X className="h-4.5 w-4.5" aria-hidden="true" />
          </button>
        </div>

        <p className="text-xs text-stone-600 dark:text-stone-300">{copy.breathPacerSubtitle}</p>

        <div className="relative mx-auto flex h-44 w-44 items-center justify-center">
          <motion.div
            animate={{ scale: ringScale }}
            transition={{
              duration: phase === 'inhale' ? 4 : phase === 'exhale' ? 8 : 0.6,
              ease: 'easeInOut',
            }}
            className="absolute inset-4 rounded-full bg-gradient-to-br from-teal-300/45 via-sky-200/45 to-emerald-300/45 dark:from-teal-500/30 dark:via-sky-500/25 dark:to-emerald-500/25 blur-[2px] border border-white/60 dark:border-white/20"
          />
          <div className="relative z-10 flex flex-col items-center">
            <span className="text-sm font-semibold text-stone-800 dark:text-stone-100">
              {phaseLabel}
            </span>
            <span className="mt-1 text-4xl font-bold text-stone-900 dark:text-stone-50 tabular-nums">
              {formatNumber(secLeft, lang)}
            </span>
          </div>
        </div>

        {cycles > 0 && (
          <p className="text-xs font-medium text-teal-800 dark:text-teal-300 tabular-nums">
            {copy.breathCyclesDone(cycles)}
          </p>
        )}

        <button
          type="button"
          onClick={() => {
            if (!running) {
              setPhase('inhale');
              setSecLeft(4);
            }
            setRunning((r) => !r);
          }}
          className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl bg-stone-900 text-sm font-medium text-white dark:bg-stone-100 dark:text-stone-900 transition-transform active:scale-95"
        >
          {running ? (
            <Pause className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Play className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{running ? copy.breathStop : copy.breathStart}</span>
        </button>
      </div>
    </div>
  );
};
