import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { useSite } from '../../context/SiteContext';

export function FloatingActions() {
  const { i18n } = useTranslation();
  const { settings } = useSite();
  const isUrdu = i18n.language === 'ur';

  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 320);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    if (window.__tawakkalLenis) {
      window.__tawakkalLenis.scrollTo(0, { duration: 1.15 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const whatsappDigits = (settings?.whatsapp || settings?.phone || '+923000000000').replace(
    /[^0-9]/g,
    ''
  );
  const prefillText = isUrdu
    ? 'السلام علیکم توکل انجینئرنگ، مجھے آپ کی خدمات کے بارے میں معلومات درکار ہیں۔'
    : 'Assalam-o-Alaikum Tawakkal Engineering, I would like to inquire about your services.';
  const whatsappUrl = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(prefillText)}`;

  return (
    <div
      aria-label="Quick side actions"
      className="fixed bottom-5 end-5 z-40 flex flex-col items-end gap-3 sm:bottom-7 sm:end-7"
    >
      {/* Scroll to Top Button (appears smoothly after scrolling down) */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            initial={{ opacity: 0, y: 14, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.85 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            aria-label={isUrdu ? 'اوپر جائیں' : 'Scroll to top'}
            title={isUrdu ? 'اوپر جائیں' : 'Back to top'}
            className="group flex h-11 w-11 items-center justify-center rounded-full border border-[#DFD5C9] bg-[#FBF8F4]/95 text-[#101E2B] shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0167C1] hover:bg-[#0167C1] hover:text-white"
          >
            <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp Button with sleek hover label */}
      {whatsappDigits && (
        <motion.a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, delay: 0.15 }}
          aria-label={isUrdu ? 'واٹس ایپ پر رابطہ کریں' : 'Chat on WhatsApp'}
          className="group relative flex items-center"
        >
          {/* Hover tooltip pill */}
          <span className="pointer-events-none me-2.5 hidden translate-x-2 whitespace-nowrap rounded-full border border-[#DFD5C9] bg-[#FBF8F4]/95 px-3.5 py-1.5 text-xs font-semibold text-[#101E2B] opacity-0 shadow-md backdrop-blur-md transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 rtl:-translate-x-2 sm:inline-block">
            {isUrdu ? 'واٹس ایپ پر رابطہ کریں' : 'Chat on WhatsApp'}
          </span>

          {/* Pulsing WhatsApp Icon Button */}
          <span className="relative flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 transition-all duration-300 group-hover:scale-105 group-hover:bg-[#1EBE5D]">
            <span className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping [animation-duration:2.6s]" />
            <svg
              viewBox="0 0 32 32"
              fill="currentColor"
              aria-hidden="true"
              className="relative z-10 h-6 w-6"
            >
              <path d="M16.003 3C8.832 3 3 8.832 3 16.002c0 2.294.6 4.534 1.74 6.506L3 29l6.678-1.71A12.94 12.94 0 0 0 16.003 29C23.173 29 29 23.173 29 16.002 29 8.832 23.173 3 16.003 3zm0 23.79a10.75 10.75 0 0 1-5.48-1.503l-.393-.234-3.963 1.015 1.057-3.864-.256-.408a10.745 10.745 0 0 1-1.653-5.794c0-5.948 4.84-10.787 10.788-10.787 5.949 0 10.788 4.839 10.788 10.787 0 5.948-4.839 10.788-10.788 10.788zm5.915-8.082c-.324-.162-1.918-.946-2.215-1.054-.297-.108-.513-.162-.73.162-.216.324-.837 1.054-1.026 1.27-.189.216-.378.243-.702.081-.324-.162-1.368-.504-2.605-1.608-.963-.859-1.613-1.92-1.802-2.244-.189-.324-.02-.499.142-.66.146-.145.324-.378.486-.567.162-.189.216-.324.324-.54.108-.216.054-.405-.027-.567-.081-.162-.73-1.756-1-2.404-.263-.632-.531-.546-.73-.556l-.621-.011c-.216 0-.567.081-.864.405-.297.324-1.134 1.108-1.134 2.702 0 1.594 1.161 3.135 1.323 3.351.162.216 2.285 3.488 5.535 4.892.773.334 1.377.533 1.847.682.776.247 1.482.212 2.041.128.622-.093 1.918-.784 2.188-1.541.27-.757.27-1.406.189-1.541-.081-.135-.297-.216-.621-.378z" />
            </svg>
          </span>
        </motion.a>
      )}
    </div>
  );
}
