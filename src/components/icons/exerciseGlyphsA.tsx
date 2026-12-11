import React from 'react';

export interface GlyphPalette {
  stroke: string;
  fill: string;
}

export function renderGlyphGroupA(id: string, p: GlyphPalette): React.ReactNode | null {
  switch (id) {
    // ================= 1. SQUATS & LOWER BODY (13) =================
    case 'squats':
      return (
        <>
          <ellipse cx="18" cy="28.5" rx="10.5" ry="3" fill={p.fill} fillOpacity={0.5} />
          <circle cx="18" cy="8.5" r="3" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M12.5 14.5C14.2 13 16 12.5 18 12.5C20 12.5 21.8 13 23.5 14.5L26 17.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M18 12.5L15 20.5L11.5 22L13 28.5M18 12.5L21 20.5L24.5 22L23 28.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'sumo-squat':
      return (
        <>
          <ellipse cx="18" cy="29" rx="12.5" ry="2.8" fill={p.fill} fillOpacity={0.5} />
          <circle cx="18" cy="8" r="2.9" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M18 11.5V18.5M14 14.5H22" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" />
          <path d="M18 18.5L11 21L8.5 28.5M18 18.5L25 21L27.5 28.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'jump-squat':
      return (
        <>
          <path d="M11 29.5H25" stroke={p.fill} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="18" cy="7.5" r="2.8" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M13 13.5L18 11L23 13.5M18 11V18" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M18 18L13.5 22L15 26M18 18L22.5 22L21 26" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8.5 14L10.5 11.5L12.5 14M23.5 14L25.5 11.5L27.5 14" stroke={p.stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'pistol-squat':
      return (
        <>
          <ellipse cx="14" cy="29" rx="7" ry="2.5" fill={p.fill} fillOpacity={0.5} />
          <circle cx="13" cy="9" r="2.8" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M13 12.5L12 19.5L16 22.5L14 29M12 19.5L26 19.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M13 14.5L22 14.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" />
        </>
      );
    case 'goblet-squat':
      return (
        <>
          <ellipse cx="18" cy="28.5" rx="10" ry="2.8" fill={p.fill} fillOpacity={0.5} />
          <circle cx="18" cy="8" r="2.8" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <rect x="15.5" y="13.5" width="5" height="5" rx="1.5" fill={p.fill} stroke={p.stroke} strokeWidth="1.6" />
          <path d="M13 14.5L15.5 16M23 14.5L20.5 16M18 18.5L13 21.5L14 28.5M18 18.5L23 21.5L22 28.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'pulse-squat':
      return (
        <>
          <ellipse cx="18" cy="28.5" rx="10" ry="2.8" fill={p.fill} fillOpacity={0.5} />
          <circle cx="18" cy="9.5" r="2.8" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M12.5 15L18 13.5L23.5 15M18 13.5V19.5M18 19.5L12.5 22.5L13.5 28.5M18 19.5L23.5 22.5L22.5 28.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8 17.5V22.5M6.5 21L8 22.5L9.5 21" stroke={p.stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'wall-sit':
      return (
        <>
          <rect x="8.5" y="7" width="3.5" height="22" rx="1.75" fill={p.fill} fillOpacity={0.55} />
          <path d="M10.5 7V29H27" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="15" cy="10.5" r="2.7" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M14.5 14V21.5H22.5V28.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'lunge':
      return (
        <>
          <ellipse cx="18" cy="29" rx="11.5" ry="2.5" fill={p.fill} fillOpacity={0.5} />
          <circle cx="17" cy="8.5" r="2.8" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M17 12V19M17 19L24.5 20.5V28.5M17 19L11.5 23L8.5 28.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M13 15H21" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" />
        </>
      );
    case 'reverse-lunge':
      return (
        <>
          <ellipse cx="18" cy="29" rx="11.5" ry="2.5" fill={p.fill} fillOpacity={0.5} />
          <circle cx="19" cy="8.5" r="2.8" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M19 12V19M19 19L11.5 20.5V28.5M19 19L24.5 23L27.5 28.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M23 11H28M26.5 9L28.5 11L26.5 13" stroke={p.stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'curtsy-lunge':
      return (
        <>
          <ellipse cx="18" cy="29" rx="10" ry="2.5" fill={p.fill} fillOpacity={0.5} />
          <circle cx="18" cy="8.5" r="2.8" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M18 12V19M14 15L18 14L22 15M18 19L13 23L15.5 28.5M18 19L23.5 22L20 28.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'side-lunge':
      return (
        <>
          <ellipse cx="18" cy="29" rx="12" ry="2.5" fill={p.fill} fillOpacity={0.5} />
          <circle cx="22" cy="9" r="2.8" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M21 12.5L19 19M19 19L25.5 22L24.5 28.5M19 19L9 28.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15 15H23" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" />
        </>
      );
    case 'calf-raise':
      return (
        <>
          <rect x="8" y="27" width="20" height="3" rx="1.5" fill={p.fill} fillOpacity={0.55} />
          <circle cx="18" cy="7.5" r="2.8" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M18 11V19M15 14H21M16 19V25.5L14 27M20 19V25.5L22 27" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M27 22V15M25 17L27 15L29 17" stroke={p.stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'step-up':
      return (
        <>
          <rect x="17" y="22" width="12" height="7" rx="2" fill={p.fill} fillOpacity={0.55} stroke={p.stroke} strokeWidth="1.6" />
          <circle cx="14" cy="8" r="2.8" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M14 11.5V18.5M14 18.5L22 17.5V22M14 18.5L10.5 28.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );

    // ================= 2. PUSH-UPS & UPPER BODY (13) =================
    case 'knee-pushups':
      return (
        <>
          <rect x="5" y="25" width="26" height="3.5" rx="1.75" fill={p.fill} fillOpacity={0.5} />
          <circle cx="27.5" cy="12" r="2.7" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M7 21L13.5 24.5L24.5 15.5M23.5 16.5L25.5 24.5M13.5 24.5H17" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'pushup':
      return (
        <>
          <rect x="5" y="25.5" width="26" height="3" rx="1.5" fill={p.fill} fillOpacity={0.5} />
          <circle cx="28" cy="14" r="2.7" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M6.5 24.5L25 16.5M24 17L25 25M25 25H27.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15 11V14.5M13.3 13L15 14.8L16.7 13" stroke={p.stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'diamond-pushup':
      return (
        <>
          <rect x="5" y="25.5" width="26" height="3" rx="1.5" fill={p.fill} fillOpacity={0.5} />
          <polygon points="18,9 22,12.5 18,16 14,12.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="28.5" cy="16" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.8" />
          <path d="M7 25L25.5 18.5M24.5 19L24.5 25" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" />
        </>
      );
    case 'wide-pushup':
      return (
        <>
          <rect x="4" y="25.5" width="28" height="3" rx="1.5" fill={p.fill} fillOpacity={0.5} />
          <circle cx="18" cy="11.5" r="2.7" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M8 25L12 17H24L28 25M15 17V21.5M21 17V21.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M7 12H10.5M25.5 12H29" stroke={p.stroke} strokeWidth="1.5" strokeLinecap="round" />
        </>
      );
    case 'incline-pushup':
      return (
        <>
          <rect x="21" y="19" width="9" height="9" rx="2" fill={p.fill} fillOpacity={0.55} stroke={p.stroke} strokeWidth="1.6" />
          <circle cx="26.5" cy="9.5" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.8" />
          <path d="M6.5 28L23.5 13M23 13.5L23.5 19" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'decline-pushup':
      return (
        <>
          <rect x="6" y="19" width="9" height="9" rx="2" fill={p.fill} fillOpacity={0.55} stroke={p.stroke} strokeWidth="1.6" />
          <circle cx="28" cy="18.5" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.8" />
          <path d="M9.5 19L25 22M24 22L24.5 28" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'pike-pushup':
      return (
        <>
          <rect x="5" y="26" width="26" height="2.8" rx="1.4" fill={p.fill} fillOpacity={0.5} />
          <circle cx="23.5" cy="19.5" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.8" />
          <path d="M8.5 26L16.5 10.5L24.5 16L25 26" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'wall-pushup':
      return (
        <>
          <rect x="25" y="7" width="3.5" height="22" rx="1.75" fill={p.fill} fillOpacity={0.55} />
          <circle cx="15" cy="9.5" r="2.7" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M16 13L11.5 28.5M15.5 15.5L25 14.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'tricep-dip':
      return (
        <>
          <rect x="6" y="18" width="9" height="10" rx="2" fill={p.fill} fillOpacity={0.55} stroke={p.stroke} strokeWidth="1.6" />
          <circle cx="19" cy="10.5" r="2.6" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.8" />
          <path d="M13 18L16.5 15L18.5 21.5L26 22.5L28 28.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'shoulder-tap':
      return (
        <>
          <rect x="5" y="25.5" width="26" height="3" rx="1.5" fill={p.fill} fillOpacity={0.5} />
          <circle cx="26.5" cy="12" r="2.6" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.8" />
          <path d="M7 24.5L24.5 15.5M23.5 16L24 25M21 17L24 14" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="22.5" cy="14" r="2" fill={p.fill} />
        </>
      );
    case 'arm-circles':
      return (
        <>
          <circle cx="10" cy="15" r="4" fill={p.fill} fillOpacity={0.45} stroke={p.stroke} strokeWidth="1.5" strokeDasharray="2.5 2" />
          <circle cx="26" cy="15" r="4" fill={p.fill} fillOpacity={0.45} stroke={p.stroke} strokeWidth="1.5" strokeDasharray="2.5 2" />
          <circle cx="18" cy="9" r="2.8" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M18 12.5V22M10 15H26M18 22L15 28.5M18 22L21 28.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'bicep-curl':
      return (
        <>
          <circle cx="18" cy="8.5" r="2.8" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M18 12V22M18 22L15 28.5M18 22L21 28.5M14.5 15L12 19L13.5 13.5M21.5 15L24 19L22.5 13.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="11" y="12" width="4" height="2.4" rx="1" fill={p.fill} stroke={p.stroke} strokeWidth="1.4" />
          <rect x="21" y="12" width="4" height="2.4" rx="1" fill={p.fill} stroke={p.stroke} strokeWidth="1.4" />
        </>
      );
    case 'overhead-press':
      return (
        <>
          <circle cx="18" cy="12" r="2.7" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.8" />
          <rect x="10" y="7" width="16" height="2.8" rx="1.4" fill={p.fill} stroke={p.stroke} strokeWidth="1.5" />
          <path d="M12.5 9.8V16H23.5V9.8M18 16V23M18 23L15 29M18 23L21 29" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );

    // ================= 3. PLANKS & CORE (14) =================
    case 'plank':
      return (
        <>
          <rect x="4" y="25" width="28" height="3.5" rx="1.75" fill={p.fill} fillOpacity={0.5} />
          <circle cx="28" cy="14" r="2.7" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M6.5 24L24.5 16.5L25.5 21.5L22.5 24M11 22.2L10 24.5M25.5 24H28.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M14 14.5C15.8 13.5 18.2 13.5 20 14.5" stroke={p.stroke} strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 2.5" />
        </>
      );
    case 'forearm-plank':
      return (
        <>
          <rect x="4" y="25" width="28" height="3.5" rx="1.75" fill={p.fill} fillOpacity={0.5} />
          <circle cx="28" cy="16.5" r="2.6" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M6.5 24.5L24.5 19.5L23 24.5H27.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'side-plank':
      return (
        <>
          <rect x="5" y="25.5" width="26" height="3" rx="1.5" fill={p.fill} fillOpacity={0.5} />
          <circle cx="25.5" cy="12" r="2.6" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M7.5 25L23.5 15.5M23.5 15.5L24 25M20 17.5L18.5 9.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'reverse-plank':
      return (
        <>
          <rect x="4" y="25.5" width="28" height="3" rx="1.5" fill={p.fill} fillOpacity={0.5} />
          <circle cx="10.5" cy="13.5" r="2.6" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M29 25L13.5 16.5M14 17L12 25" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'plank-jack':
      return (
        <>
          <rect x="5" y="25" width="26" height="3" rx="1.5" fill={p.fill} fillOpacity={0.5} />
          <circle cx="27.5" cy="14" r="2.6" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M8 22L24.5 16.5L25 24.5M8 25L14 20.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6.5 17.5L9 15.5L11.5 17.5" stroke={p.stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'plank-reach':
      return (
        <>
          <rect x="4" y="25" width="28" height="3" rx="1.5" fill={p.fill} fillOpacity={0.5} />
          <circle cx="24" cy="14" r="2.6" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M6.5 24.5L21.5 17L22 24.5M21.5 17L30.5 14" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'mountain-climber':
      return (
        <>
          <rect x="5" y="25.5" width="26" height="3" rx="1.5" fill={p.fill} fillOpacity={0.5} />
          <circle cx="27" cy="13" r="2.6" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M7.5 24.5L24.5 16L25 25M17.5 19.5L20 22.5L15 24.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'pilates-hundred':
      return (
        <>
          <path d="M7 25.5H20C23.5 25.5 27.5 19.5 30 14.5" fill={p.fill} fillOpacity={0.35} />
          <circle cx="10" cy="14" r="2.7" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M11.5 17.5C13.5 22.5 17 24.5 21 24.5L29 14M15.5 18.5H23M7 27.5H29" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'crunch':
      return (
        <>
          <rect x="5" y="26" width="26" height="3" rx="1.5" fill={p.fill} fillOpacity={0.5} />
          <circle cx="12" cy="16" r="2.6" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M13.5 19.5L18.5 25L24.5 18.5L28 25.5M14.5 17L10 13.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'bicycle-crunch':
      return (
        <>
          <rect x="5" y="26" width="26" height="3" rx="1.5" fill={p.fill} fillOpacity={0.5} />
          <circle cx="11" cy="15.5" r="2.6" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M13 19L19 25L22.5 18.5L17 17.5M19 25L28 20" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'dead-bug':
      return (
        <>
          <rect x="5" y="26" width="26" height="3" rx="1.5" fill={p.fill} fillOpacity={0.5} />
          <circle cx="10.5" cy="22" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M13.5 24.5H23.5M15 24.5V14M23.5 24.5V16.5H28.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'hollow-hold':
      return (
        <>
          <path d="M7 19C13 27 23 27 29 19" fill={p.fill} fillOpacity={0.38} />
          <circle cx="9.5" cy="16" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M6.5 12.5L12 19C15.5 24.5 21.5 24.5 29.5 17" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'leg-raise':
      return (
        <>
          <rect x="5" y="26" width="26" height="3" rx="1.5" fill={p.fill} fillOpacity={0.5} />
          <circle cx="10" cy="22" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M13 24.5H22.5L24.5 10.5M26.5 14.5L24.5 10.5L22 14" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'core-twist':
      return (
        <>
          <circle cx="18" cy="18" r="9.5" fill={p.fill} fillOpacity={0.42} />
          <path d="M11 15C13.5 11.5 18.5 10.5 22.5 12.5C25.5 14 26.5 17 25.5 20M25 21C22.5 24.5 17.5 25.5 13.5 23.5C10.5 22 9.5 19 10.5 16M22.5 19.5L25.5 20.5L26.5 17.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );

    // ================= 4. PILATES MAT, SPINE & BRIDGES (14) =================
    case 'glute-bridge':
      return (
        <>
          <path d="M7 25C10 18 16 15 23 19L28 25H7Z" fill={p.fill} fillOpacity={0.45} />
          <circle cx="8.5" cy="22.5" r="2.5" fill={p.fill} fillOpacity={0.7} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M11 25L18.5 16.5L24.5 17.5L26.5 25M18.5 11.5V14.5M16 12.5L18.5 10.5L21 12.5" stroke={p.stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'single-bridge':
      return (
        <>
          <path d="M7 25L18 17L23 25H7Z" fill={p.fill} fillOpacity={0.42} />
          <circle cx="8.5" cy="22.5" r="2.5" fill={p.fill} fillOpacity={0.7} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M11 25L18.5 17L24 25M18.5 17L28 11" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'bird-dog':
      return (
        <>
          <rect x="6" y="25.5" width="24" height="3" rx="1.5" fill={p.fill} fillOpacity={0.5} />
          <circle cx="24.5" cy="14" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M7 16.5H21.5M14.5 16.5V25M21.5 16.5V25M21.5 16.5L29.5 15" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'cat-cow':
      return (
        <>
          <path d="M11 19C14 13 22 13 25 19" fill={p.fill} fillOpacity={0.45} />
          <circle cx="25.5" cy="17.5" r="2.4" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.8" />
          <path d="M11 18C14.5 13 20.5 13 23.5 18M11 18V26M23.5 18V26" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'swan-dive':
      return (
        <>
          <path d="M8 24C14 26 22 22 27 14" fill={p.fill} fillOpacity={0.4} />
          <circle cx="25.5" cy="11.5" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M7 22C13 25.5 20.5 23 24.5 15M24 16L29.5 18.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'pilates-swimming':
      return (
        <>
          <path d="M6 26Q12 23 18 26T30 26" stroke={p.fill} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="26.5" cy="16" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M7 18.5L13 20.5H23L29.5 17.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'pilates-teaser':
      return (
        <>
          <ellipse cx="18" cy="27.5" rx="7" ry="2.2" fill={p.fill} fillOpacity={0.5} />
          <circle cx="11.5" cy="12" r="2.6" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M12.5 15.5L18 25.5L28 11.5M15.5 19.5L23.5 15" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'pilates-rollup':
      return (
        <>
          <rect x="5" y="25.5" width="26" height="3" rx="1.5" fill={p.fill} fillOpacity={0.5} />
          <circle cx="14" cy="12.5" r="2.6" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M14.5 16C14 21 15.5 24.5 19.5 24.5H28.5M15.5 16.5L24.5 14" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'spine-twist':
      return (
        <>
          <ellipse cx="18" cy="27" rx="9" ry="2.5" fill={p.fill} fillOpacity={0.5} />
          <circle cx="18" cy="9" r="2.7" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M18 12.5V24M10 16.5L26 14.5M11 26.5H25" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M13 10.5C15.5 8.5 20.5 8.5 23 10.5" stroke={p.stroke} strokeWidth="1.4" strokeLinecap="round" strokeDasharray="2 2" />
        </>
      );
    case 'pilates-saw':
      return (
        <>
          <ellipse cx="18" cy="27" rx="10" ry="2.5" fill={p.fill} fillOpacity={0.5} />
          <circle cx="22.5" cy="12.5" r="2.6" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M10 26L17.5 22L21.5 16M19 19L27.5 25.5M17.5 22L9 19" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'side-kick':
      return (
        <>
          <rect x="5" y="25.5" width="26" height="3" rx="1.5" fill={p.fill} fillOpacity={0.5} />
          <circle cx="10.5" cy="18.5" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M10.5 21.5L13 24.5H25M18.5 24.5L28 13" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'clamshell':
      return (
        <>
          <path d="M12 24L25 14C27.5 17.5 27.5 21.5 25 24H12Z" fill={p.fill} fillOpacity={0.48} />
          <circle cx="9.5" cy="20" r="2.4" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M11.5 24H25M17.5 24L25.5 15" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'donkey-kick':
      return (
        <>
          <rect x="6" y="25.5" width="24" height="3" rx="1.5" fill={p.fill} fillOpacity={0.5} />
          <circle cx="25" cy="14" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M12.5 17.5H22V25M12.5 17.5V25M12.5 17.5L8 12.5V8.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'fire-hydrant':
      return (
        <>
          <rect x="6" y="25.5" width="24" height="3" rx="1.5" fill={p.fill} fillOpacity={0.5} />
          <circle cx="25" cy="14" r="2.5" fill={p.fill} fillOpacity={0.65} stroke={p.stroke} strokeWidth="1.85" />
          <path d="M12.5 17.5H22V25M12.5 17.5V25M12.5 18L7.5 20.5L9.5 24.5" stroke={p.stroke} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    default:
      return null;
  }
}
