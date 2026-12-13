import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { ArrowUpRight, Compass, HardHat, ShieldCheck, Zap } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { PillButton } from '../../components/ui/PillButton';
import { Reveal } from '../../components/ui/MotionPrimitives';
import { ArchitecturalNotch } from '../../components/ui/ArchitecturalNotch';
import { getLocalized, SERVICE_DIVISION_META } from '../../utils/localize';
import { usePageSeo } from '../../utils/seo';

const HERO_SLIDES = [
  {
    image: 'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797188792/tawakkal-engineering/site/hero-architecture.jpg',
    labelEn: 'Civil & Commercial Construction',
    labelUr: 'سول اور کمرشل تعمیرات',
  },
  {
    image: 'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797188795/tawakkal-engineering/site/petrol-pump.jpg',
    labelEn: 'Petrol Pump Construction & Calibration',
    labelUr: 'پیٹرول پمپ کی تعمیر و کیلیبریشن',
  },
  {
    image: 'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797188736/tawakkal-engineering/site/electrical-engineering.jpg',
    labelEn: 'Electrical Engineering Systems',
    labelUr: 'الیکٹریکل انجینئرنگ سسٹمز',
  },
  {
    image: 'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797188802/tawakkal-engineering/site/solar-energy.jpg',
    labelEn: 'Solar Energy Solutions',
    labelUr: 'سولر انرجی سولیوشنز',
  },
];

const WORKFLOW_STEPS = [
  {
    num: '01',
    icon: Compass,
    titleEn: 'Site Survey & Technical Assessment',
    titleUr: 'سائٹ سروے اور تکنیکی جائزہ',
    descEn: 'On-site inspection across Karachi to evaluate structural, electrical, calibration, or rooftop solar requirements.',
    descUr: 'کراچی بھر میں سائٹ کا معائنہ تاکہ سول، الیکٹریکل، کیلیبریشن یا سولر ضروریات کا درست اندازہ لگایا جا سکے۔',
  },
  {
    num: '02',
    icon: HardHat,
    titleEn: 'Engineering Scope & Transparent Planning',
    titleUr: 'انجینئرنگ منصوبہ بندی اور شفاف تخمینہ',
    descEn: 'Structured bills of quantities, practical timelines, and clear material specifications before mobilization.',
    descUr: 'کام شروع کرنے سے پہلے واضح شیڈول، شفاف تخمینہ اور معیاری میٹیریل کی تفصیلات۔',
  },
  {
    num: '03',
    icon: Zap,
    titleEn: 'Disciplined Multi-Division Execution',
    titleUr: 'منظم اور معیاری عملدرآمد',
    descEn: 'Coordinated civil, technical calibration, electrical, and solar installation teams supervised by site engineers.',
    descUr: 'سائٹ انجینئرز کی نگرانی میں سول، کیلیبریشن، الیکٹریکل اور سولر ٹیموں کا مربوط کام۔',
  },
  {
    num: '04',
    icon: ShieldCheck,
    titleEn: 'Testing, Commissioning & Support',
    titleUr: 'ٹیسٹنگ، کمیشننگ اور مستقل معاونت',
    descEn: 'Thorough safety testing, accuracy verification, clean site handover, and dependable ongoing maintenance.',
    descUr: 'مکمل سیفٹی ٹیسٹنگ، درستگی کی تصدیق، صاف حوالگی اور بعد از تکمیل تکنیکی معاونت۔',
  },
];

