import type { LanguageCode } from '../types/wellness';
import { toPersianDigits } from './numberFormat';

export interface Translations {
  appName: string;
  navHome: string;
  navChallenges: string;
  navSettings: string;
  statsLabel: string;
  loveNoteLabel: string;
  breathPacerBtn: string;
  breathPacerTitle: string;
  breathPacerSubtitle: string;
  breathInhale: string;
  breathHold: string;
  breathExhale: string;
  breathStart: string;
  breathStop: string;
  breathCyclesDone: (n: number) => string;
  completedOf: (done: number, total: number) => string;
  allDoneTitle: string;
  allDoneSubtitle: string;
  completeAllBtn: string;
  longPressHint: string;
  lateNightBanner: string;
  overloadPrompt: (title: string, delta: number, unit: string) => string;
  overloadAccept: string;
  overloadDismiss: string;
  repsUnit: string;
  secondsUnit: string;
  todayProgress: string;
  streakDays: (n: number) => string;
  customizeHome: string;
  quickDone: string;
  addStep: (n: number, unit: string) => string;
  setLabel: (n: number) => string;
  setsSummary: (sets: number, perSet: number, unit: string) => string;
  resetToday: string;
  resetConfirmPrompt: string;
  resetConfirmYes: string;
  startTimer: string;
  pauseTimer: string;
  prepCountdownLabel: (sec: number) => string;
  intervalBeepToggle: string;
  dailyNoteLabel: string;
  dailyNotePlaceholder: string;
  restTimerBtn: string;
  restTimerRunning: (sec: number) => string;
  focusModeOpen: string;
  focusModeClose: string;
  completeNow: string;
  close: string;
  undoToast: string;
  undoBtn: string;
  moodPrompt: string;
  moodEnergized: string;
  moodCalm: string;
  moodStretch: string;
  restDayMark: string;
  restDayActive: string;
  restDayHint: string;
  challengesTitle: string;
  challengesSubtitle: string;
  searchExercisesPlaceholder: string;
  noExercisesMatchSearch: string;
  myPackagesHeading: string;
  createPackageBtn: string;
  saveRoutineAsPackageBtn: string;
  newPackageTitle: string;
  packageNameLabel: string;
  packageSelectItemsLabel: string;
  savePackage: string;
  packageEmpty: string;
  packageItemsCount: (n: number) => string;
  deletePackage: (name: string) => string;
  errorPackageName: string;
  errorPackageItems: string;
  activeItemsHeading: string;
  archivedItemsHeading: (n: number) => string;
  archivedHistoryNote: string;
  addChallengeBtn: string;
  newChallengeTitle: string;
  editChallengeTitle: string;
  updateChallenge: string;
  editChallengeLabel: (name: string) => string;
  moveUpLabel: (name: string) => string;
  moveDownLabel: (name: string) => string;
  liveTilePreviewLabel: string;
  nameFaLabel: string;
  nameEnLabel: string;
  smartSuggestionsLabel: string;
  smartSuggestionsHint: string;
  searchIconsPlaceholder: string;
  iconPickerLabel: string;
  tintPickerLabel: string;
  modeLabel: string;
  modeReps: string;
  modeSeconds: string;
  targetLabel: string;
  stepLabel: string;
  stepHelper: string;
  setsCountLabel: string;
  setsHelper: string;
  saveChallenge: string;
  cancel: string;
  activeLabel: string;
  hiddenLabel: string;
  deleteChallenge: (name: string) => string;
  settingsTitle: string;
  profileSection: string;
  avatarSectionLabel: string;
  uploadAvatarBtn: string;
  syncGmailAvatarBtn: string;
  removeAvatarBtn: string;
  avatarNone: string;
  avatarUploadedCustom: string;
  avatarSyncedGmail: string;
  displayNameLabel: string;
  subtitleLabel: string;
  loveNoteFieldLabel: string;
  loveNoteHint: string;
  saveProfile: string;
  savedBadge: string;
  appearanceSection: string;
  themeLabel: string;
  themeLight: string;
  themeDark: string;
  outdoorModeLabel: string;
  outdoorModeHint: string;
  cardLayoutLabel: string;
  cardLayoutGrid: string;
  cardLayoutCompact: string;
  paletteLabel: string;
  languageLabel: string;
  reminderLabel: string;
  reminderTimeLabel: string;
  exportIcsBtn: string;
  backupSectionLabel: string;
  exportBackupBtn: string;
  importBackupBtn: string;
  backupImportedToast: string;
  backupErrorToast: string;
  manageChallengesRow: string;
  cloudSyncRow: string;
  cloudConnected: string;
  cloudLocalOnly: string;
  signInGoogle: string;
  signOutGoogle: string;
  installAppRow: string;
  installOnIosTitle: string;
  installOnIosBody1: string;
  installOnIosBody2: string;
  installBtnLabel: string;
  iosBannerText: string;
  surpriseHeading: string;
  weeklyOverviewHeading: string;
  monthlyOverviewHeading: string;
  last7Days: string;
  todayTotalsSummary: (reps: number, sec: number) => string;
  dayDetailEmpty: string;
  dayDetailRest: string;
  shareWeeklyCardBtn: string;
  emptyChallengesTitle: string;
  emptyChallengesBody: string;
  goToChallenges: string;
  errorTitleRequired: string;
  errorInvalidTarget: string;
  offlineBanner: string;
}

