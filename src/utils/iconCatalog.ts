import type { IconCategory, TintId } from '../types/wellness';

export interface DuotoneIconMeta {
  id: string;
  labelFa: string;
  labelEn: string;
  category: IconCategory;
  defaultTint: TintId;
  keywordsFa: string[];
  keywordsEn: string[];
}

export const ICON_CATEGORIES: Array<{
  id: IconCategory | 'all';
  labelFa: string;
  labelEn: string;
}> = [
  { id: 'all', labelFa: 'همه', labelEn: 'All' },
  { id: 'squats-lower', labelFa: 'اسکوات و پایین‌تنه', labelEn: 'Squats & Lower' },
  { id: 'pushups-upper', labelFa: 'شنا و بالاتنه', labelEn: 'Push-ups & Upper' },
  { id: 'planks-core', labelFa: 'پلانک و شکم', labelEn: 'Planks & Core' },
  { id: 'pilates-mat', labelFa: 'پیلاتس مت', labelEn: 'Pilates Mat' },
  { id: 'pilates-props', labelFa: 'ابزار پیلاتس', labelEn: 'Pilates Props' },
  { id: 'cardio', labelFa: 'کاردیو', labelEn: 'Cardio' },
  { id: 'mobility', labelFa: 'کشش و انعطاف', labelEn: 'Flexibility' },
  { id: 'mindfulness', labelFa: 'آرامش و تنفس', labelEn: 'Mindfulness' },
];

