import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';
import toast from 'react-hot-toast';

export function LanguageSwitcher({ theme = 'light', className = '' }) {
  const { i18n } = useTranslation();
  const isUrdu = i18n.language === 'ur';

  const toggleLanguage = () => {
    const next = isUrdu ? 'en' : 'ur';
    i18n.changeLanguage(next);
    toast.success(next === 'ur' ? 'زبان اردو میں تبدیل کر دی گئی ہے' : 'Switched language to English', {
      id: 'lang-toast',
      duration: 2000,
    });
  };

  const styles =
    theme === 'dark'
      ? 'border-white/35 bg-white/12 text-white hover:bg-white/22 backdrop-blur-md'
      : 'border-[#DFD5C9] bg-[#FBF8F4] text-[#101E2B] hover:border-[#0167C1] hover:text-[#0167C1]';

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label="Switch Website Language"
      className={`inline-flex h-10 items-center gap-2 rounded-full border px-3.5 text-xs font-semibold transition-all ${styles} ${className}`}
    >
      <Globe className="h-3.5 w-3.5" />
      <span>{isUrdu ? 'English' : 'اردو'}</span>
    </button>
  );
}