const FA: Translations = {
  appName: 'نفس · استودیو سلامتی',
  navHome: 'امروز',
  navChallenges: 'چالش‌ها',
  navSettings: 'تنظیمات',
  statsLabel: 'آمار هفته و ماه',
  loveNoteLabel: 'پیام روزانه',
  breathPacerBtn: 'تنفس آرام',
  breathPacerTitle: 'تمرین تنفس ۴-۷-۸',
  breathPacerSubtitle: 'برای ریکاوری عضلات و آرامش ذهن بعد از تمرین',
  breathInhale: 'دم عمیق',
  breathHold: 'حبس نفس',
  breathExhale: 'بازدم آرام',
  breathStart: 'شروع تنفس',
  breathStop: 'توقف',
  breathCyclesDone: (n) => `${toPersianDigits(n)} چرخه آرامش کامل شد`,
  completedOf: (done, total) => `${toPersianDigits(done)} از ${toPersianDigits(total)} چالش تکمیل شد`,
  allDoneTitle: 'آفرین! تمام چالش‌های امروز انجام شد',
  allDoneSubtitle: 'تداوم کوچک هر روز، معجزه می‌سازد.',
  completeAllBtn: 'ثبت کل روتین امروز',
  longPressHint: 'نگه‌داشتن کارت برای تکمیل سریع',
  lateNightBanner: 'حالت آرامش شبانه فعال است — امشب با ملایمت به خودت استراحت بده.',
  overloadPrompt: (title, delta, unit) =>
    `۷ روز استریک عالی در ${title}! هدف را +${toPersianDigits(delta)} ${unit} افزایش دهیم؟`,
  overloadAccept: 'ارتقای هدف',
  overloadDismiss: 'بعداً',
  repsUnit: 'تکرار',
  secondsUnit: 'ثانیه',
  todayProgress: 'پیشرفت امروز',
  streakDays: (n) => (n === 0 ? 'شروع امروز' : `${toPersianDigits(n)} روز متوالی`),
  customizeHome: 'شخصی‌سازی چالش‌ها',
  quickDone: 'تکمیل شد',
  addStep: (n, unit) => `+${toPersianDigits(n)} ${unit}`,
  setLabel: (n) => `ست ${toPersianDigits(n)}`,
  setsSummary: (sets, perSet, unit) =>
    `${toPersianDigits(sets)} ست × ${toPersianDigits(perSet)} ${unit}`,
  resetToday: 'بازنشانی امروز',
  resetConfirmPrompt: 'مطمئنی صفر شود؟',
  resetConfirmYes: 'بله، صفر شود',
  startTimer: 'شروع تایمر',
  pauseTimer: 'توقف موقت',
  prepCountdownLabel: (sec) => `آماده شو... ${toPersianDigits(sec)}`,
  intervalBeepToggle: 'صدای راهنمای ۱۵ ثانیه',
  dailyNoteLabel: 'یادداشت تمرین امروز',
  dailyNotePlaceholder: 'حس بدن، فرم حرکت یا یک جمله کوتاه برای امروز...',
  restTimerBtn: 'استراحت ۳۰ ثانیه‌ای',
  restTimerRunning: (sec) => `استراحت: ${toPersianDigits(sec)} ثانیه`,
  focusModeOpen: 'حالت تمرکز تمام‌صفحه',
  focusModeClose: 'بازگشت از تمرکز',
  completeNow: 'ثبت تکمیل کامل',
  close: 'بستن',
  undoToast: 'تغییر ثبت شد',
  undoBtn: 'بازگشت',
  moodPrompt: 'حس‌وحال امروزت بعد از حرکت:',
  moodEnergized: 'پرانرژی',
  moodCalm: 'آرام و متمرکز',
  moodStretch: 'نیازمند کشش',
  restDayMark: 'ثبت روز استراحت',
  restDayActive: 'امروز روز استراحت و ریکاوری است (استریک حفظ شد)',
  restDayHint: 'برای استراحت بدون شکستن استریک روزانه',
  challengesTitle: 'مدیریت چالش‌ها',
  challengesSubtitle:
    'آیتم‌ها را ویرایش یا جابه‌جا کنید، پکیج شخصی بسازید و از ۱۶۴ آیکون دوتون انتخاب کنید.',
  searchExercisesPlaceholder: 'فیلتر سریع تمرین‌های من...',
  noExercisesMatchSearch: 'تمرینی با این نام پیدا نشد.',
  myPackagesHeading: 'پکیج‌های شخصی من',
  createPackageBtn: 'ایجاد پکیج جدید',
  saveRoutineAsPackageBtn: 'ذخیره روتین فعلی به‌عنوان پکیج',
  newPackageTitle: 'ساخت پکیج چالش',
  packageNameLabel: 'نام پکیج (مثلاً روتین صبحگاهی)',
  packageSelectItemsLabel: 'آیتم‌های این پکیج را انتخاب کنید',
  savePackage: 'ذخیره پکیج',
  packageEmpty:
    'هنوز پکیجی نساخته‌اید. می‌توانید از لیست تمرین‌های خودتان پکیج‌های دلخواه بسازید.',
  packageItemsCount: (n) => `${toPersianDigits(n)} تمرین`,
  deletePackage: (name) => `حذف پکیج ${name}`,
  errorPackageName: 'لطفاً نام پکیج را وارد کنید.',
  errorPackageItems: 'حداقل یک تمرین برای پکیج انتخاب کنید.',
  activeItemsHeading: 'آیتم‌های فعال صفحه اول',
  archivedItemsHeading: (n) => `حرکات بایگانی‌شده (${toPersianDigits(n)})`,
  archivedHistoryNote: 'با پنهان کردن یک حرکت، تاریخچه روزهای قبل آن برای همیشه حفظ می‌شود.',
  addChallengeBtn: 'افزودن چالش جدید',
  newChallengeTitle: 'ساخت چالش جدید',
  editChallengeTitle: 'ویرایش چالش',
  updateChallenge: 'ثبت ویرایش',
  editChallengeLabel: (name) => `ویرایش ${name}`,
  moveUpLabel: (name) => `انتقال ${name} به بالا`,
  moveDownLabel: (name) => `انتقال ${name} به پایین`,
  liveTilePreviewLabel: 'پیش‌نمایش کارت در صفحه اول',
  nameFaLabel: 'نام چالش (فارسی)',
  nameEnLabel: 'نام انگلیسی (اختیاری)',
  smartSuggestionsLabel: 'پیشنهاد هوشمند بر اساس نام چالش',
  smartSuggestionsHint:
    'با تایپ نام حرکت (مثل «شنا»، «اسکوات» یا «پیلاتس»)، آیکون‌های مرتبط اینجا پیشنهاد می‌شوند.',
  searchIconsPlaceholder: 'جستجو در ۱۶۴ آیکون (مثلاً: شنا، اسکوات، پیلاتس، کشش...)',
  iconPickerLabel: 'کتابخانه آیکون‌های دوتون',
  tintPickerLabel: 'طیف رنگی شیشه‌ای',
  modeLabel: 'نوع اندازه‌گیری',
  modeReps: 'تعداد تکرار',
  modeSeconds: 'زمان (ثانیه)',
  targetLabel: 'هدف روزانه',
  stepLabel: 'افزایش با هر لمس',
  stepHelper: 'با هر بار زدن دکمه سریع روی کارت، چه تعداد اضافه شود؟ (مثلاً ۵ تا ۵ تا)',
  setsCountLabel: 'تعداد ست (اختیاری)',
  setsHelper: 'مثلاً ۳ برای نمایش دکمه‌های ست ۱، ست ۲، ست ۳',
  saveChallenge: 'ذخیره در صفحه اول',
  cancel: 'انصراف',
  activeLabel: 'فعال در صفحه اول',
  hiddenLabel: 'بایگانی‌شده (پنهان)',
  deleteChallenge: (name) => `حذف ${name}`,
  settingsTitle: 'تنظیمات',
  profileSection: 'پروفایل، آواتار و پیام‌های سورپرایز',
  avatarSectionLabel: 'تصویر پروفایل',
  uploadAvatarBtn: 'انتخاب عکس از گالری',
  syncGmailAvatarBtn: 'همگام‌سازی عکس جیمیل',
  removeAvatarBtn: 'حذف آواتار',
  avatarNone: 'بدون تصویر (آیکون مینیمال)',
  avatarUploadedCustom: 'تصویر انتخابی دستگاه',
  avatarSyncedGmail: 'همگام با عکس جیمیل',
  displayNameLabel: 'نام نمایشی',
  subtitleLabel: 'عنوان کوتاه (زیرنام)',
  loveNoteFieldLabel: 'پیام‌های انگیزشی و سورپرایز',
  loveNoteHint:
    'می‌توانید چند پیام را با خط --- جدا کنید تا هر روز یا با تکمیل تمرین پیام تازه‌ای نمایش داده شود.',
  saveProfile: 'ذخیره تغییرات',
  savedBadge: 'ذخیره شد',
  appearanceSection: 'ظاهر و زبان',
  themeLabel: 'حالت شیشه‌ای',
  themeLight: 'روشن و لطیف',
  themeDark: 'تیره دودی',
  outdoorModeLabel: 'حالت نور آفتاب (خوانایی بالا)',
  outdoorModeHint: 'کنتراست بیشتر کارت‌ها برای استفاده در فضای باز',
  cardLayoutLabel: 'چیدمان کارت‌های صفحه اول',
  cardLayoutGrid: 'شبکه‌ای ۲ ستونه',
  cardLayoutCompact: 'فشرده افقی',
  paletteLabel: 'طیف رنگی استودیو',
  languageLabel: 'زبان برنامه',
  reminderLabel: 'یادآور روزانه',
  reminderTimeLabel: 'ساعت یادآور',
  exportIcsBtn: 'افزودن یادآور به تقویم آیفون (.ics)',
  backupSectionLabel: 'پشتیبان‌گیری آفلاین (فایل)',
  exportBackupBtn: 'خروجی فایل پشتیبان',
  importBackupBtn: 'بازیابی از فایل',
  backupImportedToast: 'داده‌ها با موفقیت بازیابی شدند',
  backupErrorToast: 'فایل پشتیبان معتبر نیست',
  manageChallengesRow: 'تغییر چالش‌ها و پکیج‌ها',
  cloudSyncRow: 'همگام‌سازی ابری و جیمیل',
  cloudConnected: 'متصل به جیمیل و فضای ابری',
  cloudLocalOnly: 'ذخیره محلی روی دستگاه',
  signInGoogle: 'اتصال با جیمیل',
  signOutGoogle: 'خروج از حساب',
  installAppRow: 'نصب روی صفحه اصلی آیفون',
  installOnIosTitle: 'افزودن به صفحه اصلی آیفون',
  installOnIosBody1: '۱. در نوار پایین سافاری دکمه Share (مربع با فلش رو به بالا) را لمس کنید.',
  installOnIosBody2: '۲. به پایین اسکرول کرده و گزینه Add to Home Screen را بزنید.',
  installBtnLabel: 'نصب وب‌اپ',
  iosBannerText: 'برای دسترسی سریع روی آیفون، در سافاری گزینه Add to Home Screen را بزنید.',
  surpriseHeading: 'یک یادداشت برای تو',
  weeklyOverviewHeading: 'روند ۷ روز گذشته',
  monthlyOverviewHeading: 'تقویم شمسی ماه جاری',
  last7Days: '۷ روز اخیر',
  todayTotalsSummary: (reps, sec) =>
    `جمع امروز: ${toPersianDigits(reps)} تکرار · ${toPersianDigits(sec)} ثانیه`,
  dayDetailEmpty: 'در این روز هنوز تمرینی ثبت نشده است.',
  dayDetailRest: 'این روز به‌عنوان روز استراحت و ریکاوری ثبت شده است.',
  shareWeeklyCardBtn: 'ذخیره تصویر گزارش هفتگی',
  emptyChallengesTitle: 'هیچ چالشی در صفحه اول فعال نیست',
  emptyChallengesBody: 'یک پکیج بسازید یا حرکت جدیدی اضافه کنید تا آیکون‌های دوتون نمایش داده شوند.',
  goToChallenges: 'مدیریت چالش‌ها',
  errorTitleRequired: 'لطفاً نام چالش را وارد کنید.',
  errorInvalidTarget: 'هدف روزانه باید بین ۱ تا ۳۶۰۰ باشد.',
  offlineBanner: 'حالت آفلاین — داده‌ها روی دستگاه شما ذخیره می‌شوند.',
};

