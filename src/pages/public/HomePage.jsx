import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  CheckCircle2,
  Compass,
  HardHat,
  MapPin,
  ShieldCheck,
  XCircle,
  Zap,
} from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { PillButton } from '../../components/ui/PillButton';
import { Reveal } from '../../components/ui/MotionPrimitives';
import { ArchitecturalNotch } from '../../components/ui/ArchitecturalNotch';
import { EstimatorSection } from '../../components/sections/EstimatorSection';
import { FaqSection } from '../../components/sections/FaqSection';
import { getLocalized, SERVICE_DIVISION_META } from '../../utils/localize';
import { cloudinarySitePhoto } from '../../services/cloudinaryService';
import { usePageSeo } from '../../utils/seo';

const HERO_SLIDES = [
  {
    image: cloudinarySitePhoto('petrol-taj-arafat-night'),
    labelEn: 'TAJ GASOLINE — Taj Arafat 131 Turnkey Petrol Station',
    labelUr: 'تاج گیسولین — تاج عرفات 131 ٹرن کی پیٹرول اسٹیشن',
    descEn: 'Complete OMC petrol station built by Tawakkal Engineering Company: double-mesh RCC tank pits, steel V-column canopy, glass sales mart, car wash & rooftop solar.',
    descUr: 'توکل انجینئرنگ کمپنی کا مکمل شدہ ٹرن کی پیٹرول اسٹیشن: ڈبل میش آر سی سی ٹینک پٹ، اسٹیل وی-کالم کینوپی، گلاس سیلز مارٹ، کار واش اور روف ٹاپ سولر۔',
  },
  {
    image: cloudinarySitePhoto('petrol-sales-mart-solar'),
    labelEn: 'Commercial Architecture, Glass Marts & Rooftop Solar',
    labelUr: 'کمرشل آرکیٹیکچر، گلاس مارٹس اور روف ٹاپ سولر',
    descEn: 'Modern ACP-cladded commercial buildings, Karachi residences & G+3 flats built with concrete cube testing, bitumen waterproofing, and itemized BOQs.',
    descUr: 'جدید اے سی پی کمرشل عمارتیں، کراچی کے رہائشی مکانات اور G+3 فلیٹس — کنکریٹ کیوب ٹیسٹنگ، بٹومین واٹر پروفنگ اور تحریری BOQ کے ساتھ۔',
  },
  {
    image: cloudinarySitePhoto('solar-elevated-array-wide'),
    labelEn: 'Elevated Bifacial Solar & Inverex LiFePO4 Power Rooms',
    labelUr: 'ایلیویٹڈ بائی فیشل سولر اور انوریکس لیتھیم پاور رومز',
    descEn: 'Wind-braced heavy-steel elevated solar structures paired with multi-inverter Inverex hybrid systems, Green Lithium LiFePO4 banks & flexible installments.',
    descUr: 'مضبوط ایلیویٹڈ اسٹیل سولر اسٹرکچرز، انوریکس ہائبرڈ انورٹرز، گرین لیتھیم بیٹری بینکس اور کراچی کے لیے آسان اقساط کی سہولت۔',
  },
  {
    image: cloudinarySitePhoto('building-northern-rcc-columns'),
    labelEn: 'Multi-Storey RCC, Roads & Sewerage Across Pakistan',
    labelUr: 'پاکستان بھر میں ملٹی اسٹوری آر سی سی، روڈز اور سیوریج',
    descEn: 'Heavy civil infrastructure, housing society roads & RCC sewerage mains in Sindh alongside seismic-grade multi-storey RCC construction in Northern Pakistan.',
    descUr: 'سندھ میں ہاؤسنگ سوسائٹی روڈز و سیوریج انفراسٹرکچر اور شمالی پاکستان میں زلزلہ پروف ملٹی اسٹوری آر سی سی تعمیرات۔',
  },
];

