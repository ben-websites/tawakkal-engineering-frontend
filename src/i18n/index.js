import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './en.json';
import ur from './ur.json';

const STORAGE_KEY = 'tawakkal_lang';

function getInitialLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'ur') return saved;
  } catch {
    // ignore storage errors
  }
  return 'en';
}

export function applyDocumentDirection(lang) {
  if (typeof document === 'undefined') return;
  const isRtl = lang === 'ur';
  document.documentElement.lang = isRtl ? 'ur' : 'en';
  document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
}

const initialLang = getInitialLanguage();
applyDocumentDirection(initialLang);

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ur: { translation: ur },
  },
  lng: initialLang,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

i18n.on('languageChanged', (lng) => {
  applyDocumentDirection(lng);
  try {
    localStorage.setItem(STORAGE_KEY, lng);
  } catch {
    // ignore
  }
});

export default i18n;
