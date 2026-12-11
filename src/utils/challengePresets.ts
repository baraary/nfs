import type { ChallengeItem, StudioPalette, TintId, UserPreferences } from '../types/wellness';

export const DEFAULT_PREFERENCES: UserPreferences = {
  displayName: 'مربی عزیز',
  subtitle: 'مربی پیلاتس · روتین روزانه',
  loveNote:
    'هر روزت پر از انرژی، آرامش و لبخند باشه. این اپ کوچیک برای همراهی با چالش‌های روزانه‌ت ساخته شده.\n---\nیک نفس عمیق بکش؛ تداومِ آرامِ هر روز از هر فشار لحظه‌ای قوی‌تر است.\n---\nامروز هم با قدرت و لطافت روی مت بدرخش!',
  avatarMode: 'none',
  theme: 'light',
  palette: 'bloom',
  language: 'fa',
  reminderEnabled: true,
  reminderTime: '08:30',
  activePackageId: '',
  outdoorMode: false,
  cardLayout: 'grid',
};

export const PALETTE_OPTIONS: Array<{
  id: StudioPalette;
  labelFa: string;
  labelEn: string;
  previewGradient: string;
}> = [
  {
    id: 'bloom',
    labelFa: 'صبح بهاری',
    labelEn: 'Morning Bloom',
    previewGradient: 'linear-gradient(135deg, #FEE0CE 0%, #E2D9F8 55%, #D4ECE0 100%)',
  },
  {
    id: 'sage-studio',
    labelFa: 'استودیو خاکی',
    labelEn: 'Sage Studio',
    previewGradient: 'linear-gradient(135deg, #DCECE2 0%, #F3EAD8 55%, #E4D9CE 100%)',
  },
  {
    id: 'lavender-calm',
    labelFa: 'اسطوخودوس آرام',
    labelEn: 'Lavender Calm',
    previewGradient: 'linear-gradient(135deg, #E2D9F8 0%, #D6EAF8 55%, #F6DCE5 100%)',
  },
  {
    id: 'coral-sunset',
    labelFa: 'غروب مرجانی',
    labelEn: 'Coral Sunset',
    previewGradient: 'linear-gradient(135deg, #FBD1C4 0%, #FADFD0 52%, #E8C7DA 100%)',
  },
  {
    id: 'ice-mint',
    labelFa: 'نعنای یخی',
    labelEn: 'Ice Mint',
    previewGradient: 'linear-gradient(135deg, #CDECE2 0%, #D6EEF8 55%, #EBF5FA 100%)',
  },
];

export const TINT_OPTIONS: Array<{
  id: TintId;
  labelFa: string;
  labelEn: string;
  swatchHex: string;
}> = [
  { id: 'sage', labelFa: 'سبز مریم‌گلی', labelEn: 'Sage', swatchHex: '#6E9A84' },
  { id: 'lavender', labelFa: 'یاسی ملایم', labelEn: 'Lavender', swatchHex: '#8E84B8' },
  { id: 'blush', labelFa: 'صورتی روشن', labelEn: 'Blush', swatchHex: '#D88B98' },
  { id: 'amber', labelFa: 'طلایی گرم', labelEn: 'Warm Amber', swatchHex: '#C99559' },
  { id: 'sky', labelFa: 'آبی آرام', labelEn: 'Sky', swatchHex: '#639BB5' },
  { id: 'rose', labelFa: 'رز خاکی', labelEn: 'Dusty Rose', swatchHex: '#B87283' },
];

export function buildDefaultChallenges(ownerId = 'local'): ChallengeItem[] {
  return [
    {
      id: 'squats',
      ownerId,
      titleFa: 'اسکوات',
      titleEn: 'Squats',
      icon: 'squats',
      tint: 'sage',
      mode: 'reps',
      target: 30,
      step: 5,
      setsCount: 3,
      enabled: true,
      sortOrder: 0,
    },
    {
      id: 'plank',
      ownerId,
      titleFa: 'پلانک',
      titleEn: 'Plank',
      icon: 'plank',
      tint: 'lavender',
      mode: 'seconds',
      target: 60,
      step: 15,
      setsCount: 0,
      enabled: true,
      sortOrder: 1,
    },
    {
      id: 'knee-pushups',
      ownerId,
      titleFa: 'شنا روی زانو',
      titleEn: 'Knee Push-ups',
      icon: 'knee-pushups',
      tint: 'blush',
      mode: 'reps',
      target: 15,
      step: 5,
      setsCount: 3,
      enabled: true,
      sortOrder: 2,
    },
  ];
}
