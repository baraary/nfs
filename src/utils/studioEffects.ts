import type { LanguageCode } from '../types/wellness';
import { toPersianDigits } from './numberFormat';

export type TimeOfDayBand = 'morning' | 'afternoon' | 'evening' | 'night';

export function getTimeOfDayBand(hour: number): TimeOfDayBand {
  if (hour >= 5 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 17) return 'afternoon';
  if (hour >= 17 && hour < 21) return 'evening';
  return 'night';
}

export function isLateNightHour(hour: number): boolean {
  return hour >= 21 || hour < 5;
}

/**
 * Splits multi-line or "---"-separated surprise notes and rotates deterministically
 * based on day + completed count so completing daily challenges surfaces fresh messages.
 */
export function pickDailySurpriseNote(
  rawNote: string,
  completedCount: number,
  todayKey: string
): string {
  const trimmed = rawNote.trim();
  if (!trimmed) return '';

  const parts = trimmed
    .split(/\n\s*---\s*\n|\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  if (parts.length <= 1) return trimmed;
  const daySeed = Number(todayKey.replace(/-/g, '')) || 0;
  const idx = Math.abs(daySeed + completedCount) % parts.length;
  return parts[idx];
}

/**
 * Plays a gentle two-note Pilates singing-bowl chime + light haptic vibration.
 */
export function playCompletionChime(): void {
  try {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate([40, 50, 70]);
    }
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const notes = [528, 659.25];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.14);

      gain.gain.setValueAtTime(0.001, now + idx * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.11, now + idx * 0.14 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.14 + 0.9);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.14);
      osc.stop(now + idx * 0.14 + 0.95);
    });
  } catch {
    // Ignore audio context restrictions when headless or muted
  }
}

/**
 * Soft single cue tone every 15 seconds during timed exercises like Plank.
 */
export function playIntervalBeep(): void {
  try {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(25);
    }
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.06, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.32);
  } catch {
    // ignore
  }
}

export interface WakeLockController {
  release: () => Promise<void>;
}

export async function acquireScreenWakeLock(): Promise<WakeLockController | null> {
  try {
    const nav = navigator as unknown as {
      wakeLock?: { request: (type: 'screen') => Promise<{ release: () => Promise<void> }> };
    };
    if (!nav.wakeLock) return null;
    const sentinel = await nav.wakeLock.request('screen');
    return {
      release: async () => {
        try {
          await sentinel.release();
        } catch {
          // ignore already released
        }
      },
    };
  } catch {
    return null;
  }
}

