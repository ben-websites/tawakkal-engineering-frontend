import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight, Building2, CheckCircle2, Compass, MapPin, ShieldCheck, Sun, Wrench, Zap } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { PillButton } from '../../components/ui/PillButton';
import { PageHero, Reveal } from '../../components/ui/MotionPrimitives';
import { getLocalized, SERVICE_DIVISION_META } from '../../utils/localize';
import { cloudinarySitePhoto } from '../../services/cloudinaryService';
import { QUALITY_CHECKPOINTS } from '../../data/engineeringDetails';
import { usePageSeo } from '../../utils/seo';

const CORE_VALUES = [
  {
    icon: ShieldCheck,
    titleEn: 'Safety & Structural Integrity',
    titleUr: 'حفاظت اور مضبوط تعمیر',
    descEn: 'Every foundation, electrical busbar, dispenser bay, and solar mounting frame is built around practical safety standards.',
    descUr: 'ہر بنیاد، الیکٹریکل پینل، پیٹرول پمپ بے اور سولر فریم عملی حفاظتی معیار کے تحت تیار کیا جاتا ہے۔',
  },
  {
    icon: Compass,
    titleEn: 'Transparent Communication',
    titleUr: 'شفاف رابطہ اور منصوبہ بندی',
    descEn: 'Clear scope of work, documented progress milestones, and straightforward client reporting in English and Urdu.',
    descUr: 'کام کا واضح دائرہ کار، مرحلہ وار پیش رفت اور انگریزی و اردو میں شفاف کلائنٹ رپورٹنگ۔',
  },
  {
    icon: Building2,
    titleEn: 'Integrated Multi-Disciplinary Delivery',
    titleUr: 'مربوط ملٹی ڈسپلنری خدمات',
    descEn: 'Civil, technical calibration, electrical, and solar teams coordinate directly under one roof—reducing delays and friction.',
    descUr: 'سول، کیلیبریشن، الیکٹریکل اور سولر ٹیمیں ایک ہی انتظام کے تحت کام کرتی ہیں جس سے تاخیر کم ہوتی ہے۔',
  },
];

const DIVISION_ICONS = {
  'construction-civil': Building2,
  'technical-calibration': Wrench,
  'electrical-engineering': Zap,
  'solar-energy': Sun,
};

