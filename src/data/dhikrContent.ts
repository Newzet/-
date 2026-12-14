import type { BadgeMilestone, LanguageCode } from '../types';

export const MILLION_TARGET = 1_000_000;

export const SINGLE_ISTIGHFAR = {
  id: 'astaghfirullah',
  arabic: 'أَسْتَغْفِرُ اللَّهَ',
  pronunciation: {
    ar: 'أَسْتَغْفِرُ اللَّهَ — (أَسْـتَغْـفِـرُ الله)',
    en: 'Astaghfirullah  (As-tagh-fi-rul-lah)',
    fr: 'Astaghfiroullah  (As-tagh-fi-roul-lah)',
    ur: 'اَسْتَغْفِرُ اللہ  (اس-تغ-فر-اللہ)',
    tr: 'Estağfirullah  (Es-tağ-fi-rul-lah)',
    id: 'Astaghfirullah  (As-tagh-fi-rul-lah)',
    ms: 'Astaghfirullah  (As-tagh-fi-rul-lah)',
    bn: 'আস্তাগফিরুল্লাহ  (আস-তাগ-ফি-রুল-লাহ)',
    fa: 'اَستَغفِرُاللّه  (اس-تغ-فِ-رُ-للاه)',
    es: 'Astagfiruláh  (As-tag-fi-ru-láh)',
    de: 'Astaghfirullah  (As-tagh-fi-rul-lah)',
    ru: 'Астагфируллах  (Ас-таг-фи-рул-лах)',
    zh: '阿斯台格菲鲁拉  (Ā-sī-tái-gé-fēi-lǔ-lā · Astaghfirullah)',
    hi: 'अस्तग़फ़िरुल्लाह  (अस-तग़-फ़ि-रुल-लाह)',
    sw: 'Astaghfirullah  (As-tagh-fi-rul-lah)',
    bs: 'Estagfirullah  (Es-tag-fi-rul-lah)',
  } as Record<LanguageCode, string>,
  meaning: {
    ar: 'أطلب المغفرة والستر من الله تعالى',
    en: 'I seek forgiveness from Allah',
    fr: 'Je demande pardon à Allah',
    ur: 'میں اللہ سے مغفرت طلب کرتا ہوں',
    tr: 'Allah’tan bağışlanma dilerim',
    id: 'Aku memohon ampunan kepada Allah',
    ms: 'Aku memohon keampunan kepada Allah',
    bn: 'আমি আল্লাহর কাছে ক্ষমা প্রার্থনা করছি',
    fa: 'از خداوند آمرزش می‌طلبم',
    es: 'Pido perdón a Allah',
    de: 'Ich bitte Allah um Vergebung',
    ru: 'Прошу прощения у Аллаха',
    zh: '我向真主祈求宽恕',
    hi: 'मैं अल्लाह से क्षमा माँगता हूँ',
    sw: 'Ninaomba msamaha kwa Mwenyezi Mungu',
    bs: 'Molim Allaha za oprost',
  } as Record<LanguageCode, string>,
};

function makeLocalizedMilestoneText(
  ar: string,
  en: string,
  fr: string,
  ur: string,
  tr: string,
  id: string,
  es: string
): Record<LanguageCode, string> {
  return {
    ar,
    en,
    fr,
    ur,
    tr,
    id,
    ms: id,
    bn: en,
    fa: ur,
    es,
    de: en,
    ru: en,
    zh: en,
    hi: en,
    sw: en,
    bs: tr,
  };
}