export const DUOTONE_ICON_CATALOG: DuotoneIconMeta[] = [
  // 1. Squats & Lower Body (13)
  { id: 'squats', labelFa: 'اسکوات', labelEn: 'Squat', category: 'squats-lower', defaultTint: 'sage', keywordsFa: ['اسکوات', 'پا', 'ران', 'باسن'], keywordsEn: ['squat', 'legs', 'lower'] },
  { id: 'sumo-squat', labelFa: 'اسکوات سومو', labelEn: 'Sumo Squat', category: 'squats-lower', defaultTint: 'sage', keywordsFa: ['اسکوات', 'سومو', 'باز', 'پلیه'], keywordsEn: ['sumo', 'squat', 'plie', 'wide'] },
  { id: 'jump-squat', labelFa: 'اسکوات پرشی', labelEn: 'Jump Squat', category: 'squats-lower', defaultTint: 'amber', keywordsFa: ['اسکوات', 'پرش', 'پرشی', 'پلایومتریک'], keywordsEn: ['jump', 'squat', 'plyo'] },
  { id: 'pistol-squat', labelFa: 'اسکوات تک‌پا', labelEn: 'Pistol Squat', category: 'squats-lower', defaultTint: 'lavender', keywordsFa: ['اسکوات', 'تک پا', 'پیستول'], keywordsEn: ['pistol', 'single leg', 'squat'] },
  { id: 'goblet-squat', labelFa: 'اسکوات گابلت', labelEn: 'Goblet Squat', category: 'squats-lower', defaultTint: 'sage', keywordsFa: ['اسکوات', 'گابلت', 'وزنه', 'دمبل'], keywordsEn: ['goblet', 'squat', 'kettlebell'] },
  { id: 'pulse-squat', labelFa: 'اسکوات پالس', labelEn: 'Pulse Squat', category: 'squats-lower', defaultTint: 'blush', keywordsFa: ['اسکوات', 'پالس', 'انقباض'], keywordsEn: ['pulse', 'squat', 'burn'] },
  { id: 'wall-sit', labelFa: 'دیوار نشینی', labelEn: 'Wall Sit', category: 'squats-lower', defaultTint: 'sky', keywordsFa: ['دیوار', 'اسکوات', 'نشستن', 'ایزومتریک'], keywordsEn: ['wall sit', 'isometric', 'squat'] },
  { id: 'lunge', labelFa: 'لانج جلو', labelEn: 'Forward Lunge', category: 'squats-lower', defaultTint: 'sage', keywordsFa: ['لانج', 'لانگز', 'گام', 'پا'], keywordsEn: ['lunge', 'forward', 'legs'] },
  { id: 'reverse-lunge', labelFa: 'لانج معکوس', labelEn: 'Reverse Lunge', category: 'squats-lower', defaultTint: 'lavender', keywordsFa: ['لانج', 'عقب', 'معکوس'], keywordsEn: ['reverse', 'lunge', 'step back'] },
  { id: 'curtsy-lunge', labelFa: 'لانج کورتسی', labelEn: 'Curtsy Lunge', category: 'squats-lower', defaultTint: 'rose', keywordsFa: ['لانج', 'کورتسی', 'ضربدری', 'باسن'], keywordsEn: ['curtsy', 'lunge', 'glutes'] },
  { id: 'side-lunge', labelFa: 'لانج پهلو', labelEn: 'Side Lunge', category: 'squats-lower', defaultTint: 'sky', keywordsFa: ['لانج', 'پهلو', 'جانبی'], keywordsEn: ['side', 'lateral', 'lunge'] },
  { id: 'calf-raise', labelFa: 'ساق پا', labelEn: 'Calf Raise', category: 'squats-lower', defaultTint: 'amber', keywordsFa: ['ساق', 'پنجه', 'مچ', 'رلوه'], keywordsEn: ['calf', 'releve', 'tiptoe'] },
  { id: 'step-up', labelFa: 'استپ آپ', labelEn: 'Step Up', category: 'squats-lower', defaultTint: 'sage', keywordsFa: ['استپ', 'پله', 'بالا'], keywordsEn: ['step up', 'box', 'stairs'] },

  // 2. Push-ups & Upper Body (13)
  { id: 'knee-pushups', labelFa: 'شنا روی زانو', labelEn: 'Knee Push-up', category: 'pushups-upper', defaultTint: 'blush', keywordsFa: ['شنا', 'زانو', 'سینه', 'دست'], keywordsEn: ['knee', 'pushup', 'push-up'] },
  { id: 'pushup', labelFa: 'شنا استاندارد', labelEn: 'Standard Push-up', category: 'pushups-upper', defaultTint: 'rose', keywordsFa: ['شنا', 'کامل', 'سوئدی', 'دست'], keywordsEn: ['pushup', 'push-up', 'chest'] },
  { id: 'diamond-pushup', labelFa: 'شنا الماسی', labelEn: 'Diamond Push-up', category: 'pushups-upper', defaultTint: 'lavender', keywordsFa: ['شنا', 'الماسی', 'پشت بازو', 'جمع'], keywordsEn: ['diamond', 'tricep', 'pushup'] },
  { id: 'wide-pushup', labelFa: 'شنا دست باز', labelEn: 'Wide Push-up', category: 'pushups-upper', defaultTint: 'blush', keywordsFa: ['شنا', 'باز', 'سینه'], keywordsEn: ['wide', 'pushup', 'chest'] },
  { id: 'incline-pushup', labelFa: 'شنا شیب‌دار', labelEn: 'Incline Push-up', category: 'pushups-upper', defaultTint: 'sky', keywordsFa: ['شنا', 'شیب', 'مرتفع', 'دیوار'], keywordsEn: ['incline', 'elevated', 'pushup'] },
  { id: 'decline-pushup', labelFa: 'شنا پا بالا', labelEn: 'Decline Push-up', category: 'pushups-upper', defaultTint: 'amber', keywordsFa: ['شنا', 'معکوس', 'پا بالا'], keywordsEn: ['decline', 'pushup', 'shoulders'] },
  { id: 'pike-pushup', labelFa: 'شنا پایک', labelEn: 'Pike Push-up', category: 'pushups-upper', defaultTint: 'lavender', keywordsFa: ['شنا', 'پایک', 'سرشانه'], keywordsEn: ['pike', 'shoulder', 'pushup'] },
  { id: 'wall-pushup', labelFa: 'شنا دیواری', labelEn: 'Wall Push-up', category: 'pushups-upper', defaultTint: 'sage', keywordsFa: ['شنا', 'دیوار', 'مبتدی'], keywordsEn: ['wall', 'pushup', 'gentle'] },
  { id: 'tricep-dip', labelFa: 'دیپ پشت بازو', labelEn: 'Tricep Dip', category: 'pushups-upper', defaultTint: 'rose', keywordsFa: ['دیپ', 'پشت بازو', 'صندلی'], keywordsEn: ['dip', 'tricep', 'arm'] },
  { id: 'shoulder-tap', labelFa: 'لمس شانه', labelEn: 'Shoulder Tap', category: 'pushups-upper', defaultTint: 'sky', keywordsFa: ['لمس', 'شانه', 'پلانک', 'تعادل'], keywordsEn: ['shoulder tap', 'plank', 'stability'] },
  { id: 'arm-circles', labelFa: 'چرخش دست', labelEn: 'Arm Circles', category: 'pushups-upper', defaultTint: 'amber', keywordsFa: ['دست', 'چرخش', 'پیلاتس', 'بازو'], keywordsEn: ['arm circles', 'pilates', 'shoulders'] },
  { id: 'bicep-curl', labelFa: 'جلو بازو', labelEn: 'Bicep Curl', category: 'pushups-upper', defaultTint: 'sage', keywordsFa: ['بازو', 'دمبل', 'جلوبازو'], keywordsEn: ['bicep', 'curl', 'dumbbell'] },
  { id: 'overhead-press', labelFa: 'پرس سرشانه', labelEn: 'Overhead Press', category: 'pushups-upper', defaultTint: 'lavender', keywordsFa: ['پرس', 'سرشانه', 'وزنه'], keywordsEn: ['overhead', 'press', 'shoulder'] },

  // 3. Planks & Core (14)
  { id: 'plank', labelFa: 'پلانک', labelEn: 'Classic Plank', category: 'planks-core', defaultTint: 'lavender', keywordsFa: ['پلانک', 'شکم', 'مرکزی', 'کر'], keywordsEn: ['plank', 'core', 'abs'] },
  { id: 'forearm-plank', labelFa: 'پلانک ساعد', labelEn: 'Forearm Plank', category: 'planks-core', defaultTint: 'lavender', keywordsFa: ['پلانک', 'ساعد', 'آرنج'], keywordsEn: ['forearm', 'elbow', 'plank'] },
  { id: 'side-plank', labelFa: 'پلانک پهلو', labelEn: 'Side Plank', category: 'planks-core', defaultTint: 'sky', keywordsFa: ['پلانک', 'پهلو', 'پهلوی', 'جانبی'], keywordsEn: ['side', 'oblique', 'plank'] },
  { id: 'reverse-plank', labelFa: 'پلانک معکوس', labelEn: 'Reverse Plank', category: 'planks-core', defaultTint: 'blush', keywordsFa: ['پلانک', 'معکوس', 'پشت'], keywordsEn: ['reverse', 'plank', 'back'] },
  { id: 'plank-jack', labelFa: 'پلانک جک', labelEn: 'Plank Jack', category: 'planks-core', defaultTint: 'amber', keywordsFa: ['پلانک', 'جک', 'کاردیو'], keywordsEn: ['plank jack', 'cardio', 'core'] },
  { id: 'plank-reach', labelFa: 'پلانک کششی', labelEn: 'Plank Reach', category: 'planks-core', defaultTint: 'sage', keywordsFa: ['پلانک', 'دست', 'کشش'], keywordsEn: ['plank reach', 'core', 'balance'] },
  { id: 'mountain-climber', labelFa: 'کوهنورد', labelEn: 'Mountain Climber', category: 'planks-core', defaultTint: 'rose', keywordsFa: ['کوهنورد', 'پلانک', 'شکم', 'دو'], keywordsEn: ['mountain climber', 'plank', 'abs'] },
  { id: 'pilates-hundred', labelFa: 'هاندرد پیلاتس', labelEn: 'Pilates Hundred', category: 'planks-core', defaultTint: 'sage', keywordsFa: ['هاندرد', 'پیلاتس', 'شکم', 'صد'], keywordsEn: ['hundred', 'pilates', 'core'] },
  { id: 'crunch', labelFa: 'کرانچ شکم', labelEn: 'Ab Crunch', category: 'planks-core', defaultTint: 'blush', keywordsFa: ['کرانچ', 'دراز نشست', 'شکم'], keywordsEn: ['crunch', 'abs', 'situp'] },
  { id: 'bicycle-crunch', labelFa: 'کرانچ دوچرخه', labelEn: 'Bicycle Crunch', category: 'planks-core', defaultTint: 'sky', keywordsFa: ['دوچرخه', 'کرانچ', 'پهلو', 'شکم'], keywordsEn: ['bicycle', 'crunch', 'obliques'] },
  { id: 'dead-bug', labelFa: 'دد باگ', labelEn: 'Dead Bug', category: 'planks-core', defaultTint: 'sage', keywordsFa: ['ددباگ', 'پیلاتس', 'کمر', 'شکم'], keywordsEn: ['dead bug', 'core', 'spine'] },
  { id: 'hollow-hold', labelFa: 'هالو هولد', labelEn: 'Hollow Hold', category: 'planks-core', defaultTint: 'lavender', keywordsFa: ['هالو', 'قایق', 'شکم', 'ایزومتریک'], keywordsEn: ['hollow', 'boat', 'hold'] },
  { id: 'leg-raise', labelFa: 'بالا آوردن پا', labelEn: 'Leg Raise', category: 'planks-core', defaultTint: 'rose', keywordsFa: ['پا', 'زیرشکم', 'بالا'], keywordsEn: ['leg raise', 'lower abs'] },
  { id: 'core-twist', labelFa: 'چرخش روسی', labelEn: 'Russian Twist', category: 'planks-core', defaultTint: 'amber', keywordsFa: ['چرخش', 'روسی', 'پهلو', 'کمر'], keywordsEn: ['russian twist', 'core', 'oblique'] },

  // 4. Pilates Mat, Spine & Bridges (14)
  { id: 'glute-bridge', labelFa: 'پل باسن', labelEn: 'Glute Bridge', category: 'pilates-mat', defaultTint: 'rose', keywordsFa: ['پل', 'باسن', 'پیلاتس', 'کمر'], keywordsEn: ['glute', 'bridge', 'pelvic'] },
  { id: 'single-bridge', labelFa: 'پل تک‌پا', labelEn: 'Single-Leg Bridge', category: 'pilates-mat', defaultTint: 'blush', keywordsFa: ['پل', 'تک پا', 'باسن'], keywordsEn: ['single leg', 'bridge', 'glute'] },
  { id: 'bird-dog', labelFa: 'سگ پرنده', labelEn: 'Bird Dog', category: 'pilates-mat', defaultTint: 'sage', keywordsFa: ['بردداگ', 'سگ پرنده', 'تعادل', 'کمر'], keywordsEn: ['bird dog', 'balance', 'spine'] },
  { id: 'cat-cow', labelFa: 'گربه و گاو', labelEn: 'Cat-Cow', category: 'pilates-mat', defaultTint: 'sky', keywordsFa: ['گربه', 'گاو', 'ستون فقرات', 'پیلاتس'], keywordsEn: ['cat cow', 'spine', 'mobility'] },
  { id: 'swan-dive', labelFa: 'قو پیلاتس', labelEn: 'Swan Dive', category: 'pilates-mat', defaultTint: 'amber', keywordsFa: ['قو', 'سوان', 'پیلاتس', 'پشت'], keywordsEn: ['swan', 'pilates', 'extension'] },
  { id: 'pilates-swimming', labelFa: 'شنا در پیلاتس', labelEn: 'Pilates Swimming', category: 'pilates-mat', defaultTint: 'sky', keywordsFa: ['شنا', 'سوئیمینگ', 'پیلاتس', 'پشت'], keywordsEn: ['swimming', 'pilates', 'back'] },
  { id: 'pilates-teaser', labelFa: 'تیزر پیلاتس', labelEn: 'Pilates Teaser', category: 'pilates-mat', defaultTint: 'lavender', keywordsFa: ['تیزر', 'پیلاتس', 'تعادل', 'وی'], keywordsEn: ['teaser', 'pilates', 'v-sit'] },
  { id: 'pilates-rollup', labelFa: 'رول آپ پیلاتس', labelEn: 'Pilates Roll Up', category: 'pilates-mat', defaultTint: 'sage', keywordsFa: ['رول آپ', 'پیلاتس', 'مهره'], keywordsEn: ['roll up', 'pilates', 'spine'] },
  { id: 'spine-twist', labelFa: 'پیچش ستون فقرات', labelEn: 'Spine Twist', category: 'pilates-mat', defaultTint: 'amber', keywordsFa: ['پیچش', 'ستون فقرات', 'پیلاتس'], keywordsEn: ['spine twist', 'pilates', 'rotation'] },
  { id: 'pilates-saw', labelFa: 'حرکت اره', labelEn: 'Pilates Saw', category: 'pilates-mat', defaultTint: 'rose', keywordsFa: ['اره', 'ساو', 'پیلاتس'], keywordsEn: ['saw', 'pilates', 'stretch'] },
  { id: 'side-kick', labelFa: 'لگد پهلو', labelEn: 'Side Kick', category: 'pilates-mat', defaultTint: 'blush', keywordsFa: ['پهلو', 'پیلاتس', 'لگد', 'ران'], keywordsEn: ['side kick', 'pilates', 'hip'] },
  { id: 'clamshell', labelFa: 'کلم‌شل', labelEn: 'Clamshell', category: 'pilates-mat', defaultTint: 'rose', keywordsFa: ['صدف', 'کلم شل', 'لگن', 'باسن'], keywordsEn: ['clamshell', 'hip', 'glute'] },
  { id: 'donkey-kick', labelFa: 'لگد پشت باسن', labelEn: 'Donkey Kick', category: 'pilates-mat', defaultTint: 'blush', keywordsFa: ['باسن', 'پیلاتس', 'لگد'], keywordsEn: ['donkey kick', 'glutes'] },
  { id: 'fire-hydrant', labelFa: 'باز کردن لگن', labelEn: 'Fire Hydrant', category: 'pilates-mat', defaultTint: 'lavender', keywordsFa: ['لگن', 'باسن', 'پیلاتس'], keywordsEn: ['fire hydrant', 'hip', 'glute'] },

  // 5. Pilates Equipment & Props (10)
  { id: 'reformer', labelFa: 'ریفورمر پیلاتس', labelEn: 'Reformer', category: 'pilates-props', defaultTint: 'sage', keywordsFa: ['ریفورمر', 'دستگاه', 'پیلاتس'], keywordsEn: ['reformer', 'pilates', 'carriage'] },
  { id: 'magic-circle', labelFa: 'حلقه پیلاتس', labelEn: 'Magic Circle', category: 'pilates-props', defaultTint: 'lavender', keywordsFa: ['حلقه', 'رینگ', 'پیلاتس'], keywordsEn: ['ring', 'magic circle', 'pilates'] },
  { id: 'stability-ball', labelFa: 'توپ پیلاتس', labelEn: 'Pilates Ball', category: 'pilates-props', defaultTint: 'sky', keywordsFa: ['توپ', 'فیتبال', 'پیلاتس'], keywordsEn: ['ball', 'swiss ball', 'pilates'] },
  { id: 'resistance-band', labelFa: 'کش ورزشی', labelEn: 'Resistance Band', category: 'pilates-props', defaultTint: 'blush', keywordsFa: ['کش', 'تراباند', 'پیلاتس'], keywordsEn: ['band', 'resistance', 'loop'] },
  { id: 'foam-roller', labelFa: 'فوم رولر', labelEn: 'Foam Roller', category: 'pilates-props', defaultTint: 'amber', keywordsFa: ['فوم', 'رولر', 'ماساژ', 'پیلاتس'], keywordsEn: ['foam roller', 'release', 'pilates'] },
  { id: 'pilates-box', labelFa: 'باکس پیلاتس', labelEn: 'Pilates Box', category: 'pilates-props', defaultTint: 'sage', keywordsFa: ['باکس', 'پیلاتس', 'جعبه'], keywordsEn: ['box', 'pilates', 'sitting'] },
  { id: 'ankle-weights', labelFa: 'وزنه مچ پا', labelEn: 'Ankle Weights', category: 'pilates-props', defaultTint: 'rose', keywordsFa: ['وزنه', 'مچ', 'پیلاتس'], keywordsEn: ['ankle weights', 'bala', 'pilates'] },
  { id: 'yoga-block', labelFa: 'آجر یوگا و پیلاتس', labelEn: 'Studio Block', category: 'pilates-props', defaultTint: 'amber', keywordsFa: ['آجر', 'بلاک', 'یوگا', 'پیلاتس'], keywordsEn: ['block', 'yoga', 'prop'] },
  { id: 'pilates-mat', labelFa: 'مت پیلاتس', labelEn: 'Pilates Mat', category: 'pilates-props', defaultTint: 'sage', keywordsFa: ['مت', 'زیرانداز', 'پیلاتس'], keywordsEn: ['mat', 'pilates', 'floor'] },
  { id: 'barre', labelFa: 'بار پیلاتس', labelEn: 'Barre Workout', category: 'pilates-props', defaultTint: 'blush', keywordsFa: ['بار', 'باله', 'پیلاتس'], keywordsEn: ['barre', 'ballet', 'pilates'] },

  // 6. Cardio & Dynamic Movement (10)
  { id: 'jumping-jack', labelFa: 'پروانه', labelEn: 'Jumping Jack', category: 'cardio', defaultTint: 'amber', keywordsFa: ['پروانه', 'جامپینگ', 'جک', 'کاردیو'], keywordsEn: ['jumping jack', 'cardio', 'warmup'] },
  { id: 'high-knees', labelFa: 'زانو بلند', labelEn: 'High Knees', category: 'cardio', defaultTint: 'rose', keywordsFa: ['زانو بلند', 'درجا', 'دو'], keywordsEn: ['high knees', 'run', 'cardio'] },
  { id: 'burpee', labelFa: 'برپی', labelEn: 'Burpee', category: 'cardio', defaultTint: 'rose', keywordsFa: ['برپی', 'پرش', 'شنا', 'فول بادی'], keywordsEn: ['burpee', 'hiit', 'full body'] },
  { id: 'butt-kicks', labelFa: 'پاشنه به باسن', labelEn: 'Butt Kicks', category: 'cardio', defaultTint: 'blush', keywordsFa: ['پاشنه', 'درجا', 'گرم کردن'], keywordsEn: ['butt kicks', 'warmup', 'cardio'] },
  { id: 'skater', labelFa: 'اسکیت جانبی', labelEn: 'Skater Hop', category: 'cardio', defaultTint: 'sky', keywordsFa: ['اسکیت', 'پرش', 'جانبی'], keywordsEn: ['skater', 'lateral', 'cardio'] },
  { id: 'jump-rope', labelFa: 'طناب زدن', labelEn: 'Jump Rope', category: 'cardio', defaultTint: 'amber', keywordsFa: ['طناب', 'پرش', 'کاردیو'], keywordsEn: ['jump rope', 'skipping', 'cardio'] },
  { id: 'walk', labelFa: 'پیاده‌روی', labelEn: 'Brisk Walk', category: 'cardio', defaultTint: 'sage', keywordsFa: ['پیاده روی', 'قدم', 'راه رفتن'], keywordsEn: ['walk', 'steps', 'outdoor'] },
  { id: 'run', labelFa: 'دویدن ملایم', labelEn: 'Light Jog', category: 'cardio', defaultTint: 'sky', keywordsFa: ['دویدن', 'جاگینگ', 'دو'], keywordsEn: ['run', 'jog', 'cardio'] },
  { id: 'cycling', labelFa: 'دوچرخه‌سواری', labelEn: 'Cycling', category: 'cardio', defaultTint: 'sage', keywordsFa: ['دوچرخه', 'اسپینینگ', 'پا'], keywordsEn: ['cycling', 'bike', 'spin'] },
  { id: 'stairs', labelFa: 'پله‌نوردی', labelEn: 'Stair Climb', category: 'cardio', defaultTint: 'lavender', keywordsFa: ['پله', 'نردبان', 'کاردیو'], keywordsEn: ['stairs', 'climb', 'steps'] },

  // 7. Flexibility, Mobility & Recovery (13)
  { id: 'stretch', labelFa: 'کشش ستون فقرات', labelEn: 'Spine Stretch', category: 'mobility', defaultTint: 'amber', keywordsFa: ['کشش', 'ستون فقرات', 'انعطاف'], keywordsEn: ['stretch', 'spine', 'flexibility'] },
  { id: 'child-pose', labelFa: 'حرکت کودک', labelEn: "Child's Pose", category: 'mobility', defaultTint: 'sage', keywordsFa: ['کودک', 'سجده', 'ریکاوری', 'کشش'], keywordsEn: ['child pose', 'rest', 'stretch'] },
  { id: 'cobra', labelFa: 'کبرا', labelEn: 'Cobra Stretch', category: 'mobility', defaultTint: 'amber', keywordsFa: ['کبرا', 'کشش', 'شکم', 'کمر'], keywordsEn: ['cobra', 'extension', 'yoga'] },
  { id: 'down-dog', labelFa: 'سگ سرپایین', labelEn: 'Downward Dog', category: 'mobility', defaultTint: 'lavender', keywordsFa: ['سگ سرپایین', 'پشت پا', 'کشش'], keywordsEn: ['downward dog', 'hamstring', 'yoga'] },
  { id: 'pigeon', labelFa: 'کشش کبوتر', labelEn: 'Pigeon Stretch', category: 'mobility', defaultTint: 'rose', keywordsFa: ['کبوتر', 'لگن', 'کشش'], keywordsEn: ['pigeon', 'hip', 'stretch'] },
  { id: 'hamstring-stretch', labelFa: 'کشش همسترینگ', labelEn: 'Hamstring Stretch', category: 'mobility', defaultTint: 'sky', keywordsFa: ['همسترینگ', 'پشت پا', 'کشش'], keywordsEn: ['hamstring', 'leg stretch'] },
  { id: 'quad-stretch', labelFa: 'کشش چهارسر', labelEn: 'Quad Stretch', category: 'mobility', defaultTint: 'sage', keywordsFa: ['چهارسر', 'جلوران', 'کشش'], keywordsEn: ['quad', 'thigh', 'stretch'] },
  { id: 'neck-stretch', labelFa: 'رهاسازی گردن', labelEn: 'Neck Release', category: 'mobility', defaultTint: 'lavender', keywordsFa: ['گردن', 'کشش', 'آرامش'], keywordsEn: ['neck', 'release', 'mobility'] },
  { id: 'shoulder-stretch', labelFa: 'باز کردن شانه', labelEn: 'Shoulder Opener', category: 'mobility', defaultTint: 'blush', keywordsFa: ['شانه', 'کتف', 'کشش'], keywordsEn: ['shoulder', 'chest opener'] },
  { id: 'hip-flexor', labelFa: 'کشش خم‌کننده لگن', labelEn: 'Hip Flexor Stretch', category: 'mobility', defaultTint: 'rose', keywordsFa: ['لگن', 'کشش', 'سوئس'], keywordsEn: ['hip flexor', 'lunge stretch'] },
  { id: 'forward-fold', labelFa: 'خم به جلو', labelEn: 'Forward Fold', category: 'mobility', defaultTint: 'sky', keywordsFa: ['خم', 'جلو', 'کشش'], keywordsEn: ['forward fold', 'toe touch'] },
  { id: 'butterfly', labelFa: 'کشش پروانه', labelEn: 'Butterfly Stretch', category: 'mobility', defaultTint: 'blush', keywordsFa: ['پروانه', 'کشاله', 'لگن'], keywordsEn: ['butterfly', 'groin', 'stretch'] },
  { id: 'wrist-mobility', labelFa: 'نرمش مچ دست', labelEn: 'Wrist Mobility', category: 'mobility', defaultTint: 'amber', keywordsFa: ['مچ', 'دست', 'نرمش', 'شنا'], keywordsEn: ['wrist', 'mobility', 'warmup'] },

  // 8. Mindfulness, Breath & Daily Wellness (13)
  { id: 'breathwork', labelFa: 'تنفس آگاهانه', labelEn: 'Breathwork', category: 'mindfulness', defaultTint: 'sky', keywordsFa: ['تنفس', 'نفس', 'دم', 'بازدم'], keywordsEn: ['breath', 'breathwork', 'inhale'] },
  { id: 'box-breathing', labelFa: 'تنفس جعبه‌ای', labelEn: 'Box Breathing', category: 'mindfulness', defaultTint: 'lavender', keywordsFa: ['تنفس', 'جعبه', 'آرامش'], keywordsEn: ['box breathing', 'calm'] },
  { id: 'meditation', labelFa: 'مدیتیشن', labelEn: 'Meditation', category: 'mindfulness', defaultTint: 'amber', keywordsFa: ['مدیتیشن', 'مراقبه', 'ذهن'], keywordsEn: ['meditation', 'zen', 'mindful'] },
  { id: 'gratitude', labelFa: 'شکرگزاری', labelEn: 'Gratitude', category: 'mindfulness', defaultTint: 'rose', keywordsFa: ['شکرگزاری', 'قلب', 'عشق', 'احساس'], keywordsEn: ['gratitude', 'heart', 'love'] },
  { id: 'hydration', labelFa: 'آب روزانه', labelEn: 'Hydration', category: 'mindfulness', defaultTint: 'sky', keywordsFa: ['آب', 'آبرسانی', 'هیدراته'], keywordsEn: ['water', 'hydration', 'drink'] },
  { id: 'herbal-tea', labelFa: 'دمنوش آرامش', labelEn: 'Herbal Tea', category: 'mindfulness', defaultTint: 'sage', keywordsFa: ['دمنوش', 'چای', 'آرامش'], keywordsEn: ['tea', 'herbal', 'warm'] },
  { id: 'sleep', labelFa: 'خواب باکیفیت', labelEn: 'Restful Sleep', category: 'mindfulness', defaultTint: 'lavender', keywordsFa: ['خواب', 'استراحت', 'شب'], keywordsEn: ['sleep', 'rest', 'night'] },
  { id: 'sunlight', labelFa: 'نور صبحگاهی', labelEn: 'Morning Sunlight', category: 'mindfulness', defaultTint: 'amber', keywordsFa: ['خورشید', 'آفتاب', 'صبح'], keywordsEn: ['sun', 'morning', 'light'] },
  { id: 'journal', labelFa: 'یادداشت روزانه', labelEn: 'Journaling', category: 'mindfulness', defaultTint: 'blush', keywordsFa: ['یادداشت', 'ژورنال', 'نوشتن'], keywordsEn: ['journal', 'notes', 'write'] },
  { id: 'posture', labelFa: 'اصلاح پوسچر', labelEn: 'Posture Check', category: 'mindfulness', defaultTint: 'sage', keywordsFa: ['پوسچر', 'قامت', 'ستون فقرات'], keywordsEn: ['posture', 'alignment', 'tall'] },
  { id: 'eye-rest', labelFa: 'استراحت چشم', labelEn: 'Eye Rest', category: 'mindfulness', defaultTint: 'sky', keywordsFa: ['چشم', 'استراحت', 'نگاه'], keywordsEn: ['eye', 'rest', 'screen break'] },
  { id: 'pelvic-floor', labelFa: 'کگل و کف لگن', labelEn: 'Pelvic Floor', category: 'mindfulness', defaultTint: 'rose', keywordsFa: ['کگل', 'کف لگن', 'پیلاتس'], keywordsEn: ['pelvic floor', 'kegel', 'core'] },
  { id: 'mindful-bell', labelFa: 'تایم ریلکسیشن', labelEn: 'Relaxation Chime', category: 'mindfulness', defaultTint: 'amber', keywordsFa: ['ریلکس', 'آرامش', 'زنگ'], keywordsEn: ['relax', 'chime', 'calm'] },

  // 9. Extended Squats & Lower Body (+8)
  { id: 'bulgarian-split-squat', labelFa: 'اسکوات بلغاری', labelEn: 'Bulgarian Split Squat', category: 'squats-lower', defaultTint: 'lavender', keywordsFa: ['اسکوات', 'بلغاری', 'تک پا', 'لانج'], keywordsEn: ['bulgarian', 'split squat', 'single leg'] },
  { id: 'box-squat', labelFa: 'اسکوات روی باکس', labelEn: 'Box Squat', category: 'squats-lower', defaultTint: 'sage', keywordsFa: ['اسکوات', 'باکس', 'صندلی'], keywordsEn: ['box squat', 'bench', 'squat'] },
  { id: 'cossack-squat', labelFa: 'اسکوات کازاک', labelEn: 'Cossack Squat', category: 'squats-lower', defaultTint: 'sky', keywordsFa: ['اسکوات', 'کازاک', 'پهلو', 'کشش'], keywordsEn: ['cossack', 'side squat', 'mobility'] },
  { id: 'squat-hold', labelFa: 'مکث اسکوات', labelEn: 'Squat Hold', category: 'squats-lower', defaultTint: 'amber', keywordsFa: ['اسکوات', 'مکث', 'ایزومتریک', 'هولد'], keywordsEn: ['squat hold', 'isometric', 'pause'] },
  { id: 'good-morning', labelFa: 'گودمورنینگ', labelEn: 'Good Morning', category: 'squats-lower', defaultTint: 'blush', keywordsFa: ['گودمورنینگ', 'پشت پا', 'کمر', 'همسترینگ'], keywordsEn: ['good morning', 'hamstring', 'hinge'] },
  { id: 'romanian-deadlift', labelFa: 'ددلیفت رومانیایی', labelEn: 'Romanian Deadlift', category: 'squats-lower', defaultTint: 'rose', keywordsFa: ['ددلیفت', 'رومانیایی', 'پشت پا', 'باسن'], keywordsEn: ['deadlift', 'rdl', 'hamstring'] },
  { id: 'hip-thrust', labelFa: 'هیپ تراست', labelEn: 'Hip Thrust', category: 'squats-lower', defaultTint: 'rose', keywordsFa: ['هیپ تراست', 'باسن', 'لگن', 'پل'], keywordsEn: ['hip thrust', 'glutes', 'bridge'] },
  { id: 'glute-kickback', labelFa: 'کیک‌بک باسن', labelEn: 'Glute Kickback', category: 'squats-lower', defaultTint: 'blush', keywordsFa: ['کیک بک', 'باسن', 'پیلاتس'], keywordsEn: ['kickback', 'glutes', 'donkey'] },

  // 10. Extended Push-ups & Upper Body (+8)
  { id: 'hindu-pushup', labelFa: 'شنا هندو', labelEn: 'Hindu Push-up', category: 'pushups-upper', defaultTint: 'amber', keywordsFa: ['شنا', 'هندو', 'یوگا', 'موجی'], keywordsEn: ['hindu', 'dive bomber', 'pushup'] },
  { id: 'archer-pushup', labelFa: 'شنا کماندار', labelEn: 'Archer Push-up', category: 'pushups-upper', defaultTint: 'lavender', keywordsFa: ['شنا', 'کماندار', 'آرچر', 'تک دست'], keywordsEn: ['archer', 'pushup', 'unilateral'] },
  { id: 'spiderman-pushup', labelFa: 'شنا اسپایدرمن', labelEn: 'Spiderman Push-up', category: 'pushups-upper', defaultTint: 'rose', keywordsFa: ['شنا', 'اسپایدرمن', 'زانو پهلو'], keywordsEn: ['spiderman', 'pushup', 'oblique'] },
  { id: 'clap-pushup', labelFa: 'شنا انفجاری', labelEn: 'Clap Push-up', category: 'pushups-upper', defaultTint: 'amber', keywordsFa: ['شنا', 'پرشی', 'انفجاری', 'دست زدن'], keywordsEn: ['clap', 'plyo', 'explosive pushup'] },
  { id: 'staggered-pushup', labelFa: 'شنا دست ناهمتراز', labelEn: 'Staggered Push-up', category: 'pushups-upper', defaultTint: 'sky', keywordsFa: ['شنا', 'ناهمتراز', 'یک دست جلو'], keywordsEn: ['staggered', 'offset', 'pushup'] },
  { id: 'superman', labelFa: 'سوپرمن پشت', labelEn: 'Superman Hold', category: 'pushups-upper', defaultTint: 'sage', keywordsFa: ['سوپرمن', 'فیله', 'کمر', 'پشت'], keywordsEn: ['superman', 'back extension', 'spine'] },
  { id: 'bent-over-row', labelFa: 'زیربغل خم', labelEn: 'Bent-Over Row', category: 'pushups-upper', defaultTint: 'lavender', keywordsFa: ['زیربغل', 'رو', 'پشت', 'دمبل'], keywordsEn: ['row', 'back', 'dumbbell'] },
  { id: 'lateral-raise', labelFa: 'نشر جانب', labelEn: 'Lateral Raise', category: 'pushups-upper', defaultTint: 'blush', keywordsFa: ['نشر جانب', 'سرشانه', 'دمبل', 'بازو'], keywordsEn: ['lateral raise', 'shoulder', 'arms'] },

  // 11. Extended Planks & Core (+8)
  { id: 'plank-up-down', labelFa: 'پلانک بالا-پایین', labelEn: 'Plank Up-Down', category: 'planks-core', defaultTint: 'amber', keywordsFa: ['پلانک', 'بالا پایین', 'ساعد'], keywordsEn: ['plank up down', 'commando', 'core'] },
  { id: 'side-plank-dip', labelFa: 'پلانک پهلو لگن', labelEn: 'Side Plank Dip', category: 'planks-core', defaultTint: 'sky', keywordsFa: ['پلانک', 'پهلو', 'لگن', 'دیپ'], keywordsEn: ['side plank dip', 'oblique'] },
  { id: 'star-plank', labelFa: 'پلانک ستاره‌ای', labelEn: 'Star Plank', category: 'planks-core', defaultTint: 'lavender', keywordsFa: ['پلانک', 'ستاره', 'پهلو', 'تعادل'], keywordsEn: ['star plank', 'side plank', 'balance'] },
  { id: 'v-ups', labelFa: 'وی‌آپ شکم', labelEn: 'V-Ups', category: 'planks-core', defaultTint: 'rose', keywordsFa: ['وی آپ', 'شکم', 'جک نایف'], keywordsEn: ['v-ups', 'abs', 'core'] },
  { id: 'flutter-kicks', labelFa: 'قیچی عمودی', labelEn: 'Flutter Kicks', category: 'planks-core', defaultTint: 'sky', keywordsFa: ['فلاتر', 'قیچی', 'زیرشکم', 'پا'], keywordsEn: ['flutter kicks', 'lower abs'] },
  { id: 'scissor-kicks', labelFa: 'قیچی ضربدری', labelEn: 'Scissor Kicks', category: 'planks-core', defaultTint: 'blush', keywordsFa: ['قیچی', 'ضربدری', 'شکم'], keywordsEn: ['scissors', 'abs', 'pilates'] },
  { id: 'heel-touches', labelFa: 'لمس پاشنه پهلو', labelEn: 'Heel Touches', category: 'planks-core', defaultTint: 'sage', keywordsFa: ['لمس پاشنه', 'پهلو', 'شکم'], keywordsEn: ['heel touch', 'penguin', 'oblique'] },
  { id: 'bear-crawl', labelFa: 'بیر پلانک', labelEn: 'Bear Plank Hold', category: 'planks-core', defaultTint: 'amber', keywordsFa: ['بیر پلانک', 'خرس', 'زانو معلق'], keywordsEn: ['bear plank', 'bear crawl', 'core'] },

  // 12. Extended Pilates Mat (+8)
  { id: 'pilates-jackknife', labelFa: 'جک‌نایف پیلاتس', labelEn: 'Pilates Jackknife', category: 'pilates-mat', defaultTint: 'lavender', keywordsFa: ['جک نایف', 'پیلاتس', 'معکوس'], keywordsEn: ['jackknife', 'pilates', 'inversion'] },
  { id: 'pilates-corkscrew', labelFa: 'کورک‌اسکرو پیلاتس', labelEn: 'Pilates Corkscrew', category: 'pilates-mat', defaultTint: 'sky', keywordsFa: ['پیچ گوشتی', 'کورک اسکرو', 'پیلاتس'], keywordsEn: ['corkscrew', 'pilates', 'circles'] },
  { id: 'pilates-open-leg-rocker', labelFa: 'اوپن لگ راکر', labelEn: 'Open Leg Rocker', category: 'pilates-mat', defaultTint: 'amber', keywordsFa: ['اوپن لگ', 'راکر', 'پیلاتس', 'تعادل'], keywordsEn: ['open leg rocker', 'pilates', 'balance'] },
  { id: 'pilates-seal', labelFa: 'حرکت فک پیلاتس', labelEn: 'Pilates Seal', category: 'pilates-mat', defaultTint: 'sage', keywordsFa: ['فک', 'سیل', 'پیلاتس', 'غلت'], keywordsEn: ['seal', 'pilates', 'rolling'] },
  { id: 'pilates-boomerang', labelFa: 'بومرنگ پیلاتس', labelEn: 'Pilates Boomerang', category: 'pilates-mat', defaultTint: 'rose', keywordsFa: ['بومرنگ', 'پیلاتس', 'پیشرفته'], keywordsEn: ['boomerang', 'pilates', 'teaser'] },
  { id: 'pilates-crab', labelFa: 'حرکت خرچنگ پیلاتس', labelEn: 'Pilates Crab', category: 'pilates-mat', defaultTint: 'blush', keywordsFa: ['خرچنگ', 'کرب', 'پیلاتس'], keywordsEn: ['crab', 'pilates', 'spine'] },
  { id: 'pilates-neck-pull', labelFa: 'نک‌پول پیلاتس', labelEn: 'Pilates Neck Pull', category: 'pilates-mat', defaultTint: 'lavender', keywordsFa: ['نک پول', 'پیلاتس', 'ستون فقرات'], keywordsEn: ['neck pull', 'pilates', 'rollup'] },
  { id: 'pilates-double-leg-stretch', labelFa: 'کشش دوپا پیلاتس', labelEn: 'Double Leg Stretch', category: 'pilates-mat', defaultTint: 'sage', keywordsFa: ['دابل لگ', 'کشش دوپا', 'پیلاتس'], keywordsEn: ['double leg stretch', 'pilates', 'core'] },

  // 13. Extended Pilates Equipment & Props (+8)
  { id: 'pilates-cadillac', labelFa: 'کادیلاک پیلاتس', labelEn: 'Pilates Cadillac', category: 'pilates-props', defaultTint: 'lavender', keywordsFa: ['کادیلاک', 'دستگاه', 'پیلاتس', 'تراپز'], keywordsEn: ['cadillac', 'trapeze', 'pilates'] },
  { id: 'wunda-chair', labelFa: 'صندلی ووندا پیلاتس', labelEn: 'Wunda Chair', category: 'pilates-props', defaultTint: 'amber', keywordsFa: ['صندلی', 'ووندا', 'پیلاتس', 'چیر'], keywordsEn: ['wunda chair', 'pilates chair'] },
  { id: 'ladder-barrel', labelFa: 'لدر برل پیلاتس', labelEn: 'Ladder Barrel', category: 'pilates-props', defaultTint: 'sage', keywordsFa: ['بشکه', 'برل', 'نردبان', 'پیلاتس'], keywordsEn: ['ladder barrel', 'pilates', 'extension'] },
  { id: 'spine-corrector', labelFa: 'اسپاین کارکتور', labelEn: 'Spine Corrector', category: 'pilates-props', defaultTint: 'sky', keywordsFa: ['کارکتور', 'قوس', 'ستون فقرات', 'پیلاتس'], keywordsEn: ['spine corrector', 'arc', 'pilates'] },
  { id: 'bosu-ball', labelFa: 'توپ بوسو', labelEn: 'BOSU Balance', category: 'pilates-props', defaultTint: 'sky', keywordsFa: ['بوسو', 'توپ تعادلی', 'تعادل'], keywordsEn: ['bosu', 'balance', 'dome'] },
  { id: 'kettlebell', labelFa: 'کتل‌بل', labelEn: 'Kettlebell Swing', category: 'pilates-props', defaultTint: 'rose', keywordsFa: ['کتل بل', 'وزنه', 'تاب'], keywordsEn: ['kettlebell', 'swing', 'strength'] },
  { id: 'pilates-sliders', labelFa: 'اسلایدر پیلاتس', labelEn: 'Gliding Sliders', category: 'pilates-props', defaultTint: 'blush', keywordsFa: ['اسلایدر', 'دیسک', 'لغزش', 'پیلاتس'], keywordsEn: ['sliders', 'gliders', 'discs'] },
  { id: 'toning-weights', labelFa: 'دمبل سبک پیلاتس', labelEn: 'Toning Dumbbells', category: 'pilates-props', defaultTint: 'sage', keywordsFa: ['دمبل', 'وزنه', 'تونینگ', 'پیلاتس'], keywordsEn: ['dumbbells', 'toning', 'weights'] },

  // 14. Extended Cardio (+8)
  { id: 'box-jump', labelFa: 'پرش روی باکس', labelEn: 'Box Jump', category: 'cardio', defaultTint: 'amber', keywordsFa: ['پرش', 'باکس', 'جامپ'], keywordsEn: ['box jump', 'plyo', 'cardio'] },
  { id: 'battle-ropes', labelFa: 'بتل روپ', labelEn: 'Battle Ropes', category: 'cardio', defaultTint: 'rose', keywordsFa: ['بتل روپ', 'طناب', 'موج'], keywordsEn: ['battle ropes', 'hiit', 'arms'] },
  { id: 'rowing', labelFa: 'روئینگ پاروزنی', labelEn: 'Rowing Machine', category: 'cardio', defaultTint: 'sky', keywordsFa: ['روئینگ', 'پارو', 'کاردیو'], keywordsEn: ['rowing', 'erg', 'cardio'] },
  { id: 'shadow-boxing', labelFa: 'بوکس هوایی', labelEn: 'Shadow Boxing', category: 'cardio', defaultTint: 'rose', keywordsFa: ['بوکس', 'مشت', 'کاردیو'], keywordsEn: ['boxing', 'punches', 'cardio'] },
  { id: 'star-jump', labelFa: 'پرش ستاره‌ای', labelEn: 'Star Jumps', category: 'cardio', defaultTint: 'amber', keywordsFa: ['پرش', 'ستاره', 'کاردیو'], keywordsEn: ['star jump', 'cardio', 'hiit'] },
  { id: 'sprint', labelFa: 'اسپرینت درجا', labelEn: 'Fast Sprint', category: 'cardio', defaultTint: 'blush', keywordsFa: ['اسپرینت', 'دو سرعت', 'کاردیو'], keywordsEn: ['sprint', 'fast run', 'hiit'] },
  { id: 'agility-ladder', labelFa: 'نردبان چابکی', labelEn: 'Agility Ladder', category: 'cardio', defaultTint: 'sage', keywordsFa: ['چابکی', 'نردبان', 'پله', 'پا'], keywordsEn: ['agility', 'ladder', 'footwork'] },
  { id: 'swimming-pool', labelFa: 'شنا در استخر', labelEn: 'Pool Swimming', category: 'cardio', defaultTint: 'sky', keywordsFa: ['شنا', 'استخر', 'آب', 'آبی'], keywordsEn: ['pool', 'swim', 'water'] },

  // 15. Extended Flexibility & Mobility (+8)
  { id: 'thoracic-rotation', labelFa: 'چرخش قفسه سینه', labelEn: 'Thoracic Rotation', category: 'mobility', defaultTint: 'sky', keywordsFa: ['قفسه سینه', 'چرخش', 'کتف', 'پیلاتس'], keywordsEn: ['thoracic', 't-spine', 'rotation'] },
  { id: 'world-greatest-stretch', labelFa: 'کشش جامع بدن', labelEn: "World's Greatest Stretch", category: 'mobility', defaultTint: 'sage', keywordsFa: ['کشش کامل', 'لانج', 'موبیلیتی'], keywordsEn: ['greatest stretch', 'lunge twist', 'mobility'] },
  { id: 'happy-baby', labelFa: 'کودک شاد', labelEn: 'Happy Baby Pose', category: 'mobility', defaultTint: 'blush', keywordsFa: ['کودک شاد', 'لگن', 'کمر', 'یوگا'], keywordsEn: ['happy baby', 'hip opener', 'yoga'] },
  { id: 'bridge-wheel', labelFa: 'پل کامل', labelEn: 'Full Wheel Bridge', category: 'mobility', defaultTint: 'rose', keywordsFa: ['پل کامل', 'چرخ', 'انعطاف', 'کمر'], keywordsEn: ['wheel', 'full bridge', 'backbend'] },
  { id: 'figure-four', labelFa: 'کشش شماره ۴ باسن', labelEn: 'Figure-Four Stretch', category: 'mobility', defaultTint: 'lavender', keywordsFa: ['شماره ۴', 'باسن', 'پیریفورمیس', 'کشش'], keywordsEn: ['figure four', 'glute stretch', 'piriformis'] },
  { id: 'ankle-mobility', labelFa: 'نرمش مچ پا', labelEn: 'Ankle Mobility', category: 'mobility', defaultTint: 'amber', keywordsFa: ['مچ پا', 'نرمش', 'اسکوات'], keywordsEn: ['ankle', 'dorsiflexion', 'mobility'] },
  { id: 'splits', labelFa: 'اسپیلیت و باز کردن پا', labelEn: 'Splits Stretch', category: 'mobility', defaultTint: 'rose', keywordsFa: ['اسپیلیت', 'باز کردن پا', '۱۸۰'], keywordsEn: ['splits', 'flexibility', 'legs'] },
  { id: 'mermaid-stretch', labelFa: 'پری دریایی پیلاتس', labelEn: 'Mermaid Stretch', category: 'mobility', defaultTint: 'sky', keywordsFa: ['پری دریایی', 'مرمید', 'پیلاتس', 'پهلو'], keywordsEn: ['mermaid', 'pilates', 'side bend'] },

  // 16. Extended Mindfulness & Wellness (+8)
  { id: 'guided-audio', labelFa: 'مدیتیشن صوتی', labelEn: 'Guided Meditation', category: 'mindfulness', defaultTint: 'lavender', keywordsFa: ['صوتی', 'هدفون', 'مدیتیشن', 'پادکست'], keywordsEn: ['audio', 'guided', 'headphones'] },
  { id: 'diaphragm-breath', labelFa: 'تنفس دیافراگمی', labelEn: 'Diaphragm Breathing', category: 'mindfulness', defaultTint: 'sky', keywordsFa: ['دیافراگم', 'تنفس', 'پیلاتس', 'دم'], keywordsEn: ['diaphragm', 'belly breath', 'pilates'] },
  { id: 'cold-shower', labelFa: 'دوش آب خنک', labelEn: 'Cold Shower', category: 'mindfulness', defaultTint: 'sky', keywordsFa: ['دوش', 'آب سرد', 'ریکاوری'], keywordsEn: ['cold shower', 'recovery', 'refresh'] },
  { id: 'healthy-bowl', labelFa: 'تغذیه سالم', labelEn: 'Mindful Nutrition', category: 'mindfulness', defaultTint: 'sage', keywordsFa: ['تغذیه', 'سالاد', 'غذا', 'سالم'], keywordsEn: ['nutrition', 'food', 'healthy meal'] },
  { id: 'vitamin-boost', labelFa: 'ویتامین و مکمل', labelEn: 'Daily Vitamins', category: 'mindfulness', defaultTint: 'amber', keywordsFa: ['ویتامین', 'مکمل', 'قرص'], keywordsEn: ['vitamin', 'supplement', 'health'] },
  { id: 'digital-detox', labelFa: 'سم‌زدایی دیجیتال', labelEn: 'Screen Detox', category: 'mindfulness', defaultTint: 'lavender', keywordsFa: ['موبایل', 'گوشی', 'دوری', 'استراحت'], keywordsEn: ['detox', 'no phone', 'unplug'] },
  { id: 'nature-walk', labelFa: 'قدم زدن در طبیعت', labelEn: 'Nature Connection', category: 'mindfulness', defaultTint: 'sage', keywordsFa: ['طبیعت', 'درخت', 'پارک', 'هوای تازه'], keywordsEn: ['nature', 'tree', 'fresh air'] },
  { id: 'stretch-break', labelFa: 'زنگ نرمش روزانه', labelEn: 'Movement Break', category: 'mindfulness', defaultTint: 'blush', keywordsFa: ['تایمر', 'زنگ', 'نرمش', 'وقفه'], keywordsEn: ['break', 'clock', 'hourly stretch'] },
];