const HERO_TRUST_PILLARS = [
  {
    valueEn: 'Fixed BOQ',
    valueUr: 'تحریری BOQ',
    labelEn: 'Written itemized scope & transparent rates',
    labelUr: 'واضح تحریری تخمینہ اور شفاف نرخ',
  },
  {
    valueEn: 'Grade-60',
    valueUr: 'گریڈ-60 اسٹیل',
    labelEn: 'Verified steel, 1:2:4 RCC mix & curing',
    labelUr: 'مستند سریا، 1:2:4 کنکریٹ اور مکمل کیورنگ',
  },
  {
    valueEn: '04 Divisions',
    valueUr: '04 انجینئرنگ شعبے',
    labelEn: 'Civil, Calibration, Electrical & Solar in-house',
    labelUr: 'سول، کیلیبریشن، الیکٹریکل اور سولر ایک چھت تلے',
  },
  {
    valueEn: 'Free Site Visit',
    valueUr: 'مفت سائٹ سروے',
    labelEn: 'On-site technical assessment across Karachi',
    labelUr: 'کراچی بھر میں سائٹ معائنہ اور تخمینہ',
  },
];

const WORKFLOW_STEPS = [
  {
    num: '01',
    icon: Compass,
    titleEn: 'On-Site Survey & Feasibility',
    titleUr: 'سائٹ سروے اور تکنیکی جائزہ',
    descEn: 'Physical plot, station, or roof inspection across Karachi to assess soil, structural load, electrical demand, or solar shadow profile.',
    descUr: 'کراچی بھر میں پلاٹ، اسٹیشن یا چھت کا عملی معائنہ تاکہ سول، الیکٹریکل، کیلیبریشن یا سولر ضروریات کا درست اندازہ ہو۔',
  },
  {
    num: '02',
    icon: HardHat,
    titleEn: 'Itemized Written BOQ & Schedule',
    titleUr: 'تحریری BOQ اور واضح شیڈول',
    descEn: 'Detailed material specifications, milestone payment plan, and fixed engineering scope signed before mobilization — zero verbal guesswork.',
    descUr: 'کام شروع کرنے سے پہلے میٹیریل کی تفصیل، مرحلہ وار ادائیگی اور واضح معاہدہ — کوئی پوشیدہ اخراجات نہیں۔',
  },
  {
    num: '03',
    icon: Zap,
    titleEn: 'Supervised Multi-Trade Execution',
    titleUr: 'نگرانی کے تحت مربوط عملدرآمد',
    descEn: 'Grade-60 reinforcement checks, vibrated RCC casting, precision fuel calibration, labeled switchgear, and galvanized solar installation.',
    descUr: 'گریڈ-60 سریے کی جانچ، وائبریٹڈ کنکریٹ، فیول کیلیبریشن، لیبل شدہ سوئچ گیئر اور مضبوط سولر انسٹالیشن۔',
  },
  {
    num: '04',
    icon: ShieldCheck,
    titleEn: 'Testing, Handover & Support',
    titleUr: 'ٹیسٹنگ، حوالگی اور مستقل معاونت',
    descEn: 'Curing sign-off, insulation & earth resistance verification, dispenser accuracy checks, clean handover, and reliable after-sales support.',
    descUr: 'مکمل سیفٹی ٹیسٹنگ، ارتھنگ و کیلیبریشن تصدیق، صاف حوالگی اور تکمیل کے بعد قابلِ اعتماد معاونت۔',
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
  const comparisonRows = company?.comparisonRows || [];
  const karachiZones = company?.karachiZones || [];

  return (
    <div className="bg-[#F6F1EB]">
      {/* 1. ARCHITECTURAL HERO SECTION — Rich, balanced & high-credibility */}
      <section className="relative w-full overflow-hidden bg-[#141210]">
        <div className="relative min-h-[700px] w-full lg:min-h-[760px]">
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
          <div className="absolute inset-0 bg-gradient-to-b from-[#091622]/80 via-[#161310]/50 to-[#091622]/92" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#091622]/85 via-[#091622]/35 to-[#1F1711]/55 rtl:bg-gradient-to-l" />

          {/* Hero Foreground Content */}
          <div className="relative z-10 mx-auto flex min-h-[700px] max-w-7xl flex-col justify-between gap-10 px-5 pb-20 pt-36 sm:px-8 sm:pt-40 lg:min-h-[760px]">
            {/* Top Editorial Bar: Location & Value Proposition */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5"
            >
              <p className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-sky-300">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                <span>
                  {lang === 'ur'
                    ? 'کراچی، پاکستان · سول · پیٹرول پمپس · الیکٹریکل · سولر'
                    : 'Karachi, Pakistan · Civil · Petrol Pumps · Electrical · Solar'}
                </span>
              </p>
              <p className="text-xs font-medium text-white/75">
                {t('brand.tagline')}
              </p>
            </motion.div>

            {/* Center Split Composition: Commanding Welcome Headline + Active Division Focus */}
            <div className="grid items-end gap-10 lg:grid-cols-12">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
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
                  <span className="font-editorial-italic block text-6xl font-normal text-sky-100 sm:text-7xl md:text-[84px]">
                    {lang === 'ur' ? 'انجینئرنگ۔' : 'Engineering.'}
                  </span>
                </h1>

                <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
                  {getLocalized(company?.heroSubtitle, lang)}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <PillButton to="/contact" variant="primary" size="md">
                    {lang === 'ur' ? 'مفت سائٹ وزٹ اور تخمینہ بک کریں' : 'Book Free Site Visit & Quote'}
                  </PillButton>
                  <PillButton to="/services" variant="glass" size="md">
                    {t('hero.explore')}
                  </PillButton>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-5 lg:pb-1 lg:text-end"
              >
                <div className="inline-block max-w-sm border-s-2 border-sky-400/80 ps-5 text-start">
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-300">
                    {`0${activeSlide + 1} / 0${HERO_SLIDES.length}`}
                  </span>
                  <h2 className="mt-1 text-xl font-bold leading-snug text-white sm:text-2xl">
                    {lang === 'ur'
                      ? HERO_SLIDES[activeSlide].labelUr
                      : HERO_SLIDES[activeSlide].labelEn}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-white/80 sm:text-sm">
                    {lang === 'ur'
                      ? HERO_SLIDES[activeSlide].descUr
                      : HERO_SLIDES[activeSlide].descEn}
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Bottom Credibility Strip anchored cleanly inside Hero */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-2 gap-3 border-t border-white/15 pt-6 sm:grid-cols-4"
            >
              {HERO_TRUST_PILLARS.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-white/12 bg-white/[0.06] px-4 py-3.5 backdrop-blur-md transition hover:bg-white/[0.11]"
                >
                  <div className="text-base font-extrabold tracking-tight text-white sm:text-lg">
                    {lang === 'ur' ? item.valueUr : item.valueEn}
                  </div>
                  <div className="mt-0.5 text-[11px] leading-snug text-white/75">
                    {lang === 'ur' ? item.labelUr : item.labelEn}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Signature Bottom-Center Warm Curved Cutout Notch with Slide Dots */}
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
                  ? 'کراچی، پاکستان میں تحریری BOQ، معیاری میٹیریل اور انجینئرنگ نگرانی کے ساتھ تعمیرات، پیٹرول پمپ کیلیبریشن، الیکٹریکل اور سولر خدمات۔'
                  : 'Delivering turnkey civil builds, petrol station works & calibration, switchgear electrical, and solar systems in Karachi under written itemized BOQs.'}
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

              <div className="mt-7 overflow-hidden rounded-2xl border border-[#DFD5C9] bg-[#EDE5DC] shadow-sm">
                <div className="relative aspect-[4/2.9] overflow-hidden">
                  <img
                    src={cloudinarySitePhoto('team-site-layout-supervision')}
                    alt={lang === 'ur' ? 'کراچی سائٹ انجینئرنگ ٹیم' : 'Tawakkal Engineering On-Site PPE Supervision'}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#091622]/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3 start-3 end-3 flex items-center justify-between gap-2 text-[11px] font-semibold text-white">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                      {lang === 'ur' ? 'سائٹ انجینئرنگ اور پی پی ای نگرانی' : 'On-Site PPE & Layout Supervision'}
                    </span>
                    <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] backdrop-blur-xs">
                      Karachi
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <p className="text-2xl font-semibold leading-[1.42] tracking-tight text-[#101E2B] sm:text-3xl md:text-[34px]">
                {getLocalized(company?.aboutStatement, lang)}
              </p>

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

      {/* 2B. INTERACTIVE KARACHI CONSTRUCTION, SOLAR & TECHNICAL ESTIMATOR */}
      <EstimatorSection />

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
                      src={project.coverImage || cloudinarySitePhoto('petrol-taj-arafat-night')}
                      alt={getLocalized(project.title, lang)}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#091622]/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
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
                    {project.scale && (
                      <p className="mt-1 text-[11px] font-semibold text-[#0167C1]">
                        {project.scale}
                      </p>
                    )}
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-stone-600">
                      {getLocalized(project.shortDescription, lang)}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY TAWAKKAL ENGINEERING VS TRADITIONAL LOCAL CONTRACTORS (THEKEDARS) */}
      {comparisonRows.length > 0 && (
        <section className="mx-auto max-w-7xl border-t border-[#DFD5C9] px-5 py-20 sm:px-8 lg:py-24">
          <Reveal>
            <div className="grid items-end gap-6 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#6E4F37]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0167C1]" />
                  {lang === 'ur' ? 'مستند انجینئرنگ معیار' : 'Institutional Engineering Standards'}
                </span>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#101E2B] sm:text-4xl">
                  {lang === 'ur'
                    ? 'روایتی ٹھیکیدار کے بجائے توکل انجینئرنگ کیوں؟'
                    : 'Why Choose Tawakkal Engineering Over Local Contractors?'}
                </h2>
              </div>
              <div className="lg:col-span-6">
                <p className="text-sm leading-relaxed text-stone-600">
                  {lang === 'ur'
                    ? 'تحریری معاہدے، تصدیق شدہ میٹیریل اور مرحلہ وار نگرانی آپ کی سرمایہ کاری کو غیر متوقع اخراجات اور کمزور تعمیرات سے محفوظ رکھتی ہے۔'
                    : 'Written itemized BOQ contracts, verified Grade-60 materials, and milestone-based inspections protect your investment from surprise rate hikes and structural shortcuts.'}
                </p>
              </div>
            </div>

            <div className="mt-10 overflow-hidden rounded-3xl border border-[#DFD5C9] bg-[#FBF8F4] shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] text-start text-sm">
                  <thead>
                    <tr className="border-b border-[#DFD5C9] bg-[#EDE5DC]/80 text-xs font-bold uppercase tracking-wider">
                      <th className="px-6 py-4 text-start text-[#6E4F37]">
                        {lang === 'ur' ? 'اہم پہلو' : 'Key Factor'}
                      </th>
                      <th className="px-6 py-4 text-start text-[#0167C1]">
                        {lang === 'ur' ? 'توکل انجینئرنگ (انجینئرز)' : 'Tawakkal Engineering'}
                      </th>
                      <th className="px-6 py-4 text-start text-stone-500">
                        {lang === 'ur' ? 'روایتی ٹھیکیدار / مستری' : 'Traditional Local Contractor / Thekedar'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E7DED3]">
                    {comparisonRows.map((row, idx) => (
                      <tr key={idx} className="transition hover:bg-[#F6F1EB]/70">
                        <td className="px-6 py-4 font-bold text-[#101E2B]">
                          {getLocalized(row.factor, lang)}
                        </td>
                        <td className="px-6 py-4 text-stone-700">
                          <span className="flex items-start gap-2.5">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                            <span>{getLocalized(row.tawakkal, lang)}</span>
                          </span>
                        </td>
                        <td className="px-6 py-4 text-stone-500">
                          <span className="flex items-start gap-2.5">
                            <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                            <span>{getLocalized(row.thekedar, lang)}</span>
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        </section>
      )}

      {/* 5. LEADERSHIP & TEAM INTERACTIVE LIST (Spotlighting Founder Shakir Nawaz) */}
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

      {/* 6. SERVICE DIVISIONS FULL-WIDTH ARCHITECTURAL BANNER */}
      <section className="mx-auto max-w-7xl px-5 py-6 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-[#141210] shadow-lg">
            <img
              src={SERVICE_DIVISION_META[activeDivision]?.image || cloudinarySitePhoto('petrol-taj-arafat-night')}
              alt="Tawakkal Engineering Divisions"
              className="h-[460px] w-full object-cover transition-all duration-700 sm:h-[490px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#091622]/92 via-[#1A1410]/55 to-[#091622]/45" />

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

            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center">
              <ArchitecturalNotch position="bottom" size="sm" fill="#F6F1EB" className="w-44" />
            </div>
          </div>
        </Reveal>
      </section>

      {/* 7. CORE ENGINEERING SERVICES — EDITORIAL SPLIT ROWS */}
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
                      src={service.coverImage || cloudinarySitePhoto('petrol-sales-mart-solar')}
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

      {/* 8. EXECUTION PROCESS BAND WITH RELATABLE REAL SITE BACKGROUND PHOTOGRAPHY */}
      <section className="relative overflow-hidden border-y border-[#DFD5C9] bg-[#141210] py-20 text-white">
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-45"
          style={{ backgroundImage: `url('${cloudinarySitePhoto('petrol-taj-forecourt-day')}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#091622]/82 via-[#18130F]/70 to-[#091622]/82" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-300">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                {lang === 'ur' ? 'ہمارا طریقہ کار' : 'Milestone Execution Process'}
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {lang === 'ur'
                  ? 'ابتدائی سائٹ سروے سے شفاف حوالگی تک'
                  : 'From Free Site Survey & BOQ to Clean Handover'}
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

      {/* 9. KARACHI SERVICE CORRIDORS */}
      {karachiZones.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pt-20 sm:px-8">
          <Reveal>
            <div className="mb-10 max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#6E4F37]">
                <MapPin className="h-3.5 w-3.5 text-[#0167C1]" />
                {lang === 'ur' ? 'کراچی بھر میں سروس نیٹ ورک' : 'Active Service Coverage Across Karachi'}
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#101E2B]">
                {lang === 'ur'
                  ? 'رہائشی سوسائٹیز، شاہراہوں اور صنعتی زونز میں خدمات'
                  : 'Serving Residential Societies, Highways & Industrial Corridors'}
              </h2>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {karachiZones.map((zone, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-[#DFD5C9] bg-[#FBF8F4] p-6 transition hover:border-[#0167C1]/45"
                >
                  <h3 className="text-base font-bold text-[#101E2B]">
                    {getLocalized(zone.name, lang)}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-stone-600">
                    {getLocalized(zone.focus, lang)}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </section>
      )}

      {/* 9B. CLIENT FAQS */}
      <FaqSection />

      {/* 10. CONSULTATION CTA BAND */}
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
                {lang === 'ur'
                  ? 'اپنے پلاٹ، پیٹرول پمپ یا سولر سسٹم کے مفت معائنہ اور BOQ کے لیے رابطہ کریں'
                  : 'Book a Free On-Site Inspection & Itemized BOQ Quote in Karachi'}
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