const EN: Translations = {
  appName: 'Nafas · Wellness Studio',
  navHome: 'Today',
  navChallenges: 'Challenges',
  navSettings: 'Settings',
  statsLabel: 'Weekly & monthly stats',
  loveNoteLabel: 'Daily note',
  breathPacerBtn: 'Breath Pacer',
  breathPacerTitle: '4-7-8 Calm Breathing',
  breathPacerSubtitle: 'Slow recovery pacing after your daily routine',
  breathInhale: 'Inhale',
  breathHold: 'Hold',
  breathExhale: 'Exhale',
  breathStart: 'Start Pacer',
  breathStop: 'Stop',
  breathCyclesDone: (n) => `${n} calm cycles completed`,
  completedOf: (done, total) => `${done} of ${total} completed`,
  allDoneTitle: 'Beautifully done! All daily challenges complete',
  allDoneSubtitle: 'Small daily rituals build lasting strength.',
  completeAllBtn: 'Complete Today’s Routine',
  longPressHint: 'Long-press any card to complete',
  lateNightBanner: 'Late-night calm active — take time to wind down gently tonight.',
  overloadPrompt: (title, delta, unit) =>
    `7-day streak in ${title}! Bump target by +${delta} ${unit}?`,
  overloadAccept: 'Upgrade Target',
  overloadDismiss: 'Later',
  repsUnit: 'reps',
  secondsUnit: 'sec',
  todayProgress: "Today's Rhythm",
  streakDays: (n) => (n === 0 ? 'Start today' : `${n} day streak`),
  customizeHome: 'Customize Challenges',
  quickDone: 'Done',
  addStep: (n, unit) => `+${n} ${unit}`,
  setLabel: (n) => `Set ${n}`,
  setsSummary: (sets, perSet, unit) => `${sets} sets × ${perSet} ${unit}`,
  resetToday: 'Reset today',
  resetConfirmPrompt: 'Reset to 0?',
  resetConfirmYes: 'Yes, Reset',
  startTimer: 'Start Timer',
  pauseTimer: 'Pause',
  prepCountdownLabel: (sec) => `Get ready... ${sec}`,
  intervalBeepToggle: '15s soft chime cue',
  dailyNoteLabel: "Today's workout note",
  dailyNotePlaceholder: 'How did your form or energy feel today?',
  restTimerBtn: '30s Rest Timer',
  restTimerRunning: (sec) => `Rest: ${sec}s`,
  focusModeOpen: 'Fullscreen Focus Timer',
  focusModeClose: 'Exit Focus',
  completeNow: 'Mark Complete',
  close: 'Close',
  undoToast: 'Progress updated',
  undoBtn: 'Undo',
  moodPrompt: 'How do you feel today?',
  moodEnergized: 'Energized',
  moodCalm: 'Calm',
  moodStretch: 'Need Stretch',
  restDayMark: 'Mark Rest Day',
  restDayActive: 'Rest & recovery day active (streak preserved)',
  restDayHint: 'Take a recovery day without breaking your streak',
  challengesTitle: 'Daily Challenges',
  challengesSubtitle:
    'Reorder, edit, or build custom exercises with 164 duotone icons and reusable packages.',
  searchExercisesPlaceholder: 'Filter my exercises...',
  noExercisesMatchSearch: 'No exercises match that search.',
  myPackagesHeading: 'My Custom Packages',
  createPackageBtn: 'Create Package',
  saveRoutineAsPackageBtn: 'Save Active Routine as Package',
  newPackageTitle: 'New Challenge Package',
  packageNameLabel: 'Package Name (e.g. Morning Flow)',
  packageSelectItemsLabel: 'Select exercises to include',
  savePackage: 'Save Package',
  packageEmpty:
    'No custom packages yet. Group your favorite exercises into reusable routines.',
  packageItemsCount: (n) => `${n} exercises`,
  deletePackage: (name) => `Delete package ${name}`,
  errorPackageName: 'Please enter a package name.',
  errorPackageItems: 'Select at least one exercise for the package.',
  activeItemsHeading: 'Home Screen Tiles',
  archivedItemsHeading: (n) => `Archived Exercises (${n})`,
  archivedHistoryNote: 'Hiding an exercise keeps all previous daily history intact.',
  addChallengeBtn: 'Add Custom Challenge',
  newChallengeTitle: 'New Challenge Tile',
  editChallengeTitle: 'Edit Challenge Tile',
  updateChallenge: 'Save Changes',
  editChallengeLabel: (name) => `Edit ${name}`,
  moveUpLabel: (name) => `Move ${name} up`,
  moveDownLabel: (name) => `Move ${name} down`,
  liveTilePreviewLabel: 'Live Home Tile Preview',
  nameFaLabel: 'Persian Name',
  nameEnLabel: 'Challenge Title',
  smartSuggestionsLabel: 'Smart Icon Suggestions',
  smartSuggestionsHint:
    'Type an exercise name (like pushup, squat, or pilates) to see live matching icons.',
  searchIconsPlaceholder: 'Search 164+ icons (e.g. pushup, squat, pilates, stretch...)',
  iconPickerLabel: 'Duotone Icon Library',
  tintPickerLabel: 'Glass Tint',
  modeLabel: 'Tracking Mode',
  modeReps: 'Repetitions',
  modeSeconds: 'Hold / Timer (sec)',
  targetLabel: 'Daily Target',
  stepLabel: 'Quick-Tap Increment',
  stepHelper: 'How much each quick tap adds to your card (e.g. +5 reps or +15 sec)',
  setsCountLabel: 'Sets Count (optional)',
  setsHelper: 'e.g. 3 to display Set 1, Set 2, Set 3 pills',
  saveChallenge: 'Add to Home',
  cancel: 'Cancel',
  activeLabel: 'On Home',
  hiddenLabel: 'Archived',
  deleteChallenge: (name) => `Delete ${name}`,
  settingsTitle: 'Settings',
  profileSection: 'Profile, Avatar & Surprise Notes',
  avatarSectionLabel: 'Profile Avatar',
  uploadAvatarBtn: 'Choose Photo',
  syncGmailAvatarBtn: 'Sync Gmail Photo',
  removeAvatarBtn: 'Remove Avatar',
  avatarNone: 'Minimal icon (no photo)',
  avatarUploadedCustom: 'Custom uploaded photo',
  avatarSyncedGmail: 'Synced with Gmail photo',
  displayNameLabel: 'Display Name',
  subtitleLabel: 'Studio Subtitle',
  loveNoteFieldLabel: 'Surprise & Motivation Notes',
  loveNoteHint: 'Separate multiple messages with --- to rotate fresh notes daily.',
  saveProfile: 'Save Profile',
  savedBadge: 'Saved',
  appearanceSection: 'Glass Theme & Language',
  themeLabel: 'Glass Surface',
  themeLight: 'Luminous Light',
  themeDark: 'Smoked Dark',
  outdoorModeLabel: 'Outdoor Sun Mode',
  outdoorModeHint: 'Higher surface contrast for bright outdoor visibility',
  cardLayoutLabel: 'Home Card Layout',
  cardLayoutGrid: '2-Column Grid',
  cardLayoutCompact: 'Compact List',
  paletteLabel: 'Studio Palette',
  languageLabel: 'Language',
  reminderLabel: 'Daily Reminder',
  reminderTimeLabel: 'Reminder Time',
  exportIcsBtn: 'Add to iPhone Calendar (.ics)',
  backupSectionLabel: 'Offline File Backup',
  exportBackupBtn: 'Export JSON',
  importBackupBtn: 'Restore File',
  backupImportedToast: 'Backup restored successfully',
  backupErrorToast: 'Invalid backup file',
  manageChallengesRow: 'Customize Challenges & Packages',
  cloudSyncRow: 'Cloud Sync & Gmail',
  cloudConnected: 'Synced with Gmail & cloud',
  cloudLocalOnly: 'Saved locally on device',
  signInGoogle: 'Connect Gmail',
  signOutGoogle: 'Sign Out',
  installAppRow: 'Add to iPhone Home Screen',
  installOnIosTitle: 'Install on iPhone',
  installOnIosBody1: '1. Tap the Share button in Safari at the bottom of your screen.',
  installOnIosBody2: '2. Scroll down and tap Add to Home Screen.',
  installBtnLabel: 'Install App',
  iosBannerText: 'Install on iPhone: open Safari Share menu and tap Add to Home Screen.',
  surpriseHeading: 'A Note for You',
  weeklyOverviewHeading: 'Last 7 Days',
  monthlyOverviewHeading: 'This Month',
  last7Days: '7-day rhythm',
  todayTotalsSummary: (reps, sec) => `Today totals: ${reps} reps · ${sec} sec`,
  dayDetailEmpty: 'No exercises logged on this day yet.',
  dayDetailRest: 'Logged as a recovery rest day.',
  shareWeeklyCardBtn: 'Share Weekly Summary Card',
  emptyChallengesTitle: 'No active challenges on Home',
  emptyChallengesBody:
    'Create a custom package or add an exercise to populate your duotone home grid.',
  goToChallenges: 'Manage Challenges',
  errorTitleRequired: 'Please enter a challenge name.',
  errorInvalidTarget: 'Daily target must be between 1 and 3600.',
  offlineBanner: 'Offline mode — your progress is saved locally.',
};

export function getCopy(lang: LanguageCode): Translations {
  return lang === 'en' ? EN : FA;
}
