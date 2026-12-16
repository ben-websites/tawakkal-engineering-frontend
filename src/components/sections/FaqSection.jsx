import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronDown, HelpCircle, Phone } from 'lucide-react';
import { SITE_FAQS } from '../../data/engineeringDetails';
import { cloudinarySitePhoto } from '../../services/cloudinaryService';
import { getLocalized } from '../../utils/localize';
import { Reveal } from '../ui/MotionPrimitives';

export function FaqSection() {
  const { i18n } = useTranslation();
  const lang = i18n.language;
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="mx-auto max-w-7xl border-t border-[#DFD5C9] px-5 py-20 sm:px-8">
      <Reveal>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#6E4F37]">
              <HelpCircle className="h-3.5 w-3.5 text-[#0167C1]" />
              {lang === 'ur' ? 'عام سوالات' : 'Frequently Asked Questions'}
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#101E2B]">
              {lang === 'ur'
                ? 'کام شروع کرنے سے پہلے واضح جوابات'
                : 'Clear Answers Before You Commit'}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-600">
              {lang === 'ur'
                ? 'ہمارے تحریری BOQ، مرحلہ وار ادائیگی، پیٹرول پمپ کیلیبریشن اور سولر اقساط سے متعلق اہم سوالات۔'
                : 'Straightforward answers on written BOQ contracts, milestone payments, petrol pump civil & calibration works, and solar installments in Karachi.'}
            </p>

            <div className="mt-7 overflow-hidden rounded-2xl border border-[#DFD5C9] bg-[#FBF8F4] shadow-sm">
              <div className="relative aspect-[4/3.1] overflow-hidden bg-[#EDE5DC]">
                <img
                  src={cloudinarySitePhoto('team-auto-level-engineers')}
                  alt={lang === 'ur' ? 'سائٹ انجینئرز آٹو لیول سروے کرتے ہوئے' : 'Tawakkal Engineering site survey team'}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#091622]/70 via-transparent to-transparent" />
                <span className="absolute bottom-3 start-3 inline-flex items-center gap-1.5 rounded-full bg-[#091622]/75 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {lang === 'ur' ? 'مفت سائٹ معائنہ — کراچی و سندھ' : 'Free Site Inspection · Karachi & Sindh'}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 px-4 py-3.5">
                <div className="text-xs">
                  <p className="font-bold text-[#101E2B]">
                    {lang === 'ur' ? 'براہِ راست انجینئر سے بات کریں' : 'Speak Directly With Our Team'}
                  </p>
                  <p className="text-[11px] text-stone-500">0336-2443915 · 0300-0591813</p>
                </div>
                <a
                  href="tel:+923362443915"
                  aria-label="Call Tawakkal Engineering"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0167C1] text-white transition hover:bg-[#091622]"
                >
                  <Phone className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-8">
            {SITE_FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={idx}
                  className="overflow-hidden rounded-2xl border border-[#DFD5C9] bg-[#FBF8F4] transition"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4.5 text-start"
                  >
                    <span className="text-sm font-bold text-[#101E2B] sm:text-base">
                      {getLocalized(item.q, lang)}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#0167C1] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#E7DED3] px-6 pb-5 pt-4 text-sm leading-relaxed text-stone-600">
                      {getLocalized(item.a, lang)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
