import React, { useEffect, useState } from 'react';
import { User as UserIcon } from 'lucide-react';
import type { AvatarMode } from '../types/wellness';

interface AvatarBadgeProps {
  displayName: string;
  avatarMode: AvatarMode;
  customAvatarDataUrl: string | null;
  googlePhotoUrl: string | null;
  progressPercent?: number;
  ringColorHex?: string | null;
  sizeClass?: string;
}

export const AvatarBadge: React.FC<AvatarBadgeProps> = ({
  displayName,
  avatarMode,
  customAvatarDataUrl,
  googlePhotoUrl,
  progressPercent,
  ringColorHex,
  sizeClass = 'h-12 w-12',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const src =
    avatarMode === 'custom' && customAvatarDataUrl
      ? customAvatarDataUrl
      : avatarMode === 'google' && googlePhotoUrl
      ? googlePhotoUrl
      : null;

  useEffect(() => {
    setImgFailed(false);
  }, [src]);

  const showRing = typeof progressPercent === 'number';
  const clampedPct = Math.max(0, Math.min(100, progressPercent ?? 0));
  const isComplete = showRing && clampedPct >= 100;
  const r = 24;
  const c = 2 * Math.PI * r;
  const dashOffset = c - (clampedPct / 100) * c;

  return (
    <div
      className={`relative ${sizeClass} shrink-0 flex items-center justify-center rounded-full ${
        isComplete ? 'shadow-[0_0_18px_rgba(217,155,38,0.48)]' : ''
      }`}
    >
      {showRing && (
        <svg
          className="pointer-events-none absolute -inset-1 h-[calc(100%+8px)] w-[calc(100%+8px)] -rotate-90"
          viewBox="0 0 54 54"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="nafas-gold-ring" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="50%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>
          <circle
            cx="27"
            cy="27"
            r={r}
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            className="text-stone-900/10 dark:text-white/12"
          />
          <circle
            cx="27"
            cy="27"
            r={r}
            fill="none"
            stroke={isComplete ? 'url(#nafas-gold-ring)' : ringColorHex || '#10B981'}
            strokeWidth={isComplete ? '3' : '2.5'}
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={dashOffset}
            className="transition-all duration-500"
          />
        </svg>
      )}

      <div
        className={`relative h-full w-full overflow-hidden rounded-full border-2 shadow-sm bg-white/70 dark:bg-white/10 backdrop-blur-md flex items-center justify-center ${
          isComplete ? 'border-amber-300/90 dark:border-amber-300/70' : 'border-white/85 dark:border-white/20'
        }`}
      >
        {src && !imgFailed ? (
          <img
            src={src}
            alt={displayName}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <UserIcon
            className="h-5 w-5 text-stone-600 dark:text-stone-300"
            aria-hidden="true"
          />
        )}
      </div>
    </div>
  );
};
