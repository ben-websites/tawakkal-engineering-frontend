import { cloudinarySitePhoto } from '../services/cloudinaryService';

/**
 * Safely returns localized text for a bilingual Firestore field { en, ur }.
 * Falls back gracefully to English when Urdu is incomplete, never rendering empty sections.
 */
export function getLocalized(field, lang = 'en', fallback = '') {
  if (!field) return fallback;
  if (typeof field === 'string') return field;
  const primary = field[lang];
  if (typeof primary === 'string' && primary.trim().length > 0) {
    return primary;
  }
  const secondary = lang === 'ur' ? field.en : field.ur;
  if (typeof secondary === 'string' && secondary.trim().length > 0) {
    return secondary;
  }
  return fallback;
}

export const SERVICE_DIVISION_META = {
  'construction-civil': {
    number: '01',
    en: 'Construction & Civil Engineering',
    ur: 'تعمیرات اور سول انجینئرنگ',
    shortEn: 'Civil Construction',
    shortUr: 'سول تعمیرات',
    descEn: 'Turnkey OMC petrol pumps, modern Karachi residences, G+3 flats, housing society roads, RCC sewerage & boundary walls.',
    descUr: 'او ایم سی پیٹرول پمپس، کراچی کے جدید مکانات، G+3 فلیٹس، ہاؤسنگ سوسائٹی روڈز، آر سی سی سیوریج اور باؤنڈری والز۔',
    image: cloudinarySitePhoto('petrol-taj-arafat-night'),
  },
  'technical-calibration': {
    number: '02',
    en: 'Technical & Calibration Services',
    ur: 'ٹیکنیکل اور کیلیبریشن خدمات',
    shortEn: 'Technical & Calibration',
    shortUr: 'کیلیبریشن سروسز',
    descEn: 'Volumetric petrol pump calibration, highway OMC canopy maintenance, dispenser commissioning & tank verification.',
    descUr: 'پیٹرول پمپ ڈسپنسر کیلیبریشن، ہائی وے کینوپی مینٹیننس، کمیشننگ اور ٹینک پیمائش کی خدمات۔',
    image: cloudinarySitePhoto('petrol-carwash-dispenser'),
  },
  'electrical-engineering': {
    number: '03',
    en: 'Electrical Engineering',
    ur: 'الیکٹریکل انجینئرنگ',
    shortEn: 'Electrical Works',
    shortUr: 'الیکٹریکل ورکس',
    descEn: 'Engineered commercial power rooms, copper busbars, LED petrol canopies, mart AC fit-outs & dedicated earthing.',
    descUr: 'کمرشل پاور رومز، کاپر بس بارز، ایل ای ڈی کینوپی لائٹنگ، مارٹ اے سی فٹ آؤٹ اور کاپر ارتھنگ۔',
    image: cloudinarySitePhoto('petrol-canopy-lighting-test'),
  },
  'solar-energy': {
    number: '04',
    en: 'Solar Energy Solutions',
    ur: 'سولر انرجی سولیوشنز',
    shortEn: 'Solar Energy',
    shortUr: 'سولر انرجی',
    descEn: 'Elevated steel bifacial solar arrays, Inverex + Green Lithium LiFePO4 hybrid rooms & easy Karachi installments.',
    descUr: 'ایلیویٹڈ بائی فیشل سولر اسٹرکچرز، انوریکس و لیتھیم ہائبرڈ پاور رومز اور آسان اقساط کی سہولت۔',
    image: cloudinarySitePhoto('solar-elevated-array-wide'),
  },
};

export const PROJECT_CATEGORY_META = {
  all: { en: 'All Projects', ur: 'تمام منصوبے' },
  'petrol-pumps': { en: 'Petrol Pumps', ur: 'پیٹرول پمپس' },
  residential: { en: 'Residential', ur: 'رہائشی' },
  commercial: { en: 'Commercial', ur: 'کمرشل' },
  electrical: { en: 'Electrical', ur: 'الیکٹریکل' },
  solar: { en: 'Solar', ur: 'سولر' },
};

export const PROJECT_STATUS_META = {
  completed: { en: 'Completed', ur: 'مکمل شدہ', badge: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  ongoing: { en: 'Ongoing', ur: 'جاری', badge: 'bg-blue-50 text-[#0167C1] border-blue-200' },
  upcoming: { en: 'Upcoming', ur: 'آئندہ', badge: 'bg-amber-50 text-amber-800 border-amber-200' },
};

export const INQUIRY_STATUS_META = {
  new: { en: 'New', ur: 'نیا', badge: 'bg-blue-50 text-[#0167C1] border-blue-200' },
  in_progress: { en: 'In Progress', ur: 'زیرِ غور', badge: 'bg-amber-50 text-amber-800 border-amber-200' },
  resolved: { en: 'Resolved', ur: 'حل شدہ', badge: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
};
