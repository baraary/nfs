import React from 'react';
import type { DuotoneIconId, TintId } from '../types/wellness';
import { renderGlyphGroupA } from './icons/exerciseGlyphsA';
import { renderGlyphGroupB } from './icons/exerciseGlyphsB';
import { renderGlyphGroupC } from './icons/exerciseGlyphsC';

interface DuotoneStyle {
  stroke: string;
  fill: string;
  badgeBg: string;
}

export const TINT_STYLES: Record<TintId, { light: DuotoneStyle; dark: DuotoneStyle }> = {
  sage: {
    light: { stroke: '#2F5D4B', fill: '#97C9B3', badgeBg: 'rgba(151, 201, 179, 0.22)' },
    dark: { stroke: '#9FD9BF', fill: '#4E8C73', badgeBg: 'rgba(159, 217, 191, 0.14)' },
  },
  lavender: {
    light: { stroke: '#463D73', fill: '#BEB4EA', badgeBg: 'rgba(190, 180, 234, 0.25)' },
    dark: { stroke: '#C8BFFF', fill: '#6F64A8', badgeBg: 'rgba(200, 191, 255, 0.15)' },
  },
  blush: {
    light: { stroke: '#7A3B48', fill: '#F0B6C1', badgeBg: 'rgba(240, 182, 193, 0.26)' },
    dark: { stroke: '#F4B8C4', fill: '#9E5564', badgeBg: 'rgba(244, 184, 196, 0.15)' },
  },
  amber: {
    light: { stroke: '#6E4A21', fill: '#EAC793', badgeBg: 'rgba(234, 199, 147, 0.26)' },
    dark: { stroke: '#F2CFA0', fill: '#9B6F39', badgeBg: 'rgba(242, 207, 160, 0.15)' },
  },
  sky: {
    light: { stroke: '#2A556E', fill: '#A8D4EA', badgeBg: 'rgba(168, 212, 234, 0.25)' },
    dark: { stroke: '#9ED6F0', fill: '#4A7E99', badgeBg: 'rgba(158, 214, 240, 0.15)' },
  },
  rose: {
    light: { stroke: '#6E3245', fill: '#E4A8BA', badgeBg: 'rgba(228, 168, 186, 0.26)' },
    dark: { stroke: '#EEB0C4', fill: '#8E4960', badgeBg: 'rgba(238, 176, 196, 0.15)' },
  },
};

interface DuotoneIconProps {
  icon: DuotoneIconId;
  tint?: TintId;
  isDark?: boolean;
  completed?: boolean;
  breathing?: boolean;
  size?: number;
  className?: string;
}

export const DuotoneChallengeIcon: React.FC<DuotoneIconProps> = ({
  icon,
  tint = 'sage',
  isDark = false,
  completed = false,
  breathing = false,
  size = 32,
  className = '',
}) => {
  const palette = TINT_STYLES[tint]?.[isDark ? 'dark' : 'light'] ?? TINT_STYLES.sage.light;

  const glyph =
    renderGlyphGroupA(icon, palette) ??
    renderGlyphGroupB(icon, palette) ??
    renderGlyphGroupC(icon, palette) ??
    renderGlyphGroupA('squats', palette);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      className={`transition-transform duration-300 ${completed ? 'scale-105' : ''} ${
        breathing ? 'animate-breath' : ''
      } ${className}`}
      style={
        completed
          ? { filter: `drop-shadow(0 2px 6px ${palette.fill})` }
          : undefined
      }
      aria-hidden="true"
    >
      {glyph}
    </svg>
  );
};

export const DuotoneNavIcon: React.FC<{
  kind: 'home' | 'challenges' | 'settings' | 'stats' | 'heart';
  active?: boolean;
  size?: number;
}> = ({ kind, active = false, size = 22 }) => {
  const fillOpacity = active ? 0.36 : 0.14;
  const svgClass = `transition-all duration-300 ease-out ${
    active ? 'scale-110' : 'scale-100 opacity-85'
  }`;
  switch (kind) {
    case 'home':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          className={svgClass}
          aria-hidden="true"
        >
          <path
            d="M4 10.5L12 4L20 10.5V19C20 19.8 19.3 20.5 18.5 20.5H5.5C4.7 20.5 4 19.8 4 19V10.5Z"
            fill="currentColor"
            fillOpacity={fillOpacity}
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
            className="transition-all duration-300"
          />
          <path
            d="M9.5 20.5V14.5H14.5V20.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'challenges':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          className={`${svgClass} ${active ? 'rotate-0' : ''}`}
          aria-hidden="true"
        >
          <rect
            x="4"
            y="4"
            width="7"
            height="7"
            rx="2"
            fill="currentColor"
            fillOpacity={fillOpacity}
            stroke="currentColor"
            strokeWidth="1.8"
            className="transition-all duration-300"
          />
          <rect x="13" y="4" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="1.8" />
          <rect x="4" y="13" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="1.8" />
          <rect
            x="13"
            y="13"
            width="7"
            height="7"
            rx="2"
            fill="currentColor"
            fillOpacity={fillOpacity}
            stroke="currentColor"
            strokeWidth="1.8"
            className="transition-all duration-300"
          />
        </svg>
      );
    case 'settings':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          className={`${svgClass} ${active ? 'rotate-45' : 'rotate-0'}`}
          aria-hidden="true"
        >
          <circle
            cx="12"
            cy="12"
            r="8"
            fill="currentColor"
            fillOpacity={fillOpacity}
            className="transition-all duration-300"
          />
          <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M12 4V6M12 18V20M4 12H6M18 12H20M6.3 6.3L7.8 7.8M16.2 16.2L17.7 17.7M17.7 6.3L16.2 7.8M7.8 16.2L6.3 17.7"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'stats':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          className={svgClass}
          aria-hidden="true"
        >
          <rect
            x="4"
            y="4"
            width="16"
            height="16"
            rx="4.5"
            fill="currentColor"
            fillOpacity={fillOpacity}
            stroke="currentColor"
            strokeWidth="1.8"
            className="transition-all duration-300"
          />
          <path
            d="M8.5 15V12M12 15V9M15.5 15V11"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'heart':
    default:
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          className={svgClass}
          aria-hidden="true"
        >
          <path
            d="M12 20C12 20 4.5 15.2 4.5 9.8C4.5 7.2 6.5 5.2 9 5.2C10.5 5.2 11.5 6 12 7C12.5 6 13.5 5.2 15 5.2C17.5 5.2 19.5 7.2 19.5 9.8C19.5 15.2 12 20 12 20Z"
            fill="currentColor"
            fillOpacity={0.25}
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
};
