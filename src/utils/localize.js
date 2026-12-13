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
    descEn: 'Petrol pump construction, residential buildings, flats, commercial buildings and general civil works.',
    descUr: 'پیٹرول پمپ کی تعمیر، رہائشی عمارتیں، فلیٹس، کمرشل بلڈنگز اور جنرل سول ورکس۔',
    image: 'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797188795/tawakkal-engineering/site/petrol-pump.jpg',
  },
  'technical-calibration': {
    number: '02',
    en: 'Technical & Calibration Services',
    ur: 'ٹیکنیکل اور کیلیبریشن خدمات',
    shortEn: 'Technical & Calibration',
    shortUr: 'کیلیبریشن سروسز',
    descEn: 'Petrol pump calibration, technical operations and specialized engineering services.',
    descUr: 'پیٹرول پمپ کیلیبریشن، تکنیکی آپریشنز اور خصوصی انجینئرنگ خدمات۔',
    image: 'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797188809/tawakkal-engineering/site/technical-calibration.jpg',
  },
  'electrical-engineering': {
    number: '03',
    en: 'Electrical Engineering',
    ur: 'الیکٹریکل انجینئرنگ',
    shortEn: 'Electrical Works',
    shortUr: 'الیکٹریکل ورکس',
    descEn: 'Electrical installations, commercial wiring, switchgear, earthing and maintenance works.',
    descUr: 'الیکٹریکل انسٹالیشن، کمرشل وائرنگ، سوئچ گیئر اور مینٹیننس کی خدمات۔',
    image: 'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797188736/tawakkal-engineering/site/electrical-engineering.jpg',
  },
  'solar-energy': {
    number: '04',
    en: 'Solar Energy Solutions',
    ur: 'سولر انرجی سولیوشنز',
    shortEn: 'Solar Energy',
    shortUr: 'سولر انرجی',
    descEn: 'Solar panel sales, installation, system solutions and installment-based purchasing.',
    descUr: 'سولر پینل فروخت، انسٹالیشن، مکمل سسٹمز اور آسان اقساط کی سہولت۔',
    image: 'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797188802/tawakkal-engineering/site/solar-energy.jpg',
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
