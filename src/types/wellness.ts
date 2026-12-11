export type DuotoneIconId = string;

export type IconCategory =
  | 'squats-lower'
  | 'pushups-upper'
  | 'planks-core'
  | 'pilates-mat'
  | 'pilates-props'
  | 'cardio'
  | 'mobility'
  | 'mindfulness';

export type TintId = 'sage' | 'blush' | 'lavender' | 'amber' | 'sky' | 'rose';

export type StudioPalette =
  | 'bloom'
  | 'sage-studio'
  | 'lavender-calm'
  | 'coral-sunset'
  | 'ice-mint';

export type CardLayout = 'grid' | 'compact';

export type ChallengeMode = 'reps' | 'seconds';

export type ThemeMode = 'light' | 'dark';

export type LanguageCode = 'fa' | 'en';

export type AvatarMode = 'none' | 'google' | 'custom';

export type MoodKind = '' | 'energized' | 'calm' | 'stretch';

export type ActiveTab = 'home' | 'challenges' | 'settings';

export interface ChallengeItem {
  id: string;
  ownerId: string;
  titleFa: string;
  titleEn: string;
  icon: DuotoneIconId;
  tint: TintId;
  mode: ChallengeMode;
  target: number;
  step: number;
  setsCount?: number;
  enabled: boolean;
  sortOrder: number;
}

export interface CustomPackage {
  id: string;
  ownerId: string;
  name: string;
  challengeIds: string[];
}

export interface DailyLogRecord {
  ownerId: string;
  dateKey: string; // YYYY-MM-DD
  progressMap: Record<string, number>;
  completedIds: string[];
  mood: string;
  isRestDay?: boolean;
  notesMap?: Record<string, string>;
}

export interface UserPreferences {
  displayName: string;
  subtitle: string;
  loveNote: string;
  avatarMode: AvatarMode;
  theme: ThemeMode;
  palette: StudioPalette;
  language: LanguageCode;
  reminderEnabled: boolean;
  reminderTime: string; // HH:MM
  activePackageId: string;
  outdoorMode: boolean;
  cardLayout: CardLayout;
}