export const REWARD_MILESTONES: BadgeMilestone[] = [
  {
    id: 'first_1k',
    target: 1_000,
    type: 'total',
    title: makeLocalizedMilestoneText('بذرة الذكر', 'Seed of Remembrance', 'Graine du Dhikr', 'ذکر کا پہلا قدم', 'Zikrin İlk Tohumu', 'Benih Zikir', 'Semilla del Recuerdo'),
    description: makeLocalizedMilestoneText('إتمام أول ١,٠٠٠ استغفار', 'Complete your first 1,000 Istighfar', 'Atteindre 1 000 Istighfar', 'پہلے 1,000 استغفار مکمل کریں', 'İlk 1.000 istiğfarı tamamlayın', 'Selesaikan 1.000 Istighfar pertama', 'Completa tus primeros 1.000 Istighfar'),
  },
  {
    id: 'streak_3',
    target: 3,
    type: 'streak',
    title: makeLocalizedMilestoneText('مداومة ٣ أيام', '3-Day Steadfastness', 'Constance de 3 Jours', '3 دن کی پابندی', '3 Günlük İstikrar', 'Istiqamah 3 Hari', 'Constancia de 3 Días'),
    description: makeLocalizedMilestoneText('تحقيق الهدف اليومي ٣ أيام متتالية', 'Meet daily goal 3 days in a row', 'Objectif quotidien 3 jours de suite', 'مسلسل 3 دن ہدف پورا کریں', '3 gün üst üste hedefe ulaşın', 'Capai target harian 3 hari berturut', 'Cumple tu meta 3 días seguidos'),
  },
  {
    id: 'milestone_10k',
    target: 10_000,
    type: 'total',
    title: makeLocalizedMilestoneText('القلب المطمئن', 'Tranquil Heart', 'Cœur Apaisé', 'قلبِ مطمئن', 'Huzurlu Kalp', 'Hati yang Tenang', 'Corazón Sereno'),
    description: makeLocalizedMilestoneText('بلوغ ١٠,٠٠٠ استغفار', 'Reach 10,000 Istighfar', 'Atteindre 10 000 Istighfar', '10,000 استغفار مکمل کریں', '10.000 istiğfara ulaşın', 'Capai 10.000 Istighfar', 'Alcanza 10.000 Istighfar'),
  },
  {
    id: 'streak_7',
    target: 7,
    type: 'streak',
    title: makeLocalizedMilestoneText('أسبوع النور', 'Week of Light', 'Semaine de Lumière', 'ہفتۂ نور', 'Nur Haftası', 'Pekan Cahaya', 'Semana de Luz'),
    description: makeLocalizedMilestoneText('الالتزام ٧ أيام متتالية', '7 consecutive days of Dhikr', '7 jours consécutifs', 'مسلسل 7 دن ذکر کی پابندی', '7 gün kesintisiz zikir', '7 hari berturut-turut', '7 días consecutivos'),
  },
  {
    id: 'milestone_50k',
    target: 50_000,
    type: 'total',
    title: makeLocalizedMilestoneText('روضة التائبين', 'Garden of Repentance', 'Jardin du Repentir', 'روضۂ تائبین', 'Tövbe Bahçesi', 'Taman Taubat', 'Jardín del Arrepentimiento'),
    description: makeLocalizedMilestoneText('بلوغ ٥٠,٠٠٠ استغفار', 'Reach 50,000 Istighfar', 'Atteindre 50 000 Istighfar', '50,000 استغفار مکمل کریں', '50.000 istiğfara ulaşın', 'Capai 50.000 Istighfar', 'Alcanza 50.000 Istighfar'),
  },
  {
    id: 'milestone_100k',
    target: 100_000,
    type: 'total',
    title: makeLocalizedMilestoneText('عُشر المليون', 'One-Tenth Milestone', 'Dixième du Million', 'عشرِ ملین', 'Yüz Bin Durağı', 'Sepersepuluh Juta', 'Décima Parte'),
    description: makeLocalizedMilestoneText('إنجاز ١٠٠,٠٠٠ استغفار (١٠٪)', 'Complete 100,000 Istighfar (10%)', 'Accomplir 100 000 Istighfar (10 %)', '100,000 استغفار مکمل کریں', '100.000 istiğfar tamamlandı', 'Capai 100.000 Istighfar (10%)', 'Completa 100.000 Istighfar (10%)'),
  },
  {
    id: 'streak_30',
    target: 30,
    type: 'streak',
    title: makeLocalizedMilestoneText('شهر الثبات', 'Month of Devotion', 'Mois de Dévotion', 'ماہِ استقامت', 'Sebat Ayı', 'Bulan Istiqamah', 'Mes de Constancia'),
    description: makeLocalizedMilestoneText('المداومة ٣٠ يوماً متصلة', '30 consecutive days of daily goal', '30 jours consécutifs', 'مسلسل 30 دن ہدف پورا کریں', '30 gün kesintisiz hedef', '30 hari berturut-turut', '30 días consecutivos'),
  },
  {
    id: 'milestone_500k',
    target: 500_000,
    type: 'total',
    title: makeLocalizedMilestoneText('نصف المليون', 'Halfway Sanctuary', 'Mi-Chemin du Million', 'نصف ملین', 'Yarım Milyon', 'Setengah Juta', 'Medio Millón'),
    description: makeLocalizedMilestoneText('تجاوز ٥٠٠,٠٠٠ استغفار', 'Surpass 500,000 Istighfar', 'Dépasser 500 000 Istighfar', '500,000 استغفار مکمل کریں', '500.000 istiğfarı aşın', 'Lampaui 500.000 Istighfar', 'Supera 500.000 Istighfar'),
  },
  {
    id: 'milestone_1m',
    target: 1_000_000,
    type: 'total',
    title: makeLocalizedMilestoneText('تاج المليون استغفار', 'Crown of One Million', 'Couronne du Million', 'تاجِ ملین استغفار', 'Bir Milyon Tacı', 'Mahkota Satu Juta', 'Corona del Millón'),
    description: makeLocalizedMilestoneText('إتمام المليون استغفار كاملاً بإذن الله', 'Complete 1,000,000 Istighfar', 'Accomplir 1 000 000 Istighfar', 'ایک ملین استغفار مکمل کریں', '1.000.000 istiğfarı tamamlayın', 'Selesaikan 1.000.000 Istighfar', 'Completa 1.000.000 Istighfar'),
  },
];
