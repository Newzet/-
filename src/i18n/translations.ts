import type { LanguageCode } from '../types';

export const LANGUAGE_META: Record<LanguageCode, { label: string; dir: 'rtl' | 'ltr' }> = {
  ar: { label: 'العربية', dir: 'rtl' },
  en: { label: 'English', dir: 'ltr' },
  fr: { label: 'Français', dir: 'ltr' },
  ur: { label: 'اردو', dir: 'rtl' },
  tr: { label: 'Türkçe', dir: 'ltr' },
  id: { label: 'Bahasa Indonesia', dir: 'ltr' },
  ms: { label: 'Bahasa Melayu', dir: 'ltr' },
  bn: { label: 'বাংলা', dir: 'ltr' },
  fa: { label: 'فارسی', dir: 'rtl' },
  es: { label: 'Español', dir: 'ltr' },
  de: { label: 'Deutsch', dir: 'ltr' },
  ru: { label: 'Русский', dir: 'ltr' },
  zh: { label: '中文', dir: 'ltr' },
  hi: { label: 'हिन्दी', dir: 'ltr' },
  sw: { label: 'Kiswahili', dir: 'ltr' },
  bs: { label: 'Bosanski', dir: 'ltr' },
};

export interface Translations {
  brandTitle: string;
  navTasbih: string;
  navOrchard: string;
  navAnalytics: string;
  navRewards: string;
  navSettings: string;
  autoSaveBtn: string;
  autoSaveActive: string;
  syncSignOut: string;
  syncOfflineHint: string;
  themeDark: string;
  themeLight: string;
  installApp: string;
  installIOS: string;
  installIOSGuideTitle: string;
  installIOSStep1: string;
  installIOSStep2: string;
  close: string;
  offlineBanner: string;
  hadithPrefix: string;
  hadithText: string;
  bismillahPrompt: string;
  nextStep: string;
  startJourney: string;
  goalSetupTitle: string;
  goalSetupSubtitle: string;
  calcModeByCount: string;
  calcModeByDuration: string;
  dailyCountInputLabel: string;
  yearsInputLabel: string;
  daysInputLabel: string;
  estimatedDurationResult: string;
  requiredDailyResult: string;
  yearsUnit: string;
  daysUnit: string;
  perDayUnit: string;
  saveAndBegin: string;
  tasbihHeading: string;
  tasbihSubheading: string;
  pronunciationLabel: string;
  tapToCount: string;
  roundLabel: string;
  roundTargetLabel: string;
  roundTargetHint: string;
  soundToggle: string;
  hapticToggle: string;
  millionProgress: string;
  remainingToMillion: string;
  todayGoalTitle: string;
  editGoal: string;
  save: string;
  cancel: string;
  goalMetMessage: string;
  keepGoingMessage: string;
  streakDays: string;
  bestStreak: string;
  totalRecorded: string;
  analyticsTitle: string;
  analyticsSubtitle: string;
  range7Days: string;
  range30Days: string;
  range12Months: string;
  dailyAverage: string;
  projectedFinish: string;
  daysWord: string;
  completedWord: string;
  recentLogsTitle: string;
  dateCol: string;
  countCol: string;
  goalCol: string;
  statusCol: string;
  metLabel: string;
  inProgressLabel: string;
  noLogsYet: string;
  logFirstEntry: string;
  rewardsTitle: string;
  rewardsSubtitle: string;
  unlockedLabel: string;
  lockedLabel: string;
  shareSectionTitle: string;
  shareSectionSubtitle: string;
  shareNative: string;
  shareWhatsApp: string;
  shareX: string;
  shareTelegram: string;
  copyMessage: string;
  copiedConfirm: string;
  downloadCard: string;
  remindersTitle: string;
  remindersSubtitle: string;
  enableNotifications: string;
  notificationsEnabled: string;
  testChime: string;
  addReminder: string;
  reminderLabelPlaceholder: string;
  reminderTimeLabel: string;
  repeatDaily: string;
  repeatMorning: string;
  repeatEvening: string;
  repeatCustom: string;
  deleteLabel: string;
  settingsTitle: string;
  settingsSubtitle: string;
  languageLabel: string;
  appearanceLabel: string;
  feedbackSectionTitle: string;
  autoSaveSectionTitle: string;
  autoSaveDescription: string;
  replayWelcomeBtn: string;
  savedNotice: string;
  reminderToastTitle: string;
  dismiss: string;
  errorTitle: string;
  retry: string;
  orchardTitle: string;
  orchardSubtitle: string;
  orchardWateredCount: string;
  orchardNextTree: string;
  orchardRemainingToWater: string;
  orchardJumpToRiver: string;
  orchardJumpToStart: string;
  orchardJumpToMillion: string;
  orchardWateredStatus: string;
  orchardDryStatus: string;
  orchardSpringLabel: string;
  orchardSpringSub: string;
  orchardCrownLabel: string;
  orchardTreePrefix: string;
  orchardIstighfarUnit: string;
  orchardScrollUpHint: string;
  orchardAllWatered: string;
  privacyPolicy: string;
}