export function buildReminderICS(reminderTime: string, lang: LanguageCode): string {
  const [hh = '08', mm = '30'] = reminderTime.split(':');
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const dtStart = `${y}${m}${d}T${hh}${mm}00`;
  const summary =
    lang === 'en' ? 'Nafas Daily Pilates & Wellness Challenge' : 'نفس · چالش روزانه پیلاتس و سلامتی';
  const desc =
    lang === 'en'
      ? 'Time for your daily squats, plank, and Pilates rhythm.'
      : 'وقت تمرین روزانه و همراهی با چالش‌های سلامتی امروز است.';

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Nafas Wellness//Daily Challenge//FA',
    'BEGIN:VEVENT',
    `UID:nafas-daily-reminder-${y}${m}${d}@nafas.local`,
    `DTSTAMP:${y}${m}${d}T000000Z`,
    `DTSTART:${dtStart}`,
    'DURATION:PT15M',
    'RRULE:FREQ=DAILY',
    `SUMMARY:${summary}`,
    `DESCRIPTION:${desc}`,
    'BEGIN:VALARM',
    'TRIGGER:-PT0M',
    'ACTION:DISPLAY',
    `DESCRIPTION:${summary}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

export function downloadReminderICS(reminderTime: string, lang: LanguageCode): void {
  const content = buildReminderICS(reminderTime, lang);
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'nafas-daily-reminder.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadJsonFile(filename: string, content: string): void {
  const blob = new Blob([content], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function generateWeeklySummaryPng(params: {
  displayName: string;
  streak: number;
  overallPercent: number;
  lang: LanguageCode;
  dayRatios: Array<{ label: string; ratio: number; isRest?: boolean }>;
  isDark: boolean;
}): Promise<void> {
  const { displayName, streak, overallPercent, lang, dayRatios, isDark } = params;
  const width = 900;
  const height = 1120;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Ambient mesh gradient backdrop
  const bgGrad = ctx.createLinearGradient(0, 0, width, height);
  if (isDark) {
    bgGrad.addColorStop(0, '#1C1917');
    bgGrad.addColorStop(0.5, '#25212E');
    bgGrad.addColorStop(1, '#18231E');
  } else {
    bgGrad.addColorStop(0, '#FEE0CE');
    bgGrad.addColorStop(0.5, '#E2D9F8');
    bgGrad.addColorStop(1, '#D4ECE0');
  }
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Glass card frame
  const pad = 64;
  const cardW = width - pad * 2;
  const cardH = height - pad * 2;
  ctx.fillStyle = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.72)';
  ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.92)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(pad, pad, cardW, cardH, 48);
  ctx.fill();
  ctx.stroke();

  const textPrimary = isDark ? '#F5F5F4' : '#1C1917';
  const textMuted = isDark ? '#A8A29E' : '#57534E';
  const fontFamily = "'Vazirmatn', 'Plus Jakarta Sans', sans-serif";

  ctx.textAlign = 'center';
  ctx.fillStyle = textMuted;
  ctx.font = `600 28px ${fontFamily}`;
  ctx.fillText(
    lang === 'fa' ? 'نفس · گزارش هفتگی استودیو سلامتی' : 'Nafas · Weekly Wellness Rhythm',
    width / 2,
    170
  );

  ctx.fillStyle = textPrimary;
  ctx.font = `700 46px ${fontFamily}`;
  ctx.fillText(displayName, width / 2, 245);

  // Streak & Percent stat cards
  ctx.fillStyle = isDark ? 'rgba(255,255,255,0.09)' : 'rgba(255,255,255,0.82)';
  ctx.beginPath();
  ctx.roundRect(120, 315, 660, 170, 32);
  ctx.fill();

  const streakText =
    lang === 'fa'
      ? `${toPersianDigits(streak)} روز متوالی`
      : `${streak} day streak`;
  const pctText =
    lang === 'fa' ? `${toPersianDigits(overallPercent)}٪ امروز` : `${overallPercent}% Today`;

  ctx.fillStyle = textPrimary;
  ctx.font = `700 44px ${fontFamily}`;
  ctx.fillText(streakText, width / 2, 390);

  ctx.fillStyle = isDark ? '#6EE7B7' : '#047857';
  ctx.font = `600 30px ${fontFamily}`;
  ctx.fillText(pctText, width / 2, 448);

  // 7-day bars
  const barAreaX = 130;
  const barAreaW = 640;
  const barBaseY = 830;
  const maxBarH = 260;
  const colW = barAreaW / Math.max(1, dayRatios.length);

  dayRatios.forEach((d, i) => {
    const cx = barAreaX + i * colW + colW / 2;
    const bw = 44;
    ctx.fillStyle = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(28,25,23,0.07)';
    ctx.beginPath();
    ctx.roundRect(cx - bw / 2, barBaseY - maxBarH, bw, maxBarH, 18);
    ctx.fill();

    const fillH = Math.max(d.ratio > 0 ? 32 : 0, Math.round(d.ratio * maxBarH));
    if (fillH > 0) {
      ctx.fillStyle = d.isRest
        ? '#38BDF8'
        : d.ratio >= 1
        ? '#10B981'
        : isDark
        ? '#D6D3D1'
        : '#44403C';
      ctx.beginPath();
      ctx.roundRect(cx - bw / 2, barBaseY - fillH, bw, fillH, 18);
      ctx.fill();
    }

    ctx.fillStyle = textMuted;
    ctx.font = `600 24px ${fontFamily}`;
    ctx.fillText(d.label, cx, barBaseY + 46);
  });

  ctx.fillStyle = textMuted;
  ctx.font = `500 24px ${fontFamily}`;
  ctx.fillText(
    lang === 'fa' ? 'تداوم آرام هر روز معجزه می‌سازد' : 'Calm daily consistency builds lasting strength',
    width / 2,
    985
  );

  await new Promise<void>((resolve) => {
    canvas.toBlob(async (blob) => {
      if (!blob) {
        resolve();
        return;
      }
      const file = new File([blob], 'nafas-weekly-summary.png', { type: 'image/png' });
      try {
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: lang === 'fa' ? 'گزارش هفتگی نفس' : 'Nafas Weekly Summary',
          });
          resolve();
          return;
        }
      } catch {
        // Fallback to download if share sheet dismissed
      }
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'nafas-weekly-summary.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      resolve();
    }, 'image/png');
  });
}

/**
 * Extracts a gentle warm/cool dominant hex color from an avatar image for studio ring harmony.
 */
export function extractAvatarAccentHex(src: string): Promise<string | null> {
  return new Promise((resolve) => {
    try {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = 16;
          canvas.height = 16;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(null);
            return;
          }
          ctx.drawImage(img, 0, 0, 16, 16);
          const data = ctx.getImageData(0, 0, 16, 16).data;
          let r = 0;
          let g = 0;
          let b = 0;
          let count = 0;
          for (let i = 0; i < data.length; i += 4) {
            if (data[i + 3] < 128) continue;
            r += data[i];
            g += data[i + 1];
            b += data[i + 2];
            count++;
          }
          if (!count) {
            resolve(null);
            return;
          }
          const toHex = (v: number) =>
            Math.max(40, Math.min(220, Math.round(v / count)))
              .toString(16)
              .padStart(2, '0');
          resolve(`#${toHex(r)}${toHex(g)}${toHex(b)}`);
        } catch {
          resolve(null);
        }
      };
      img.onerror = () => resolve(null);
      img.src = src;
    } catch {
      resolve(null);
    }
  });
}
