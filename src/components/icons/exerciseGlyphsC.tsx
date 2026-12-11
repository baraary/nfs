import React from 'react';
import type { GlyphPalette } from './exerciseGlyphsA';

export function renderGlyphGroupC(id: string, p: GlyphPalette): React.ReactNode | null {
  switch (id) {
    // ================= 1. MORE SQUATS & LOWER BODY (+8) =================
    case 'bulgarian-split-squat':
      return (
        <>
          <rect x="6" y="21" width="7" height="7" rx="1.5" fill={p.fill} fillOpacity={0.55} stroke={p.stroke} strokeWidth="1.6" />
          <circle cx="21" cy="8.5" r="2.6" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M21 11.5V19L25.5 22.5V28.5M21 19L12.5 22L9.5 21" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'box-squat':
      return (
        <>
          <rect x="13" y="21.5" width="10" height="7" rx="2" fill={p.fill} fillOpacity={0.55} stroke={p.stroke} strokeWidth="1.6" />
          <circle cx="18" cy="8.5" r="2.7" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M18 11.5V19.5L12 21V28.5M18 19.5L24 21V28.5M14 15H22" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'cossack-squat':
      return (
        <>
          <ellipse cx="18" cy="28.5" rx="12" ry="2.5" fill={p.fill} fillOpacity={0.45} />
          <circle cx="12.5" cy="11" r="2.6" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M12.5 14L13.5 20.5L9.5 24L11 28.5M13.5 20.5L28 28.5M13 17H19" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'squat-hold':
      return (
        <>
          <circle cx="18" cy="18" r="10.5" fill={p.fill} fillOpacity={0.28} />
          <circle cx="18" cy="10" r="2.6" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M12 15.5H24M18 13V20.5M18 20.5L13 22.5V28M18 20.5L23 22.5V28" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'good-morning':
      return (
        <>
          <ellipse cx="18" cy="29" rx="9" ry="2.3" fill={p.fill} fillOpacity={0.45} />
          <circle cx="25.5" cy="14" r="2.6" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M14 17.5L22.5 15M14 17.5V28.5M16 17.5V28.5M20 13.5L22 10.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'romanian-deadlift':
      return (
        <>
          <rect x="20" y="21" width="6" height="4" rx="1.5" fill={p.fill} stroke={p.stroke} strokeWidth="1.6" />
          <circle cx="25" cy="12" r="2.6" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M13 17L22 14M13 17L12 28.5M15 17L16.5 28.5M21 14.5L22.5 21" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'hip-thrust':
      return (
        <>
          <rect x="6" y="18" width="7" height="10" rx="2" fill={p.fill} fillOpacity={0.55} stroke={p.stroke} strokeWidth="1.6" />
          <circle cx="11.5" cy="12.5" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M12.5 16L22 17L26.5 28M22 17L29 28" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'glute-kickback':
      return (
        <>
          <path d="M7 28H29" stroke={p.fill} strokeWidth="3" strokeLinecap="round" />
          <circle cx="23.5" cy="14.5" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M22 17.5V27.5M22 19H14L15 27.5M14 19L7.5 12" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );

    // ================= 2. MORE PUSH-UPS & UPPER BODY (+8) =================
    case 'hindu-pushup':
      return (
        <>
          <path d="M6 27.5H30" stroke={p.fill} strokeWidth="3" strokeLinecap="round" />
          <circle cx="25" cy="17" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M8.5 26.5L15 13L22 20.5L25.5 26.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M17 11C20 11 23 12.5 24 14.5" stroke={p.stroke} strokeWidth="1.4" strokeLinecap="round" strokeDasharray="2 2" />
        </>
      );
    case 'archer-pushup':
      return (
        <>
          <path d="M6 27H30" stroke={p.fill} strokeWidth="3" strokeLinecap="round" />
          <circle cx="18" cy="13.5" r="2.6" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M9 26L15 18H21L27 26M15 18V26" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'spiderman-pushup':
      return (
        <>
          <path d="M6 27H30" stroke={p.fill} strokeWidth="3" strokeLinecap="round" />
          <circle cx="26" cy="16" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M9 25.5L23.5 19.5V26M16.5 22.5L21 15L23.5 19" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'clap-pushup':
      return (
        <>
          <path d="M6 27.5H30" stroke={p.fill} strokeWidth="3" strokeLinecap="round" />
          <circle cx="26" cy="11.5" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M9 26.5L23.5 15L22.5 21.5M23.5 15L26 21" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M21 19L19 17.5M27 19L29 17.5" stroke={p.stroke} strokeWidth="1.4" strokeLinecap="round" />
        </>
      );
    case 'staggered-pushup':
      return (
        <>
          <path d="M6 27H30" stroke={p.fill} strokeWidth="3" strokeLinecap="round" />
          <circle cx="26.5" cy="14.5" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M8.5 26L24 18.5M20 20.5V26M24.5 18.5L26.5 26" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'superman':
      return (
        <>
          <path d="M7 25.5H29" stroke={p.fill} strokeWidth="3" strokeLinecap="round" />
          <circle cx="25.5" cy="14" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M8 16C13 21.5 20 21.5 24.5 17.5L29 14" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'bent-over-row':
      return (
        <>
          <circle cx="22.5" cy="17.5" r="2.5" fill={p.fill} fillOpacity={0.7} stroke={p.stroke} strokeWidth="1.6" />
          <circle cx="25" cy="10.5" r="2.6" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M13.5 17.5L22.5 13M13.5 17.5L12.5 28.5M15.5 17L16.5 28.5M19 15L22.5 17.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'lateral-raise':
      return (
        <>
          <ellipse cx="18" cy="29" rx="8" ry="2.3" fill={p.fill} fillOpacity={0.45} />
          <circle cx="18" cy="8.5" r="2.7" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M18 12V20.5M7 14H29M18 20.5L15 28.5M18 20.5L21 28.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="7" cy="14" r="1.8" fill={p.fill} stroke={p.stroke} strokeWidth="1.4" />
          <circle cx="29" cy="14" r="1.8" fill={p.fill} stroke={p.stroke} strokeWidth="1.4" />
        </>
      );

    // ================= 3. MORE PLANKS & CORE (+8) =================
    case 'plank-up-down':
      return (
        <>
          <path d="M6 27H30" stroke={p.fill} strokeWidth="3" strokeLinecap="round" />
          <circle cx="26" cy="13.5" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M8.5 26L24 17.5L25.5 26M19 20V26H22" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16 11V15M14.5 12.5L16 11L17.5 12.5" stroke={p.stroke} strokeWidth="1.4" strokeLinecap="round" />
        </>
      );
    case 'side-plank-dip':
      return (
        <>
          <path d="M7 27H29" stroke={p.fill} strokeWidth="3" strokeLinecap="round" />
          <circle cx="10.5" cy="12" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M10.5 18V26H13.5M11.5 16L19 21.5L27 26" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M19 14V18.5M17.5 17L19 18.5L20.5 17" stroke={p.stroke} strokeWidth="1.4" strokeLinecap="round" />
        </>
      );
    case 'star-plank':
      return (
        <>
          <circle cx="18" cy="18" r="10.5" fill={p.fill} fillOpacity={0.28} />
          <circle cx="11" cy="12.5" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M12 18V27.5M12 18L26.5 27.5M12 18L23 11M18 22L25 18" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'v-ups':
      return (
        <>
          <ellipse cx="18" cy="28" rx="8" ry="2.2" fill={p.fill} fillOpacity={0.45} />
          <circle cx="10" cy="13" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M11.5 16L17.5 26L26 11.5M14 14.5L20 11.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'flutter-kicks':
      return (
        <>
          <path d="M6 27H30" stroke={p.fill} strokeWidth="3" strokeLinecap="round" />
          <circle cx="9.5" cy="19.5" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M8 25H19L28 19M19 25L28 24" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'scissor-kicks':
      return (
        <>
          <path d="M6 27.5H30" stroke={p.fill} strokeWidth="3" strokeLinecap="round" />
          <circle cx="9.5" cy="20" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M8.5 25.5H18L26 15M18 25.5L27 21.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'heel-touches':
      return (
        <>
          <path d="M6 27.5H30" stroke={p.fill} strokeWidth="3" strokeLinecap="round" />
          <circle cx="10.5" cy="17.5" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M11.5 21L17 26L21.5 18.5L24.5 26M14 21.5L23.5 25.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'bear-crawl':
      return (
        <>
          <path d="M6 27.5H30" stroke={p.fill} strokeWidth="3" strokeLinecap="round" />
          <circle cx="25.5" cy="14" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M23.5 17.5V26.5M23.5 18H13.5L12 22.5H15.5V26.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );

    // ================= 4. MORE PILATES MAT (+8) =================
    case 'pilates-jackknife':
      return (
        <>
          <path d="M6 28H30" stroke={p.fill} strokeWidth="3" strokeLinecap="round" />
          <circle cx="10.5" cy="23.5" r="2.4" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M12.5 26.5H19V11M19 11L22.5 7.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'pilates-corkscrew':
      return (
        <>
          <ellipse cx="22" cy="12" rx="6" ry="3" fill={p.fill} fillOpacity={0.35} stroke={p.stroke} strokeWidth="1.4" strokeDasharray="2 2" />
          <circle cx="9.5" cy="23.5" r="2.4" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M10 27H19.5L22 12" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'pilates-open-leg-rocker':
      return (
        <>
          <ellipse cx="18" cy="28" rx="9" ry="2.2" fill={p.fill} fillOpacity={0.45} />
          <circle cx="13" cy="11.5" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M13.5 14.5L17 25L26 12M15 16L22 14.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'pilates-seal':
      return (
        <>
          <circle cx="18" cy="19.5" r="8.5" fill={p.fill} fillOpacity={0.32} />
          <circle cx="16" cy="11.5" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M16 14.5C12.5 18 12.5 24 18 25.5C23.5 24 23.5 18 19.5 14.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" />
        </>
      );
    case 'pilates-boomerang':
      return (
        <>
          <path d="M7 27H29" stroke={p.fill} strokeWidth="3" strokeLinecap="round" />
          <circle cx="12.5" cy="13" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M13 16L18 25L27.5 16.5M14.5 18.5L22 20.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'pilates-crab':
      return (
        <>
          <path d="M7 27.5H29" stroke={p.fill} strokeWidth="3" strokeLinecap="round" />
          <circle cx="18" cy="18" r="7.5" fill={p.fill} fillOpacity={0.35} stroke={p.stroke} strokeWidth="1.85" />
          <circle cx="18" cy="11" r="2.2" fill={p.fill} stroke={p.stroke} strokeWidth="1.6" />
        </>
      );
    case 'pilates-neck-pull':
      return (
        <>
          <path d="M6 27.5H30" stroke={p.fill} strokeWidth="3" strokeLinecap="round" />
          <circle cx="13" cy="12" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M14 15L15.5 26.5H28.5M14 14L17 11.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'pilates-double-leg-stretch':
      return (
        <>
          <path d="M6 27.5H30" stroke={p.fill} strokeWidth="3" strokeLinecap="round" />
          <circle cx="11" cy="17.5" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M12.5 21L17.5 26L28 17.5M13 18.5L7.5 14" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );

    // ================= 5. MORE PILATES PROPS & APPARATUS (+8) =================
    case 'pilates-cadillac':
      return (
        <>
          <rect x="7" y="19" width="22" height="5" rx="2" fill={p.fill} fillOpacity={0.5} stroke={p.stroke} strokeWidth="1.7" />
          <path d="M8 24V28.5M28 24V28.5M8 19V8H28V19M14 8V14.5M22 8V14.5" stroke={p.stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'wunda-chair':
      return (
        <>
          <rect x="10" y="12" width="16" height="14" rx="2.5" fill={p.fill} fillOpacity={0.5} stroke={p.stroke} strokeWidth="1.8" />
          <path d="M8 23L16 17.5M10 26V28.5M26 26V28.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" />
        </>
      );
    case 'ladder-barrel':
      return (
        <>
          <path d="M11 26C11 16 18 11 25 14.5V26H11Z" fill={p.fill} fillOpacity={0.5} stroke={p.stroke} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M8 12V27M8 15H12.5M8 19H11.5M8 23H11" stroke={p.stroke} strokeWidth="1.8" strokeLinecap="round" />
        </>
      );
    case 'spine-corrector':
      return (
        <>
          <path d="M6 25C10 14 21 13 26 21H30V25H6Z" fill={p.fill} fillOpacity={0.52} stroke={p.stroke} strokeWidth="1.8" strokeLinejoin="round" />
        </>
      );
    case 'bosu-ball':
      return (
        <>
          <path d="M7 24C7 16 12 12 18 12C24 12 29 16 29 24H7Z" fill={p.fill} fillOpacity={0.55} stroke={p.stroke} strokeWidth="1.85" strokeLinejoin="round" />
          <rect x="6" y="24" width="24" height="3.5" rx="1.5" fill={p.fill} stroke={p.stroke} strokeWidth="1.7" />
        </>
      );
    case 'kettlebell':
      return (
        <>
          <path d="M13 15V12C13 9.2 15.2 7 18 7C20.8 7 23 9.2 23 12V15" stroke={p.stroke} strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="18" cy="21.5" r="7.5" fill={p.fill} fillOpacity={0.55} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M14 28H22" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" />
        </>
      );
    case 'pilates-sliders':
      return (
        <>
          <ellipse cx="12.5" cy="18.5" rx="6.5" ry="5" fill={p.fill} fillOpacity={0.55} stroke={p.stroke} strokeWidth="1.8" />
          <ellipse cx="23.5" cy="21" rx="6.5" ry="5" fill={p.fill} fillOpacity={0.75} stroke={p.stroke} strokeWidth="1.8" />
        </>
      );
    case 'toning-weights':
      return (
        <>
          <rect x="7" y="13" width="4" height="10" rx="1.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.7" />
          <rect x="25" y="13" width="4" height="10" rx="1.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.7" />
          <path d="M11 18H25" stroke={p.stroke} strokeWidth="2.4" strokeLinecap="round" />
        </>
      );

    // ================= 6. MORE CARDIO (+8) =================
    case 'box-jump':
      return (
        <>
          <rect x="17" y="18" width="12" height="10.5" rx="2" fill={p.fill} fillOpacity={0.52} stroke={p.stroke} strokeWidth="1.75" />
          <circle cx="13" cy="9" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M13 12L14 17.5L10 22.5M14 17.5L18.5 18.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M10 14C12 10.5 17 10.5 21 13" stroke={p.stroke} strokeWidth="1.4" strokeLinecap="round" strokeDasharray="2 2" />
        </>
      );
    case 'battle-ropes':
      return (
        <>
          <path d="M7 22C10 15 14 27 18 20C22 13 26 25 29 18" stroke={p.stroke} strokeWidth="2.1" strokeLinecap="round" fill="none" />
          <path d="M7 16C10 23 14 11 18 18C22 25 26 13 29 20" stroke={p.fill} strokeWidth="3.2" strokeLinecap="round" fill="none" />
        </>
      );
    case 'rowing':
      return (
        <>
          <path d="M6 26H30" stroke={p.fill} strokeWidth="3" strokeLinecap="round" />
          <circle cx="15" cy="11" r="2.6" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M15 14L17 22L25.5 25M15 17L24 14.5M23 10.5L26 25" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'shadow-boxing':
      return (
        <>
          <circle cx="18" cy="18" r="10" fill={p.fill} fillOpacity={0.3} />
          <circle cx="16" cy="9" r="2.6" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M16 12.5V21M16 15L26 13.5M16 15L11.5 17.5M16 21L12.5 28.5M16 21L21 28.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'star-jump':
      return (
        <>
          <circle cx="18" cy="18" r="10.5" fill={p.fill} fillOpacity={0.28} />
          <circle cx="18" cy="8.5" r="2.6" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M18 11.5V19.5M9.5 11.5L18 14.5L26.5 11.5M18 19.5L10.5 27M18 19.5L25.5 27" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'sprint':
      return (
        <>
          <circle cx="22.5" cy="9" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M21 12L17 19L10.5 26.5M17 19L23.5 21.5L21 27.5M14.5 14L20.5 14.5L26 16.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 15H11M5 19H9" stroke={p.fill} strokeWidth="2.5" strokeLinecap="round" />
        </>
      );
    case 'agility-ladder':
      return (
        <>
          <rect x="11" y="7" width="14" height="22" rx="2" fill={p.fill} fillOpacity={0.28} />
          <path d="M12 7V29M24 7V29M12 12H24M12 18H24M12 24H24" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" />
        </>
      );
    case 'swimming-pool':
      return (
        <>
          <path d="M6 24C9 21.5 12 26.5 15 24C18 21.5 21 26.5 24 24C27 21.5 29 24.5 30 24" stroke={p.fill} strokeWidth="3" strokeLinecap="round" fill="none" />
          <circle cx="24.5" cy="14" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M9 19.5L20 15.5L25 18M14 17.5L18 11.5L22.5 13" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );

    // ================= 7. MORE FLEXIBILITY & MOBILITY (+8) =================
    case 'thoracic-rotation':
      return (
        <>
          <circle cx="18" cy="18" r="10" fill={p.fill} fillOpacity={0.28} />
          <circle cx="16.5" cy="10.5" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M16.5 13.5V22.5M16.5 22.5L11 26.5H23M16.5 16L24.5 10.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'world-greatest-stretch':
      return (
        <>
          <path d="M6 28H30" stroke={p.fill} strokeWidth="3" strokeLinecap="round" />
          <circle cx="22.5" cy="11.5" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M9.5 26.5L18.5 20L24 21.5V26.5M20 19L23 9.5M19 20.5V26.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'happy-baby':
      return (
        <>
          <path d="M7 27H29" stroke={p.fill} strokeWidth="3" strokeLinecap="round" />
          <circle cx="12" cy="22" r="2.4" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M14 25.5H22.5L25 16.5M22.5 25.5L20 15.5M14.5 23L20 15.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'bridge-wheel':
      return (
        <>
          <path d="M6 27H30" stroke={p.fill} strokeWidth="3" strokeLinecap="round" />
          <path d="M9 26C11 13.5 25 13.5 27 26" stroke={p.stroke} strokeWidth="2.1" strokeLinecap="round" fill="none" />
          <circle cx="13" cy="21" r="2.2" fill={p.fill} stroke={p.stroke} strokeWidth="1.6" />
        </>
      );
    case 'figure-four':
      return (
        <>
          <path d="M7 27H29" stroke={p.fill} strokeWidth="3" strokeLinecap="round" />
          <circle cx="10.5" cy="20.5" r="2.4" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M12.5 24.5H19L23.5 14L26.5 24.5M18 18.5H25" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'ankle-mobility':
      return (
        <>
          <circle cx="18" cy="19" r="9.5" fill={p.fill} fillOpacity={0.3} />
          <path d="M15 9V21.5L24.5 24.5" stroke={p.stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M21 15C23.5 16 25 18 25 20.5" stroke={p.stroke} strokeWidth="1.5" strokeLinecap="round" />
        </>
      );
    case 'splits':
      return (
        <>
          <ellipse cx="18" cy="27.5" rx="12" ry="2.2" fill={p.fill} fillOpacity={0.45} />
          <circle cx="18" cy="11.5" r="2.6" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M18 14.5V26.5M6.5 26.5H29.5M13 17H23" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" />
        </>
      );
    case 'mermaid-stretch':
      return (
        <>
          <ellipse cx="18" cy="28" rx="10" ry="2.3" fill={p.fill} fillOpacity={0.45} />
          <circle cx="15" cy="11.5" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M15.5 14.5C15.5 19 16.5 23 18 26.5M18 26.5L25 26.5L23 23M15.5 16C19.5 10.5 24 10 26.5 13.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );

    // ================= 8. MORE MINDFULNESS & WELLNESS (+8) =================
    case 'guided-audio':
      return (
        <>
          <circle cx="18" cy="19" r="8.5" fill={p.fill} fillOpacity={0.35} />
          <path d="M9 20V17C9 12 13 8 18 8C23 8 27 12 27 17V20" stroke={p.stroke} strokeWidth="1.9" strokeLinecap="round" />
          <rect x="7.5" y="18" width="4" height="7" rx="2" fill={p.fill} stroke={p.stroke} strokeWidth="1.7" />
          <rect x="24.5" y="18" width="4" height="7" rx="2" fill={p.fill} stroke={p.stroke} strokeWidth="1.7" />
        </>
      );
    case 'diaphragm-breath':
      return (
        <>
          <circle cx="18" cy="18" r="10" fill={p.fill} fillOpacity={0.38} stroke={p.stroke} strokeWidth="1.8" />
          <path d="M12 18C14 14.5 22 14.5 24 18C22 21.5 14 21.5 12 18Z" fill={p.fill} stroke={p.stroke} strokeWidth="1.6" />
        </>
      );
    case 'cold-shower':
      return (
        <>
          <path d="M11 14C11 10.5 14 8 18 8C22 8 25 10.5 25 14H11Z" fill={p.fill} fillOpacity={0.6} stroke={p.stroke} strokeWidth="1.8" />
          <path d="M13 18V21M18 18V23M23 18V21M15.5 24V27M20.5 24V27" stroke={p.stroke} strokeWidth="1.8" strokeLinecap="round" />
        </>
      );
    case 'healthy-bowl':
      return (
        <>
          <path d="M8 17.5H28C28 23.5 23.5 27.5 18 27.5C12.5 27.5 8 23.5 8 17.5Z" fill={p.fill} fillOpacity={0.55} stroke={p.stroke} strokeWidth="1.85" strokeLinejoin="round" />
          <circle cx="14" cy="13.5" r="2.5" fill={p.fill} stroke={p.stroke} strokeWidth="1.5" />
          <circle cx="21" cy="13" r="3" fill={p.fill} stroke={p.stroke} strokeWidth="1.5" />
        </>
      );
    case 'vitamin-boost':
      return (
        <>
          <rect x="11" y="9" width="14" height="19" rx="4" fill={p.fill} fillOpacity={0.45} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M15 18.5H21M18 15.5V21.5M14 9V7H22V9" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" />
        </>
      );
    case 'digital-detox':
      return (
        <>
          <rect x="12" y="7" width="12" height="22" rx="3" fill={p.fill} fillOpacity={0.42} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M10 10L26 26M16.5 25.5H19.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" />
        </>
      );
    case 'nature-walk':
      return (
        <>
          <circle cx="18" cy="14.5" r="7.5" fill={p.fill} fillOpacity={0.55} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M18 15V28.5M18 20L21.5 17M18 22L14.5 19" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" />
        </>
      );
    case 'stretch-break':
      return (
        <>
          <circle cx="18" cy="18" r="10" fill={p.fill} fillOpacity={0.42} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M18 12.5V18L22 20.5" stroke={p.stroke} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    default:
      return null;
  }
}