const EN_BASE: Translations = {
  brandTitle: 'Million Istighfar',
  navTasbih: 'Tasbih',
  navOrchard: 'Orchard',
  navAnalytics: 'Analytics',
  navRewards: 'Rewards & Alerts',
  navSettings: 'Settings',
  autoSaveBtn: 'Auto-Save',
  autoSaveActive: 'Auto-Save On',
  syncSignOut: 'Sign Out',
  syncOfflineHint: 'Saved locally on device',
  themeDark: 'Dark Mode',
  themeLight: 'Light Mode',
  installApp: 'Install App',
  installIOS: 'Install on iOS',
  installIOSGuideTitle: 'Install on iPhone / iPad',
  installIOSStep1: '1. Tap the Share button in Safari toolbar.',
  installIOSStep2: '2. Scroll down and tap Add to Home Screen.',
  close: 'Close',
  offlineBanner: 'Offline Mode — Your counts remain saved locally.',
  hadithPrefix: 'The Messenger of Allah (peace and blessings be upon him) said:',
  hadithText: 'Whoever constantly seeks forgiveness, Allah will appoint for him a way out of every distress, a relief from every anxiety, and provide for him from where he never expected.',
  bismillahPrompt: 'Say Bismillah and begin the Million Istighfar journey',
  nextStep: 'Continue',
  startJourney: 'Begin Journey',
  goalSetupTitle: 'Set Your Daily Istighfar Goal',
  goalSetupSubtitle: 'Choose your daily count or target timeline — you can change this anytime in Settings.',
  calcModeByCount: 'By Daily Count',
  calcModeByDuration: 'By Years & Days',
  dailyCountInputLabel: 'Daily Istighfar Target',
  yearsInputLabel: 'Years',
  daysInputLabel: 'Days',
  estimatedDurationResult: 'Estimated duration to reach 1,000,000:',
  requiredDailyResult: 'Required daily Istighfar:',
  yearsUnit: 'years',
  daysUnit: 'days',
  perDayUnit: 'per day',
  saveAndBegin: 'Save Goal & Start',
  tasbihHeading: 'Million Istighfar Tasbih',
  tasbihSubheading: 'A compact, calm counter focused on steady remembrance to complete 1,000,000 Istighfar.',
  pronunciationLabel: 'Pronunciation',
  tapToCount: 'أستغفر الله',
  roundLabel: 'Round',
  roundTargetLabel: 'Count per Round',
  roundTargetHint: 'Number of Istighfar before a silent vibration alert signals the end of a round.',
  soundToggle: 'Bead Sound',
  hapticToggle: 'Gentle Haptic',
  millionProgress: 'Progress to 1,000,000',
  remainingToMillion: 'Remaining',
  todayGoalTitle: "Today's Goal",
  editGoal: 'Edit in Settings',
  save: 'Save',
  cancel: 'Cancel',
  goalMetMessage: 'May Allah accept! Daily goal completed.',
  keepGoingMessage: 'Keep going steadily; consistent remembrance reaches one million.',
  streakDays: 'Current Streak',
  bestStreak: 'Best Streak',
  totalRecorded: 'Total Istighfar',
  analyticsTitle: 'Statistics & Growth',
  analyticsSubtitle: 'Track daily and monthly performance growth and estimated completion timeline.',
  range7Days: 'Last 7 Days',
  range30Days: 'Last 30 Days',
  range12Months: 'Monthly Growth (12M)',
  dailyAverage: 'Daily Average',
  projectedFinish: 'Estimated Days Left',
  daysWord: 'days',
  completedWord: 'Million Reached!',
  recentLogsTitle: 'Recorded Daily History',
  dateCol: 'Date',
  countCol: 'Count',
  goalCol: 'Goal',
  statusCol: 'Status',
  metLabel: 'Goal Met',
  inProgressLabel: 'In Progress',
  noLogsYet: 'No Istighfar recorded yet — start with a tap on the Tasbih.',
  logFirstEntry: 'Go to Tasbih',
  rewardsTitle: 'Milestones & Rewards',
  rewardsSubtitle: 'Earn motivating milestones along your journey to 1,000,000 Istighfar.',
  unlockedLabel: 'Unlocked',
  lockedLabel: 'In Progress',
  shareSectionTitle: 'Share Your Progress',
  shareSectionSubtitle: 'Encourage friends and family to remember Allah by sharing your milestone.',
  shareNative: 'Share',
  shareWhatsApp: 'WhatsApp',
  shareX: 'X',
  shareTelegram: 'Telegram',
  copyMessage: 'Copy Text',
  copiedConfirm: 'Copied',
  downloadCard: 'Download Achievement Card',
  remindersTitle: 'Custom Dhikr Reminders',
  remindersSubtitle: 'Schedule gentle daily reminders for morning, evening, or custom hours.',
  enableNotifications: 'Enable Browser Alerts',
  notificationsEnabled: 'Alerts Enabled',
  testChime: 'Test Chime',
  addReminder: 'Add Reminder',
  reminderLabelPlaceholder: 'e.g., After Fajr Istighfar',
  reminderTimeLabel: 'Time',
  repeatDaily: 'Daily',
  repeatMorning: 'Morning',
  repeatEvening: 'Evening',
  repeatCustom: 'Custom',
  deleteLabel: 'Delete',
  settingsTitle: 'App Settings',
  settingsSubtitle: 'Customize your daily Istighfar target, language, theme, and auto-save.',
  languageLabel: 'Language',
  appearanceLabel: 'Appearance',
  feedbackSectionTitle: 'Tasbih Feedback',
  autoSaveSectionTitle: 'Auto-Save Across Devices',
  autoSaveDescription: 'Connect your Google account to automatically save your progress across devices.',
  replayWelcomeBtn: 'View Welcome Hadith',
  savedNotice: 'Saved',
  reminderToastTitle: 'Time for Istighfar',
  dismiss: 'Dismiss',
  errorTitle: 'Unexpected Error',
  retry: 'Retry',
  orchardTitle: 'Million Istighfar Orchard',
  orchardSubtitle: 'Scroll upward as the river rises from the spring to water every tree along your path to 1,000,000.',
  orchardWateredCount: 'Blooming Trees',
  orchardNextTree: 'Next Tree',
  orchardRemainingToWater: 'to water',
  orchardJumpToRiver: 'River Head',
  orchardJumpToStart: 'Spring (0)',
  orchardJumpToMillion: 'Summit (1M)',
  orchardWateredStatus: 'Watered · In Bloom',
  orchardDryStatus: 'Dry · Awaiting Water',
  orchardSpringLabel: 'Wellspring of Istighfar',
  orchardSpringSub: 'Every remembrance sends living water upward through the orchard',
  orchardCrownLabel: 'Summit of the Million Orchard',
  orchardTreePrefix: 'Tree of',
  orchardIstighfarUnit: 'Istighfar',
  orchardScrollUpHint: 'Scroll up to explore trees',
  orchardAllWatered: 'All 1,009 orchard trees are blooming!',
  privacyPolicy: 'Privacy Policy',
};

