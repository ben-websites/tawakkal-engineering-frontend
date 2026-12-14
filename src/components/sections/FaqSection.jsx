import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { SITE_FAQS } from '../../data/engineeringDetails';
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