export function AboutPage() {
  const { t, i18n } = useTranslation();
  const { company } = useSite();
  const lang = i18n.language;

  usePageSeo({
    title: t('nav.about'),
    description: getLocalized(company?.aboutStatement, lang),
  });

  const divisions = Object.entries(SERVICE_DIVISION_META);
  const ownerName = getLocalized(company?.ownerName, lang, 'Shakir Nawaz');

  return (
    <div className="bg-[#F6F1EB]">
      {/* Interactive Architectural Page Hero */}
      <PageHero
        eyebrow={t('about.eyebrow')}
        titlePrimary={t('about.titlePrimary')}
        titleAccent={t('about.titleAccent')}
        subtitle={getLocalized(company?.aboutStatement, lang)}
        backgroundImage={cloudinarySitePhoto('petrol-taj-forecourt-day')}
        breadcrumbs={[
          { label: t('nav.home'), to: '/' },
          { label: t('nav.about') },
        ]}
        actions={
          <div className="flex flex-wrap gap-3">
            <PillButton to="/owner" variant="glass" size="sm">
              {lang === 'ur' ? `بانی: ${ownerName}` : `Meet Founder: ${ownerName}`}
            </PillButton>
            <PillButton to="/services" variant="primary" size="sm">
              {t('hero.explore')}
            </PillButton>
          </div>
        }
        metrics={[
          { value: 'BOQ', label: lang === 'ur' ? 'واضح تحریری معاہدے' : 'Written Itemized Pricing' },
          { value: 'Grade-60', label: lang === 'ur' ? 'مستند اسٹیل اور کنکریٹ' : 'Verified Structural Specs' },
          { value: '04', label: lang === 'ur' ? 'ان-ہاؤس انجینئرنگ شعبے' : 'In-House Divisions' },
          { value: 'Karachi', label: lang === 'ur' ? 'مفت سائٹ وزٹ' : 'Free On-Site Inspection' },
        ]}
      />

      {/* Company Background, Mission & Vision */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#6E4F37]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0167C1]" />
                {t('about.historyLabel')}
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#101E2B]">
                {lang === 'ur' ? 'ہماری پہچان اور مقاصد' : 'Who We Are & What We Build'}
              </h2>
              <p className="mt-4 text-xs leading-relaxed text-stone-600">
                {t('about.profileNote')}
              </p>
            </div>

            <div className="space-y-8 lg:col-span-8">
              <div className="space-y-4 text-base leading-relaxed text-stone-700 sm:text-lg">
                {getLocalized(company?.history, lang)
                  .split('\n\n')
                  .map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-3xl border border-[#DFD5C9] bg-[#FBF8F4] p-7">
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0167C1]">
                    {t('about.missionLabel')}
                  </span>
                  <p className="mt-3 text-sm leading-relaxed text-stone-700">
                    {getLocalized(company?.mission, lang)}
                  </p>
                </div>
                <div className="rounded-3xl border border-[#DFD5C9] bg-[#FBF8F4] p-7">
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#6E4F37]">
                    {t('about.visionLabel')}
                  </span>
                  <p className="mt-3 text-sm leading-relaxed text-stone-700">
                    {getLocalized(company?.vision, lang)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Founder & Owner Spotlight — SHAKIR NAWAZ */}
      <section className="relative overflow-hidden border-y border-[#DFD5C9] bg-[#EDE5DC] py-20">
        <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-70" />
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="grid items-center gap-12 rounded-3xl border border-[#DFD5C9] bg-[#FBF8F4] p-7 shadow-sm sm:p-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="relative aspect-[4/4.5] overflow-hidden rounded-3xl bg-[#141210] shadow-md">
                  {company?.ownerPhoto ? (
                    <img
                      src={company.ownerPhoto}
                      alt={ownerName}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="relative flex h-full w-full flex-col items-center justify-center p-8 text-center">
                      <img
                        src={cloudinarySitePhoto('petrol-taj-inauguration-plaque')}
                        alt=""
                        className="absolute inset-0 h-full w-full object-cover opacity-20"
                      />
                      <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#FBF8F4] p-3.5 shadow-xl">
                        <img
                          src="/tawakkal-engineering-icon.svg"
                          alt="Tawakkal Engineering"
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <h3 className="relative z-10 mt-5 text-2xl font-bold text-white">
                        {ownerName}
                      </h3>
                      <p className="relative z-10 mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-sky-300">
                        {lang === 'ur' ? 'بانی اور منیجنگ ڈائریکٹر' : 'Founder & Managing Director'}
                      </p>
                      <p className="relative z-10 mt-3 inline-flex items-center gap-1 text-[11px] text-stone-300">
                        <MapPin className="h-3.5 w-3.5 text-amber-300" />
                        Karachi, Pakistan
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="lg:col-span-8">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#0167C1]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#6E4F37]" />
                  {t('about.ownerLabel')}
                </span>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#101E2B] sm:text-4xl">
                  {ownerName}
                </h2>
                <p className="mt-1 text-sm font-semibold text-[#6E4F37]">
                  {getLocalized(company?.ownerRole, lang)}
                </p>

                <blockquote className="mt-6 border-s-2 border-[#0167C1] ps-5 text-lg font-medium leading-relaxed text-[#101E2B] sm:text-xl">
                  “{getLocalized(company?.ownerMessage, lang)}”
                </blockquote>

                <p className="mt-5 text-sm leading-relaxed text-stone-600">
                  {getLocalized(
                    company?.ownerBio,
                    lang,
                    'Shakir Nawaz leads Tawakkal Engineering across Karachi, guiding civil construction, petrol pump development & calibration, electrical works, and solar energy operations with hands-on leadership.'
                  )}
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <PillButton to="/owner" variant="primary" size="sm">
                    {lang === 'ur' ? 'شاکر نواز کا مکمل پروفائل دیکھیں' : 'View Full Owner Profile'}
                  </PillButton>
                  <PillButton to="/contact" variant="outline" size="sm">
                    {t('nav.contactUs')}
                  </PillButton>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Core Engineering Principles (Background Image Band) */}
      <section className="relative overflow-hidden bg-[#141210] py-20 text-white">
        <img
          src={cloudinarySitePhoto('team-site-layout-supervision')}
          alt="Engineering Execution"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-18"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#091622]/90 via-[#191410]/85 to-[#091622]/95" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">
              {lang === 'ur' ? 'ہمارے بنیادی اصول' : 'How We Operate'}
            </span>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
              {lang === 'ur'
                ? 'معیار، شفافیت اور عملی انجینئرنگ'
                : 'Built on Engineering Discipline & Accountability'}
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {CORE_VALUES.map((val, idx) => {
              const Icon = val.icon;
              return (
                <Reveal key={idx} delay={idx * 0.1}>
                  <div className="h-full rounded-2xl border border-white/12 bg-white/7 p-7 backdrop-blur-md">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0167C1]/25 text-sky-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-white">
                      {lang === 'ur' ? val.titleUr : val.titleEn}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-stone-300">
                      {lang === 'ur' ? val.descUr : val.descEn}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5-Stage Quality & Material Inspection Checkpoints */}
      <section className="mx-auto max-w-7xl border-t border-[#DFD5C9] px-5 py-20 sm:px-8">
        <Reveal>
          <div className="mb-10 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#6E4F37]">
              {lang === 'ur' ? 'سائٹ کوالٹی کنٹرول' : '5-Stage On-Site Quality Verification'}
            </span>
            <h2 className="mt-2 text-3xl font-bold text-[#101E2B] sm:text-4xl">
              {lang === 'ur'
                ? 'ہر مرحلے پر انجینئرنگ معائنہ اور تصدیق'
                : 'Mandatory Technical Checkpoints Before Every Milestone'}
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {QUALITY_CHECKPOINTS.map((cp) => (
              <div
                key={cp.step}
                className="rounded-2xl border border-[#DFD5C9] bg-[#FBF8F4] p-5"
              >
                <span className="text-xs font-extrabold tracking-[0.2em] text-[#0167C1]">
                  {cp.step}
                </span>
                <h3 className="mt-2.5 text-sm font-bold text-[#101E2B]">
                  {getLocalized(cp.title, lang)}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-stone-600">
                  {getLocalized(cp.detail, lang)}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Four Main Divisions Detailed Grid */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <Reveal>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#6E4F37]">
                {t('services.eyebrow')}
              </span>
              <h2 className="mt-2 text-3xl font-bold text-[#101E2B] sm:text-4xl">
                {lang === 'ur' ? 'ہمارے چار بنیادی انجینئرنگ شعبے' : 'Four Specialized Operational Divisions'}
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#0167C1] hover:underline"
            >
              {t('home.viewAll')} <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {divisions.map(([key, meta], idx) => {
            const Icon = DIVISION_ICONS[key] || CheckCircle2;
            return (
              <Reveal key={key} delay={idx * 0.08}>
                <Link
                  to={`/services?division=${key}`}
                  className="group flex h-full flex-col justify-between rounded-3xl border border-[#DFD5C9] bg-[#FBF8F4] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#0167C1]/50 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold tracking-[0.18em] text-[#0167C1]">
                        {meta.number}
                      </span>
                      <Icon className="h-5 w-5 text-[#6E4F37] transition-colors group-hover:text-[#0167C1]" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-[#101E2B] group-hover:text-[#0167C1]">
                      {lang === 'ur' ? meta.ur : meta.en}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-stone-600">
                      {lang === 'ur' ? meta.descUr : meta.descEn}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1 text-xs font-bold text-[#6E4F37] group-hover:text-[#0167C1]">
                    {t('home.viewMore')} <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