export function HomePage() {
  const { t, i18n } = useTranslation();
  const { company, services, projects, team } = useSite();
  const lang = i18n.language;

  const [activeSlide, setActiveSlide] = useState(0);
  const [hoveredTeamIdx, setHoveredTeamIdx] = useState(0);
  const [activeDivision, setActiveDivision] = useState('construction-civil');

  usePageSeo({
    title:
      lang === 'ur'
        ? 'تعمیر و ترقی کے لیے قابلِ اعتماد انجینئرنگ'
        : 'Building Infrastructure. Powering Progress.',
    description: getLocalized(company?.heroSubtitle, lang),
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const featuredProjects =
    projects.filter((p) => p.featured).slice(0, 3).length > 0
      ? projects.filter((p) => p.featured).slice(0, 3)
      : projects.slice(0, 3);

  const featuredServices = services.slice(0, 4);
  const previewTeam = team.slice(0, 4);
  const divisionEntries = Object.entries(SERVICE_DIVISION_META);

  return (
    <div className="bg-[#F6F1EB]">
      {/* 1. ARCHITECTURAL HERO SECTION */}
      <section className="relative w-full overflow-hidden bg-[#141210]">
        <div className="relative h-[90vh] min-h-[620px] max-h-[840px] w-full">
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={slide.image}
              className={`absolute inset-0 transition-all duration-1000 ${
                idx === activeSlide ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
              }`}
            >
              <img
                src={slide.image}
                alt={lang === 'ur' ? slide.labelUr : slide.labelEn}
                className="h-full w-full object-cover object-center"
              />
            </div>
          ))}

          {/* Rich architectural warm espresso + navy gradient scrim */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#091622]/75 via-[#1C1612]/35 to-[#091622]/90" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#091622]/80 via-transparent to-[#2A1E15]/50 rtl:bg-gradient-to-l" />

          {/* Hero Foreground Content */}
          <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-between px-5 pb-20 pt-32 sm:px-8 sm:pt-36">
            {/* Upper-left clean borderless editorial caption */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-xs sm:max-w-sm"
            >
              <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-300">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                <span>{t('brand.location')}</span>
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-white/85">
                {t('hero.kicker')}
              </p>
            </motion.div>

            {/* Lower Split Row: Welcoming Display Headline + CTA on Left, Clean Editorial Copy on Right */}
            <div className="grid items-end gap-10 lg:grid-cols-12">
              <motion.div
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-7"
              >
                <p className="mb-2 inline-flex items-center gap-2.5 text-lg font-medium tracking-wide text-sky-200 sm:text-2xl">
                  <span className="h-[2px] w-7 bg-sky-400" />
                  <span>{t('hero.welcome')}</span>
                </p>
                <h1 className="text-5xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-6xl md:text-7xl">
                  <span className="block">
                    {lang === 'ur' ? 'توکل' : 'Tawakkal'}
                  </span>
                  <span className="mt-1 flex flex-wrap items-center gap-x-6 gap-y-4">
                    <span className="font-editorial-italic text-6xl font-normal text-sky-100 sm:text-7xl md:text-[84px]">
                      {lang === 'ur' ? 'انجینئرنگ۔' : 'Engineering.'}
                    </span>
                    <PillButton to="/contact" variant="glass" size="md">
                      {t('hero.cta')}
                    </PillButton>
                  </span>
                </h1>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-5 lg:pb-2 lg:text-end"
              >
                <div className="inline-block max-w-sm border-s-2 border-sky-400/75 ps-4 text-start">
                  <h2 className="text-lg font-semibold leading-snug text-white sm:text-xl">
                    {lang === 'ur'
                      ? HERO_SLIDES[activeSlide].labelUr
                      : HERO_SLIDES[activeSlide].labelEn}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/80 sm:text-sm">
                    {t('hero.rightDesc')}
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Signature Bottom-Center Warm Curved Cutout Notch (Smooth SVG fillets, zero spikes) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center">
            <ArchitecturalNotch
              position="bottom"
              fill="#F6F1EB"
              className="pointer-events-auto gap-2.5 px-9 pb-3 pt-3.5"
            >
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.image}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Slide ${idx + 1}: ${slide.labelEn}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === activeSlide
                      ? 'w-7 bg-[#0167C1]'
                      : 'w-2 bg-[#C8B9A8] hover:bg-[#8A684D]'
                  }`}
                />
              ))}
            </ArchitecturalNotch>
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL ABOUT STATEMENT SECTION */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#6E4F37]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0167C1]" />
                {t('home.aboutLabel')}
              </span>
              <p className="mt-4 max-w-xs text-xs leading-relaxed text-stone-600">
                {lang === 'ur'
                  ? 'کراچی، پاکستان میں تعمیرات، پیٹرول پمپ کیلیبریشن، الیکٹریکل اور سولر انرجی کی جامع خدمات۔'
                  : 'Unified civil construction, petrol station calibration, electrical installations, and solar power under accountable Karachi leadership.'}
              </p>
              <div className="mt-6">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0167C1] underline underline-offset-4 transition hover:text-[#6E4F37]"
                >
                  <span>{lang === 'ur' ? 'کمپنی کی تفصیل پڑھیں' : 'Read Full Company Profile'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8">
              <p className="text-2xl font-semibold leading-[1.42] tracking-tight text-[#101E2B] sm:text-3xl md:text-[34px]">
                {getLocalized(company?.aboutStatement, lang)}
              </p>

              {/* Honest Capability Pillars */}
              {Array.isArray(company?.highlights) && company.highlights.length > 0 && (
                <div className="mt-12 grid grid-cols-2 gap-6 border-t border-[#DFD5C9] pt-8 sm:grid-cols-4">
                  {company.highlights.map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-[#E5DCD1] bg-[#FBF8F4] p-4 transition-transform duration-300 hover:-translate-y-1"
                    >
                      <div className="text-2xl font-extrabold tracking-tight text-[#0167C1]">
                        {item.value}
                      </div>
                      <div className="mt-1 text-xs font-medium text-stone-600">
                        {getLocalized(item.label, lang)}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </section>

      {/* 3. RECENT PROJECTS — 3-COLUMN EDITORIAL SHOWCASE */}
      <section className="border-t border-[#DFD5C9] bg-[#EDE5DC]/55 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="grid items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 className="text-4xl font-bold leading-[1.06] tracking-tight text-[#101E2B] sm:text-5xl">
                  {t('home.recentPrimary')}{' '}
                  <span className="font-editorial-italic block text-5xl font-normal text-[#0167C1] sm:text-6xl">
                    {t('home.recentAccent')}
                  </span>
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="max-w-md text-sm leading-relaxed text-stone-600">
                  {t('home.recentIntro')}
                </p>
              </div>
              <div className="flex lg:col-span-3 lg:justify-end">
                <PillButton to="/projects" variant="outline">
                  {t('home.viewAll')}
                </PillButton>
              </div>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {featuredProjects.map((project, idx) => (
              <Reveal key={project.id || project.slug} delay={idx * 0.1}>
                <Link to={`/projects/${project.slug}`} className="group block">
                  <div className="relative aspect-[4/4.1] w-full overflow-hidden rounded-2xl bg-[#DFD5C9] shadow-sm">
                    <img
                      src={project.coverImage || 'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797188733/tawakkal-engineering/site/commercial-building.jpg'}
                      alt={getLocalized(project.title, lang)}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#091622]/45 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <span className="absolute bottom-4 end-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-[#FBF8F4] text-[#091622] opacity-0 shadow-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="mt-4">
                    <p className="inline-flex items-center gap-2 text-xs font-medium text-[#6E4F37]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#6E4F37]" />
                      <span>{getLocalized(project.location, lang, 'Karachi, Pakistan')}</span>
                    </p>
                    <h3 className="mt-1.5 text-lg font-bold text-[#101E2B] transition-colors group-hover:text-[#0167C1]">
                      {getLocalized(project.title, lang)}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-stone-600">
                      {getLocalized(project.shortDescription, lang)}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. LEADERSHIP & TEAM INTERACTIVE LIST (Spotlighting Founder Shakir Nawaz) */}
      {previewTeam.length > 0 && (
        <section className="mx-auto max-w-7xl border-t border-[#DFD5C9] px-5 py-20 sm:px-8 lg:py-24">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#6E4F37]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0167C1]" />
                  {t('home.ourTeam')}
                </span>
                <p className="mt-4 text-xs leading-relaxed text-stone-600">
                  {lang === 'ur'
                    ? 'شاکر نواز کی قیادت میں سول، کیلیبریشن، الیکٹریکل اور سولر انجینئرنگ کی ماہر ٹیم۔'
                    : 'Led by Founder Shakir Nawaz alongside dedicated civil, calibration, electrical, and solar specialists.'}
                </p>
                <div className="mt-5">
                  <Link
                    to="/owner"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD5C9] bg-[#FBF8F4] px-4 py-2 text-xs font-bold text-[#101E2B] transition hover:border-[#0167C1] hover:text-[#0167C1]"
                  >
                    <span>{lang === 'ur' ? 'شاکر نواز — بانی کا تعارف' : 'Founder Profile: Shakir Nawaz'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <div className="divide-y divide-[#DFD5C9] lg:col-span-9">
                {previewTeam.map((member, idx) => {
                  const active = hoveredTeamIdx === idx;
                  const isFounder =
                    member.order === 1 ||
                    (member.name?.en || '').toLowerCase().includes('shakir');
                  return (
                    <div
                      key={member.id || idx}
                      onMouseEnter={() => setHoveredTeamIdx(idx)}
                      className="group grid items-center gap-4 py-6 transition-colors sm:grid-cols-12"
                    >
                      <div className="hidden sm:col-span-2 sm:flex sm:items-center">
                        <div
                          className={`h-16 w-16 overflow-hidden rounded-2xl border border-[#DFD5C9] transition-all duration-300 ${
                            active
                              ? 'scale-100 opacity-100 shadow-md'
                              : 'scale-90 opacity-40 group-hover:opacity-100'
                          }`}
                        >
                          {member.photoUrl ? (
                            <img
                              src={member.photoUrl}
                              alt={getLocalized(member.name, lang)}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center bg-[#FBF8F4] p-3">
                              <img
                                src="/tawakkal-engineering-icon.svg"
                                alt=""
                                className="h-full w-full object-contain"
                              />
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="sm:col-span-4">
                        <h3
                          className={`text-lg font-bold transition-colors ${
                            active ? 'text-[#101E2B]' : 'text-stone-500 group-hover:text-[#101E2B]'
                          }`}
                        >
                          {getLocalized(member.name, lang)}
                        </h3>
                        {isFounder && (
                          <span className="mt-0.5 inline-block text-[10px] font-bold uppercase tracking-wider text-[#6E4F37]">
                            {lang === 'ur' ? 'بانی اور مالک' : 'Founder & Owner'}
                          </span>
                        )}
                      </div>

                      <div className="sm:col-span-4">
                        <p
                          className={`flex items-start gap-2 text-xs leading-relaxed transition-colors ${
                            active ? 'text-stone-700' : 'text-stone-400'
                          }`}
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0167C1]" />
                          <span>{getLocalized(member.role, lang)}</span>
                        </p>
                      </div>

                      <div className="sm:col-span-2 sm:text-end">
                        <Link
                          to={isFounder ? '/owner' : '/team'}
                          className={`inline-flex items-center gap-1 text-xs font-bold transition-colors ${
                            active
                              ? 'text-[#0167C1] underline underline-offset-4'
                              : 'text-stone-500 hover:text-[#0167C1]'
                          }`}
                        >
                          <span>{t('home.viewProfile')}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </section>
      )}

      {/* 5. SERVICE DIVISIONS FULL-WIDTH ARCHITECTURAL BANNER */}
      <section className="mx-auto max-w-7xl px-5 py-6 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-[#141210] shadow-lg">
            <img
              src={SERVICE_DIVISION_META[activeDivision]?.image || 'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797188795/tawakkal-engineering/site/petrol-pump.jpg'}
              alt="Tawakkal Engineering Divisions"
              className="h-[460px] w-full object-cover transition-all duration-700 sm:h-[490px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#091622]/92 via-[#1A1410]/55 to-[#091622]/45" />

            {/* Top smooth curved notch */}
            <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-center">
              <ArchitecturalNotch position="top" size="sm" fill="#F6F1EB" className="w-44" />
            </div>

            <div className="absolute inset-0 flex flex-col justify-end p-7 sm:p-12">
              <div className="grid items-end gap-8 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <h2 className="text-4xl font-bold leading-[1.08] text-white sm:text-5xl">
                    {t('home.divisionsPrimary')}{' '}
                    <span className="font-editorial-italic block text-5xl font-normal text-sky-200 sm:text-6xl">
                      {t('home.divisionsAccent')}
                    </span>
                  </h2>
                </div>

                <div className="lg:col-span-5">
                  <ul className="space-y-3">
                    {divisionEntries.map(([key, meta]) => {
                      const isSelected = activeDivision === key;
                      return (
                        <li key={key}>
                          <Link
                            to={`/services?division=${key}`}
                            onMouseEnter={() => setActiveDivision(key)}
                            className={`group inline-flex items-center gap-3 text-sm transition-all sm:text-base ${
                              isSelected
                                ? 'translate-x-1 font-bold text-white rtl:-translate-x-1'
                                : 'text-white/70 hover:text-white'
                            }`}
                          >
                            <span
                              className={`h-2 w-2 rounded-full transition-colors ${
                                isSelected ? 'bg-sky-400' : 'bg-white/40 group-hover:bg-sky-300'
                              }`}
                            />
                            <span>{lang === 'ur' ? meta.ur : meta.en}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="flex lg:col-span-3 lg:justify-end">
                  <PillButton to="/services" variant="glass">
                    {t('hero.explore')}
                  </PillButton>
                </div>
              </div>
            </div>

            {/* Bottom smooth curved notch */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center">
              <ArchitecturalNotch position="bottom" size="sm" fill="#F6F1EB" className="w-44" />
            </div>
          </div>
        </Reveal>
      </section>

      {/* 6. CORE ENGINEERING SERVICES — EDITORIAL SPLIT ROWS */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <Reveal>
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#6E4F37]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0167C1]" />
              {t('home.featuredCapabilities')}
            </span>
            <Link
              to="/services"
              className="text-xs font-bold text-[#0167C1] hover:underline"
            >
              {t('home.viewAll')} →
            </Link>
          </div>
        </Reveal>

        <div className="divide-y divide-[#DFD5C9] border-t border-[#DFD5C9]">
          {featuredServices.map((service, idx) => (
            <Reveal key={service.id || service.slug} delay={idx * 0.06}>
              <div className="grid items-center gap-8 py-12 md:grid-cols-12">
                <div className="md:col-span-5">
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#6E4F37]">
                    {SERVICE_DIVISION_META[service.division]?.number || '01'} ·{' '}
                    {lang === 'ur'
                      ? SERVICE_DIVISION_META[service.division]?.shortUr
                      : SERVICE_DIVISION_META[service.division]?.shortEn}
                  </span>
                  <h3 className="mt-2.5 text-2xl font-bold tracking-tight text-[#101E2B]">
                    {getLocalized(service.title, lang)}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-stone-600">
                    {getLocalized(service.shortDescription, lang)}
                  </p>
                  <div className="mt-6">
                    <PillButton
                      to={`/services/${service.slug}`}
                      variant="outline"
                      size="sm"
                    >
                      {t('home.viewMore')}
                    </PillButton>
                  </div>
                </div>

                <div className="md:col-span-7">
                  <Link
                    to={`/services/${service.slug}`}
                    className="group block overflow-hidden rounded-2xl border border-[#DFD5C9] bg-[#EDE5DC]"
                  >
                    <img
                      src={service.coverImage || 'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797188733/tawakkal-engineering/site/commercial-building.jpg'}
                      alt={getLocalized(service.title, lang)}
                      loading="lazy"
                      className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-76"
                    />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 7. HOW WE WORK — ARCHITECTURAL PROCESS BAND WITH SUBTLE BACKGROUND PHOTOGRAPHY */}
      <section className="relative overflow-hidden border-y border-[#DFD5C9] bg-[#161310] py-20 text-white">
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797188733/tawakkal-engineering/site/commercial-building.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#091622]/92 via-[#18130F]/88 to-[#091622]/92" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-300">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                {lang === 'ur' ? 'ہمارا طریقہ کار' : 'Execution Discipline'}
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {lang === 'ur'
                  ? 'ابتدائی سروے سے تکمیل تک پیشہ ورانہ معیار'
                  : 'From Initial Site Survey to Clean Handover'}
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.num} delay={idx * 0.08}>
                  <div className="h-full rounded-2xl border border-white/12 bg-white/6 p-6 backdrop-blur-md transition duration-300 hover:border-sky-400/40 hover:bg-white/10">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold tracking-[0.2em] text-sky-400">
                        {step.num}
                      </span>
                      <Icon className="h-5 w-5 text-amber-300" />
                    </div>
                    <h3 className="mt-5 text-base font-bold text-white">
                      {lang === 'ur' ? step.titleUr : step.titleEn}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-stone-300">
                      {lang === 'ur' ? step.descUr : step.descEn}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. CONSULTATION CTA BAND */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-[#DFD5C9] bg-[#FBF8F4] px-8 py-12 shadow-sm sm:px-14 lg:flex lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#6E4F37]">
                <img
                  src="/tawakkal-engineering-icon.svg"
                  alt=""
                  className="h-4 w-4"
                />
                <span>{t('brand.location')}</span>
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-[#101E2B] sm:text-3xl">
                {t('home.ctaTitle')}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-stone-600">
                {t('home.ctaDesc')}
              </p>
            </div>
            <div className="mt-6 shrink-0 lg:mt-0">
              <PillButton to="/contact" variant="primary">
                {t('home.startInquiry')}
              </PillButton>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