export const TRANSLATIONS: Record<LanguageCode, Translations> = {
  ar: {
    brandTitle: 'مليون استغفار',
    navTasbih: 'المسبحة',
    navOrchard: 'البستان',
    navAnalytics: 'الإحصائيات',
    navRewards: 'المكافآت والتنبيهات',
    navSettings: 'الإعدادات',
    autoSaveBtn: 'حفظ تلقائي',
    autoSaveActive: 'حفظ تلقائي مفعّل',
    syncSignOut: 'تسجيل الخروج',
    syncOfflineHint: 'محفوظ محلياً على جهازك',
    themeDark: 'الوضع الليلي',
    themeLight: 'الوضع النهاري',
    installApp: 'تثبيت التطبيق',
    installIOS: 'تثبيت على آيفون',
    installIOSGuideTitle: 'التثبيت على iPhone / iPad',
    installIOSStep1: '١. اضغط على زر المشاركة (Share) في شريط سفاري.',
    installIOSStep2: '٢. اختر «إضافة إلى الشاشة الرئيسية» (Add to Home Screen).',
    close: 'إغلاق',
    offlineBanner: 'أنت الآن دون اتصال بالإنترنت — يتم حفظ ذكرك محلياً بأمان.',
    hadithPrefix: 'قال رسول الله صلى الله عليه وسلم:',
    hadithText: 'من لزم الاستغفار، جعل الله له من كل هم فرجا، ومن كل ضيق مخرجا، ورزقه من حيث لا يحتسب.',
    bismillahPrompt: 'قل بسم الله وابدأ رحلة المليون استغفار',
    nextStep: 'التالي',
    startJourney: 'ابدأ الرحلة',
    goalSetupTitle: 'حدد هدفك اليومي للاستغفار',
    goalSetupSubtitle: 'أدخل عدد الاستغفار اليومي أو المدة الزمنية المطلوبة، ويمكنك تعديل ذلك لاحقاً من إعدادات البرنامج.',
    calcModeByCount: 'حسب العدد اليومي',
    calcModeByDuration: 'حسب السنوات والأيام',
    dailyCountInputLabel: 'عدد الاستغفار اليومي',
    yearsInputLabel: 'السنوات',
    daysInputLabel: 'الأيام',
    estimatedDurationResult: 'المدة التي تستغرقها رحلة المليون استغفار:',
    requiredDailyResult: 'عدد الاستغفار اليومي اللازم:',
    yearsUnit: 'سنة',
    daysUnit: 'يوم',
    perDayUnit: 'استغفار يومياً',
    saveAndBegin: 'حفظ والبدء في المسبحة',
    tasbihHeading: 'مسبحة مليون استغفار',
    tasbihSubheading: 'عدّاد مدمج هادئ يعينك على المداومة وبلوغ المليون استغفار بخطوات يومية ثابتة.',
    pronunciationLabel: 'طريقة النطق',
    tapToCount: 'أستغفر الله',
    roundLabel: 'الدورة',
    roundTargetLabel: 'العدد لكل دورة',
    roundTargetHint: 'عدد الاستغفارات في الدورة الواحدة قبل تنبيه الاهتزاز الصامت عند انتهائها.',
    soundToggle: 'صوت المسبحة',
    hapticToggle: 'اهتزاز لطيف',
    millionProgress: 'التقدم نحو المليون',
    remainingToMillion: 'المتبقي للمليون',
    todayGoalTitle: 'هدف اليوم',
    editGoal: 'تعديل من الإعدادات',
    save: 'حفظ',
    cancel: 'إلغاء',
    goalMetMessage: 'تقبل الله! أتممت هدفك اليومي بنجاح.',
    keepGoingMessage: 'واصل بخطوات هادئة، قليل دائم خير من كثير منقطع.',
    streakDays: 'سلسلة الالتزام',
    bestStreak: 'أطول سلسلة',
    totalRecorded: 'إجمالي الاستغفار',
    analyticsTitle: 'لوحة الإحصائيات والنمو',
    analyticsSubtitle: 'تتبع أداءك اليومي والشهري، متوسطك اليومي، وموعد بلوغ المليون استغفار.',
    range7Days: 'آخر ٧ أيام',
    range30Days: 'آخر ٣٠ يوماً',
    range12Months: 'النمو الشهري (١٢ شهراً)',
    dailyAverage: 'المتوسط اليومي',
    projectedFinish: 'المدة المقدرة للمليون',
    daysWord: 'يوم',
    completedWord: 'تم بلوغ المليون!',
    recentLogsTitle: 'سجل الأيام المسجلة',
    dateCol: 'التاريخ',
    countCol: 'العدد',
    goalCol: 'الهدف',
    statusCol: 'الحالة',
    metLabel: 'مكتمل',
    inProgressLabel: 'قيد التقدم',
    noLogsYet: 'لم تسجل أي استغفارات بعد — ابدأ الآن من المسبحة.',
    logFirstEntry: 'الانتقال للمسبحة',
    rewardsTitle: 'المكافآت والأوسمة التشجيعية',
    rewardsSubtitle: 'كل مرحلة تقربك من المليون تمنحك وساماً تحفيزياً لتستمر في الالتزام اليومي.',
    unlockedLabel: 'مكتمل',
    lockedLabel: 'قيد السعي',
    shareSectionTitle: 'شارك إنجازك لنشر الخير',
    shareSectionSubtitle: 'شجّع أهلك وأصدقاءك على الاستغفار بمشاركة تقدمك عبر المنصات أو تنزيل بطاقة إنجاز.',
    shareNative: 'مشاركة مباشرة',
    shareWhatsApp: 'واتساب',
    shareX: 'منصة X',
    shareTelegram: 'تيليجرام',
    copyMessage: 'نسخ النص',
    copiedConfirm: 'تم النسخ',
    downloadCard: 'تنزيل بطاقة الإنجاز',
    remindersTitle: 'التنبيهات المخصصة للذكر',
    remindersSubtitle: 'اضبط أوقاتاً يومية تذكّرك بالاستغفار في الصباح والمساء أو أوقاتك المفضلة.',
    enableNotifications: 'تفعيل إشعارات المتصفح',
    notificationsEnabled: 'الإشعارات مفعّلة',
    testChime: 'تجربة التنبيه',
    addReminder: 'إضافة تنبيه',
    reminderLabelPlaceholder: 'مثال: استغفار ما بعد الفجر',
    reminderTimeLabel: 'الوقت',
    repeatDaily: 'يومياً',
    repeatMorning: 'صباحاً',
    repeatEvening: 'مساءً',
    repeatCustom: 'مخصص',
    deleteLabel: 'حذف',
    settingsTitle: 'إعدادات البرنامج',
    settingsSubtitle: 'خصّص هدفك اليومي، احسب مدة الرحلة بالسنوات والأيام، واختر اللغة والمظهر والحفظ التلقائي.',
    languageLabel: 'اللغة',
    appearanceLabel: 'المظهر',
    feedbackSectionTitle: 'تفاعل المسبحة',
    autoSaveSectionTitle: 'الحفظ التلقائي عبر الأجهزة',
    autoSaveDescription: 'اربط حساب Google لتفعيل الحفظ التلقائي لتقدمك ومزامنته عبر جميع أجهزتك.',
    replayWelcomeBtn: 'عرض شاشة الترحيب والحديث',
    savedNotice: 'تم الحفظ',
    reminderToastTitle: 'حان وقت الاستغفار',
    dismiss: 'حسناً',
    errorTitle: 'حدث خطأ غير متوقع',
    retry: 'إعادة المحاولة',
    orchardTitle: 'بستان المليون استغفار',
    orchardSubtitle: 'تصفح للأعلى لترى النهر يمتد من النبع ويسقي أشجار الاستغفار واحدة تلو الأخرى حتى المليون.',
    orchardWateredCount: 'الأشجار المزهرة',
    orchardNextTree: 'الشجرة القادمة',
    orchardRemainingToWater: 'للسقيا',
    orchardJumpToRiver: 'رأس النهر',
    orchardJumpToStart: 'النبع (٠)',
    orchardJumpToMillion: 'القمة (مليون)',
    orchardWateredStatus: 'مرويّة · مزهرة',
    orchardDryStatus: 'يابسة · متساقطة الأوراق',
    orchardSpringLabel: 'نبع البداية المبارك',
    orchardSpringSub: 'مع كل استغفار يرتفع ماء النهر إلى الأعلى ليُحيي شجرة جديدة',
    orchardCrownLabel: 'قمة بستان المليون استغفار',
    orchardTreePrefix: 'شجرة',
    orchardIstighfarUnit: 'استغفار',
    orchardScrollUpHint: 'اسحب للأعلى لاستكشاف الأشجار',
    orchardAllWatered: 'أزهرت جميع أشجار البستان حتى المليون!',
    privacyPolicy: 'سياسة الخصوصية',
  },
  en: EN_BASE,
  fr: {
    ...EN_BASE,
    brandTitle: 'Million Istighfar',
    navTasbih: 'Tasbih',
    navOrchard: 'Verger',
    navAnalytics: 'Statistiques',
    navRewards: 'Récompenses & Alertes',
    navSettings: 'Paramètres',
    autoSaveBtn: 'Sauvegarde auto',
    autoSaveActive: 'Sauvegarde auto active',
    syncSignOut: 'Déconnexion',
    themeDark: 'Mode Sombre',
    themeLight: 'Mode Clair',
    installApp: 'Installer',
    hadithPrefix: 'Le Messager d’Allah (paix et salut sur lui) a dit :',
    hadithText: 'Quiconque s’attache à demander pardon, Allah lui accordera une issue à toute détresse, un soulagement à toute angoisse, et lui attribuera sa subsistance d’où il ne s’y attend pas.',
    bismillahPrompt: 'Dites Bismillah et commencez le voyage du Million d’Istighfar',
    nextStep: 'Continuer',
    startJourney: 'Commencer',
    goalSetupTitle: 'Définissez votre objectif quotidien',
    calcModeByCount: 'Par nombre quotidien',
    calcModeByDuration: 'Par années & jours',
    dailyCountInputLabel: 'Nombre quotidien',
    yearsInputLabel: 'Années',
    daysInputLabel: 'Jours',
    estimatedDurationResult: 'Durée estimée pour 1 000 000 :',
    requiredDailyResult: 'Istighfar quotidien requis :',
    yearsUnit: 'ans',
    daysUnit: 'jours',
    perDayUnit: 'par jour',
    saveAndBegin: 'Enregistrer et commencer',
    pronunciationLabel: 'Prononciation',
    tapToCount: 'Toucher pour compter',
    settingsTitle: 'Paramètres',
    languageLabel: 'Langue',
    appearanceLabel: 'Apparence',
    save: 'Enregistrer',
  },
  ur: {
    ...EN_BASE,
    brandTitle: 'ملین استغفار',
    navTasbih: 'تسبیح',
    navOrchard: 'باغ',
    navAnalytics: 'شماریات',
    navRewards: 'انعامات و یاددہانی',
    navSettings: 'ترتیبات',
    autoSaveBtn: 'آٹو سیو',
    autoSaveActive: 'آٹو سیو فعال',
    syncSignOut: 'سائن آؤٹ',
    themeDark: 'نائٹ موڈ',
    themeLight: 'ڈے موڈ',
    installApp: 'انسٹال کریں',
    hadithPrefix: 'رسول اللہ ﷺ نے فرمایا:',
    hadithText: 'جو شخص استغفار کو لازم پکڑ لے، اللہ تعالیٰ اس کے لیے ہر تنگی سے نکلنے کا راستہ، ہر غم سے کشادگی پیدا فرما دیتا ہے، اور اسے ایسی جگہ سے رزق دیتا ہے جہاں سے اس کا گمان بھی نہیں ہوتا۔',
    bismillahPrompt: 'بسم اللہ کہیں اور ملین استغفار کا سفر شروع کریں',
    nextStep: 'آگے بڑھیں',
    startJourney: 'سفر شروع کریں',
    goalSetupTitle: 'اپنا روزانہ کا ہدف مقرر کریں',
    calcModeByCount: 'روزانہ تعداد کے مطابق',
    calcModeByDuration: 'سال اور دن کے مطابق',
    dailyCountInputLabel: 'روزانہ استغفار کی تعداد',
    yearsInputLabel: 'سال',
    daysInputLabel: 'دن',
    estimatedDurationResult: 'ایک ملین کے سفر کا اندازاً وقت:',
    requiredDailyResult: 'روزانہ مطلوبہ استغفار:',
    yearsUnit: 'سال',
    daysUnit: 'دن',
    perDayUnit: 'روزانہ',
    saveAndBegin: 'محفوظ کریں اور شروع کریں',
    pronunciationLabel: 'تلفظ',
    tapToCount: 'استغفار کے لیے دبائیں',
    settingsTitle: 'ایپ کی ترتیبات',
    languageLabel: 'زبان',
    appearanceLabel: 'ظاہری شکل',
    save: 'محفوظ کریں',
  },
  tr: {
    ...EN_BASE,
    brandTitle: 'Bir Milyon İstiğfar',
    navTasbih: 'Tesbih',
    navOrchard: 'Bahçe',
    navAnalytics: 'İstatistik',
    navRewards: 'Ödüller & Hatırlatıcı',
    navSettings: 'Ayarlar',
    autoSaveBtn: 'Otomatik Kayıt',
    autoSaveActive: 'Otomatik Kayıt Açık',
    syncSignOut: 'Çıkış',
    themeDark: 'Gece Modu',
    themeLight: 'Gündüz Modu',
    installApp: 'Uygulamayı Yükle',
    hadithPrefix: 'Resûlullah (s.a.v.) şöyle buyurdu:',
    hadithText: 'Kim istiğfara devam ederse, Allah ona her darlıktan bir çıkış, her üzüntüden bir ferahlık verir ve onu ummadığı yerden rızıklandırır.',
    bismillahPrompt: 'Bismillah deyin ve Bir Milyon İstiğfar yolculuğuna başlayın',
    nextStep: 'Devam Et',
    startJourney: 'Yolculuğa Başla',
    goalSetupTitle: 'Günlük İstiğfar Hedefinizi Belirleyin',
    calcModeByCount: 'Günlük Sayıya Göre',
    calcModeByDuration: 'Yıl ve Güne Göre',
    dailyCountInputLabel: 'Günlük İstiğfar Sayısı',
    yearsInputLabel: 'Yıl',
    daysInputLabel: 'Gün',
    estimatedDurationResult: '1.000.000 için tahmini süre:',
    requiredDailyResult: 'Gerekli günlük istiğfar:',
    yearsUnit: 'yıl',
    daysUnit: 'gün',
    perDayUnit: 'günlük',
    saveAndBegin: 'Kaydet ve Başla',
    pronunciationLabel: 'Okunuş',
    tapToCount: 'İstiğfar İçin Dokun',
    settingsTitle: 'Uygulama Ayarları',
    languageLabel: 'Dil',
    appearanceLabel: 'Görünüm',
    save: 'Kaydet',
  },
  id: {
    ...EN_BASE,
    brandTitle: 'Sejuta Istighfar',
    navTasbih: 'Tasbih',
    navOrchard: 'Kebun',
    navAnalytics: 'Statistik',
    navRewards: 'Hadiah & Pengingat',
    navSettings: 'Pengaturan',
    autoSaveBtn: 'Simpan Otomatis',
    autoSaveActive: 'Simpan Otomatis Aktif',
    themeDark: 'Mode Gelap',
    themeLight: 'Mode Terang',
    hadithPrefix: 'Rasulullah ﷺ bersabda:',
    hadithText: 'Barangsiapa senantiasa beristighfar, niscaya Allah menjadikan baginya jalan keluar dari setiap kesempitan, kelapangan dari setiap kegundahan, dan memberinya rezeki dari arah yang tiada disangka-sangka.',
    bismillahPrompt: 'Ucapkan Bismillah dan mulailah perjalanan Sejuta Istighfar',
    nextStep: 'Lanjutkan',
    startJourney: 'Mulai Perjalanan',
    goalSetupTitle: 'Tetapkan Target Istighfar Harian Anda',
    calcModeByCount: 'Berdasarkan Jumlah Harian',
    calcModeByDuration: 'Berdasarkan Tahun & Hari',
    yearsUnit: 'tahun',
    daysUnit: 'hari',
    perDayUnit: 'per hari',
    saveAndBegin: 'Simpan & Mulai',
    pronunciationLabel: 'Pelafalan',
    tapToCount: 'Ketuk untuk Berdzikir',
    settingsTitle: 'Pengaturan Aplikasi',
    languageLabel: 'Bahasa',
    save: 'Simpan',
  },
  ms: {
    ...EN_BASE,
    brandTitle: 'Sejuta Istighfar',
    navTasbih: 'Tasbih',
    navOrchard: 'Taman',
    navAnalytics: 'Statistik',
    navRewards: 'Ganjaran & Peringatan',
    navSettings: 'Tetapan',
    autoSaveBtn: 'Simpan Automatik',
    autoSaveActive: 'Simpan Automatik Aktif',
    bismillahPrompt: 'Ucapkan Bismillah dan mulakan perjalanan Sejuta Istighfar',
    pronunciationLabel: 'Sebutan',
    settingsTitle: 'Tetapan Aplikasi',
    languageLabel: 'Bahasa',
    save: 'Simpan',
  },
  bn: {
    ...EN_BASE,
    brandTitle: 'মিলিয়ন ইস্তিগফার',
    navTasbih: 'তাসবিহ',
    navOrchard: 'বাগান',
    navAnalytics: 'পরিসংখ্যান',
    navRewards: 'পুরস্কার ও রিমাইন্ডার',
    navSettings: 'সেটিংস',
    autoSaveBtn: 'অটো-সেভ',
    autoSaveActive: 'অটো-সেভ চালু',
    bismillahPrompt: 'বিসমিল্লাহ বলে মিলিয়ন ইস্তিগফারের যাত্রা শুরু করুন',
    pronunciationLabel: 'উচ্চারণ',
    tapToCount: 'গুনতে ট্যাপ করুন',
    settingsTitle: 'অ্যাপ সেটিংস',
    languageLabel: 'ভাষা',
    save: 'সংরক্ষণ করুন',
  },
  fa: {
    ...EN_BASE,
    brandTitle: 'میلیون استغفار',
    navTasbih: 'تسبیح',
    navOrchard: 'باغستان',
    navAnalytics: 'آمار',
    navRewards: 'جوایز و یادآور',
    navSettings: 'تنظیمات',
    autoSaveBtn: 'ذخیره خودکار',
    autoSaveActive: 'ذخیره خودکار فعال',
    themeDark: 'حالت شب',
    themeLight: 'حالت روز',
    hadithPrefix: 'پیامبر اکرم ﷺ فرمودند:',
    hadithText: 'هر کس بر استغفار مداومت ورزد، خداوند برای او از هر اندوهی گشایش و از هر تنگنایی راه نجاتی قرار می‌دهد و از جایی که گمان نمی‌برد به او روزی می‌رساند.',
    bismillahPrompt: 'بسم‌الله بگویید و سفر یک میلیون استغفار را آغاز کنید',
    nextStep: 'ادامه',
    startJourney: 'شروع سفر',
    goalSetupTitle: 'هدف روزانه استغفار را تعیین کنید',
    calcModeByCount: 'بر اساس تعداد روزانه',
    calcModeByDuration: 'بر اساس سال و روز',
    yearsUnit: 'سال',
    daysUnit: 'روز',
    perDayUnit: 'در روز',
    saveAndBegin: 'ذخیره و شروع',
    pronunciationLabel: 'تلفظ',
    tapToCount: 'برای شمارش ضربه بزنید',
    settingsTitle: 'تنظیمات برنامه',
    languageLabel: 'زبان',
    save: 'ذخیره',
  },
  es: {
    ...EN_BASE,
    brandTitle: 'Millón de Istighfar',
    navTasbih: 'Tasbih',
    navOrchard: 'Huerto',
    navAnalytics: 'Estadísticas',
    navRewards: 'Logros y Alertas',
    navSettings: 'Ajustes',
    autoSaveBtn: 'Autoguardado',
    autoSaveActive: 'Autoguardado activo',
    themeDark: 'Modo Oscuro',
    themeLight: 'Modo Claro',
    bismillahPrompt: 'Di Bismillah y comienza el camino del Millón de Istighfar',
    nextStep: 'Continuar',
    startJourney: 'Comenzar',
    pronunciationLabel: 'Pronunciación',
    tapToCount: 'Toca para contar',
    settingsTitle: 'Ajustes',
    languageLabel: 'Idioma',
    save: 'Guardar',
  },
  de: {
    ...EN_BASE,
    brandTitle: 'Million Istighfar',
    navTasbih: 'Tasbih',
    navOrchard: 'Garten',
    navAnalytics: 'Statistik',
    navRewards: 'Meilensteine & Erinnerungen',
    navSettings: 'Einstellungen',
    autoSaveBtn: 'Auto-Speichern',
    autoSaveActive: 'Auto-Speichern aktiv',
    themeDark: 'Dunkelmodus',
    themeLight: 'Hellmodus',
    bismillahPrompt: 'Sag Bismillah und beginne die Reise zur Million Istighfar',
    nextStep: 'Weiter',
    startJourney: 'Reise starten',
    pronunciationLabel: 'Aussprache',
    tapToCount: 'Tippen zum Zählen',
    settingsTitle: 'Einstellungen',
    languageLabel: 'Sprache',
    save: 'Speichern',
  },
  ru: {
    ...EN_BASE,
    brandTitle: 'Миллион Истигфар',
    navTasbih: 'Тасбих',
    navOrchard: 'Сад',
    navAnalytics: 'Статистика',
    navRewards: 'Награды и Напоминания',
    navSettings: 'Настройки',
    autoSaveBtn: 'Автосохранение',
    autoSaveActive: 'Автосохранение вкл.',
    themeDark: 'Тёмная тема',
    themeLight: 'Светлая тема',
    bismillahPrompt: 'Скажите Бисмиллях и начните путь к миллиону Истигфар',
    nextStep: 'Далее',
    startJourney: 'Начать путь',
    pronunciationLabel: 'Произношение',
    tapToCount: 'Нажмите для счёта',
    settingsTitle: 'Настройки',
    languageLabel: 'Язык',
    save: 'Сохранить',
  },
  zh: {
    ...EN_BASE,
    brandTitle: '百万求恕饶',
    navTasbih: '赞珠',
    navOrchard: '果园',
    navAnalytics: '统计',
    navRewards: '奖励与提醒',
    navSettings: '设置',
    autoSaveBtn: '自动保存',
    autoSaveActive: '已开启自动保存',
    themeDark: '深色模式',
    themeLight: '浅色模式',
    bismillahPrompt: '念奉真主之名，开启百万求恕饶之旅',
    nextStep: '继续',
    startJourney: '开始旅程',
    pronunciationLabel: '发音指南',
    tapToCount: '点击计数',
    settingsTitle: '应用设置',
    languageLabel: '语言',
    save: '保存',
  },
  hi: {
    ...EN_BASE,
    brandTitle: 'मिलियन इस्तिग़फ़ार',
    navTasbih: 'तस्बीह',
    navOrchard: 'बाग़',
    navAnalytics: 'आँकड़े',
    navRewards: 'पुरस्कार व रिमाइंडर',
    navSettings: 'सेटिंग्स',
    autoSaveBtn: 'ऑटो-सेव',
    autoSaveActive: 'ऑटो-सेव चालू',
    bismillahPrompt: 'बिस्मिल्लाह कहें और मिलियन इस्तिग़फ़ार का सफ़र शुरू करें',
    pronunciationLabel: 'उच्चारण',
    tapToCount: 'गिनने के लिए टैप करें',
    settingsTitle: 'ऐप सेटिंग्स',
    languageLabel: 'भाषा',
    save: 'सहेजें',
  },
  sw: {
    ...EN_BASE,
    brandTitle: 'Milioni Istighfar',
    navTasbih: 'Tasbih',
    navOrchard: 'Bustani',
    navAnalytics: 'Takwimu',
    navRewards: 'Tuzo na Vikumbusho',
    navSettings: 'Mipangilio',
    autoSaveBtn: 'Hifadhi Kiotomatiki',
    autoSaveActive: 'Hifadhi Kiotomatiki Imewashwa',
    bismillahPrompt: 'Sema Bismillah na uanze safari ya Milioni Istighfar',
    pronunciationLabel: 'Matamshi',
    tapToCount: 'Gusa Kuhesabu',
    settingsTitle: 'Mipangilio',
    languageLabel: 'Lugha',
    save: 'Hifadhi',
  },
  bs: {
    ...EN_BASE,
    brandTitle: 'Milion Istigfar',
    navTasbih: 'Tesbih',
    navOrchard: 'Bašta',
    navAnalytics: 'Statistika',
    navRewards: 'Nagrade i Podsjetnici',
    navSettings: 'Postavke',
    autoSaveBtn: 'Automatsko čuvanje',
    autoSaveActive: 'Automatsko čuvanje uključeno',
    bismillahPrompt: 'Reci Bismillah i započni putovanje Milion Istigfara',
    pronunciationLabel: 'Izgovor',
    tapToCount: 'Dodirni za brojanje',
    settingsTitle: 'Postavke',
    languageLabel: 'Jezik',
    save: 'Sačuvaj',
  },
};
