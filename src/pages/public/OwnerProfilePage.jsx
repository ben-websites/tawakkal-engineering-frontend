import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import {
  Building2,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sun,
  Wrench,
  Zap,
} from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { PageHero, Reveal } from '../../components/ui/MotionPrimitives';
import { PillButton } from '../../components/ui/PillButton';
import { getLocalized } from '../../utils/localize';
import { usePageSeo } from '../../utils/seo';

const OVERSIGHT_AREAS = [
  {
    icon: Building2,
    titleEn: 'Civil Construction & Petrol Station Infrastructure',
    titleUr: 'سول تعمیرات اور پیٹرول اسٹیشن انفراسٹرکچر',
    descEn: 'Direct executive oversight of forecourt civil development, residential houses, apartment flats, commercial buildings, and general civil contracts across Karachi.',
    descUr: 'کراچی میں پیٹرول پمپ فورکورٹ، رہائشی مکانات، فلیٹس، کمرشل عمارتوں اور سول منصوبوں کی براہِ راست نگرانی۔',
  },
  {
    icon: Wrench,
    titleEn: 'Fuel Calibration & Technical Operations',
    titleUr: 'فیول کیلیبریشن اور تکنیکی آپریشنز',
    descEn: 'Ensuring accuracy, operational reliability, and responsive technical field teams for retail petrol station operators.',
    descUr: 'پیٹرول اسٹیشن آپریٹرز کے لیے درستگی، قابلِ اعتماد کارکردگی اور بروقت تکنیکی معاونت کی یقین دہانی۔',
  },
  {
    icon: Zap,
    titleEn: 'Commercial & Industrial Electrical Systems',
    titleUr: 'کمرشل اور صنعتی الیکٹریکل سسٹمز',
    descEn: 'Championing clean wiring, earthing discipline, switchgear safety, and long-term maintenance standards across residential and commercial premises.',
    descUr: 'محفوظ وائرنگ، ارتھنگ، سوئچ گیئر سیفٹی اور پائیدار مینٹیننس معیار کا فروغ۔',
  },
  {
    icon: Sun,
    titleEn: 'Accessible Solar Energy & Installment Solutions',
    titleUr: 'سولر توانائی اور آسان اقساط کے منصوبے',
    descEn: 'Leading practical solar power installations and installment purchasing plans so Karachi homes and businesses can transition cleanly to renewable power.',
    descUr: 'کراچی کے گھروں اور کاروبار کے لیے معیاری سولر سسٹمز اور آسان اقساط کے منصوبوں کی قیادت۔',
  },
];

const LEADERSHIP_COMMITMENTS = [
  {
    en: 'Direct accountability on every civil, electrical, calibration, and solar commitment',
    ur: 'ہر سول، الیکٹریکل، کیلیبریشن اور سولر منصوبے پر براہِ راست ذمہ داری',
  },
  {
    en: 'Honest material specifications and transparent progress communication',
    ur: 'معیاری میٹیریل اور شفاف مرحلہ وار رپورٹنگ',
  },
  {
    en: 'Coordinated multi-division execution that saves clients time and rework',
    ur: 'مربوط ٹیم ورک جس سے وقت اور اضافی اخراجات کی بچت ہوتی ہے',
  },
  {
    en: 'Long-term client relationships built on dependable after-completion support',
    ur: 'تکمیل کے بعد بھی قابلِ اعتماد معاونت اور دیرپا تعلقات',
  },
];

export function OwnerProfilePage() {
  const { t, i18n } = useTranslation();
  const { company, settings } = useSite();
  const lang = i18n.language;

  const ownerName = getLocalized(company?.ownerName, lang, 'Shakir Nawaz');
  const ownerRole = getLocalized(
    company?.ownerRole,
    lang,
    'Founder & Managing Director — Tawakkal Engineering'
  );

  usePageSeo({
    title: `${ownerName} — Founder & Managing Director`,
    description: `Executive profile of ${ownerName}, Founder and Managing Director of Tawakkal Engineering in Karachi, Pakistan.`,
  });

  return (
    <div className="bg-[#F6F1EB]">
      {/* Architectural Hero */}
      <PageHero
        eyebrow={lang === 'ur' ? 'قیادت کا مکمل تعارف' : 'Executive Leadership Profile'}
        titlePrimary={ownerName}
        titleAccent={lang === 'ur' ? '— بانی' : '— Founder'}
        subtitle={ownerRole}
        backgroundImage="https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797188733/tawakkal-engineering/site/commercial-building.jpg"
        breadcrumbs={[
          { label: t('nav.home'), to: '/' },
          { label: t('nav.about'), to: '/about' },
          { label: ownerName },
        ]}
        actions={
          <div className="flex flex-wrap gap-3">
            <PillButton to="/contact" variant="primary" size="sm">
              {lang === 'ur' ? 'مشاورت کے لیے رابطہ کریں' : 'Schedule a Consultation'}
            </PillButton>
            <PillButton to="/team" variant="glass" size="sm">
              {t('nav.team')}
            </PillButton>
          </div>
        }
      />

      {/* Executive Biography & Portrait */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <Reveal>
          <div className="grid items-start gap-12 lg:grid-cols-12">
            {/* Portrait & Quick Contact Card */}
            <div className="lg:col-span-4">
              <div className="overflow-hidden rounded-3xl border border-[#DFD5C9] bg-[#FBF8F4] shadow-sm">
                <div className="relative aspect-[4/4.4] bg-[#141210]">
                  {company?.ownerPhoto ? (
                    <img
                      src={company.ownerPhoto}
                      alt={ownerName}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="relative flex h-full w-full flex-col items-center justify-center p-8 text-center">
                      <img
                        src="https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797188792/tawakkal-engineering/site/hero-architecture.jpg"
                        alt=""
                        className="absolute inset-0 h-full w-full object-cover opacity-25"
                      />
                      <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-3xl bg-[#FBF8F4] p-4 shadow-xl">
                        <img
                          src="/tawakkal-engineering-icon.svg"
                          alt="Tawakkal Engineering"
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <p className="relative z-10 mt-6 text-2xl font-bold text-white">
                        {ownerName}
                      </p>
                      <p className="relative z-10 mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-sky-300">
                        Tawakkal Engineering
                      </p>
                    </div>
                  )}
                </div>

                <div className="space-y-4 p-6">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#6E4F37]">
                      {lang === 'ur' ? 'عہدہ' : 'Position'}
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#101E2B]">{ownerRole}</p>
                  </div>

                  <div className="space-y-2.5 border-t border-[#E7DED3] pt-4 text-xs text-stone-600">
                    <p className="flex items-center gap-2.5">
                      <MapPin className="h-4 w-4 text-[#0167C1]" />
                      <span>{getLocalized(settings?.city, lang, 'Karachi, Pakistan')}</span>
                    </p>
                    {settings?.phone && (
                      <a
                        href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                        dir="ltr"
                        className="flex items-center gap-2.5 transition hover:text-[#0167C1]"
                      >
                        <Phone className="h-4 w-4 text-[#0167C1]" />
                        <span>{settings.phone}</span>
                      </a>
                    )}
                    {settings?.email && (
                      <a
                        href={`mailto:${settings.email}`}
                        dir="ltr"
                        className="flex items-center gap-2.5 transition hover:text-[#0167C1]"
                      >
                        <Mail className="h-4 w-4 text-[#0167C1]" />
                        <span>{settings.email}</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Detailed Executive Story & Commitments */}
            <div className="space-y-10 lg:col-span-8">
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#0167C1]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#6E4F37]" />
                  {lang === 'ur' ? 'بانی کا تعارف' : 'About the Founder'}
                </span>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#101E2B] sm:text-4xl">
                  {lang === 'ur'
                    ? `${ownerName} — تعمیرات اور انجینئرنگ میں عملی قیادت`
                    : `${ownerName} — Driving Integrated Construction & Engineering in Karachi`}
                </h2>
                <p className="mt-5 text-base leading-relaxed text-stone-700">
                  {getLocalized(
                    company?.ownerBio,
                    lang,
                    'Shakir Nawaz is the Founder and Managing Director of Tawakkal Engineering, guiding the company’s multi-disciplinary growth across Karachi, Pakistan. With hands-on oversight across civil construction, petrol pump development and technical calibration, electrical engineering, and solar energy installations, he established Tawakkal Engineering to unify physical site execution and specialized technical operations under one accountable leadership team.'
                  )}
                </p>
              </div>

              {/* Message Quote Block */}
              <div className="rounded-3xl border border-[#DFD5C9] bg-[#FBF8F4] p-7 sm:p-9">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#6E4F37]">
                  <ShieldCheck className="h-4 w-4 text-[#0167C1]" />
                  <span>{lang === 'ur' ? 'بانی کا پیغام' : 'Message from Shakir Nawaz'}</span>
                </div>
                <blockquote className="mt-4 text-lg font-medium leading-relaxed text-[#101E2B] sm:text-xl">
                  “{getLocalized(company?.ownerMessage, lang)}”
                </blockquote>
                <p className="mt-4 text-xs font-bold text-[#0167C1]">
                  — {ownerName}, {lang === 'ur' ? 'توکل انجینئرنگ' : 'Tawakkal Engineering'}
                </p>
              </div>

              {/* Leadership Commitments */}
              <div>
                <h3 className="text-xl font-bold text-[#101E2B]">
                  {lang === 'ur' ? 'قیادت کے بنیادی وعدے' : 'Core Leadership Commitments'}
                </h3>
                <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                  {LEADERSHIP_COMMITMENTS.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 rounded-2xl border border-[#DFD5C9] bg-[#FBF8F4] p-4 text-sm text-stone-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0167C1]" />
                      <span>{lang === 'ur' ? item.ur : item.en}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Areas of Executive Oversight with Background Image */}
      <section className="relative overflow-hidden border-t border-[#DFD5C9] bg-[#141210] py-20 text-white">
        <img
          src="https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797188736/tawakkal-engineering/site/electrical-engineering.jpg"
          alt="Engineering Oversight"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#091622]/90 via-[#191410]/85 to-[#091622]/95" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">
              {lang === 'ur' ? 'براہِ راست نگرانی کے شعبے' : 'Areas of Direct Oversight'}
            </span>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
              {lang === 'ur'
                ? 'چاروں ڈویژنز میں مربوط قیادت'
                : 'Hands-On Leadership Across All Four Divisions'}
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {OVERSIGHT_AREAS.map((area, idx) => {
              const Icon = area.icon;
              return (
                <Reveal key={idx} delay={idx * 0.08}>
                  <div className="flex h-full items-start gap-4 rounded-2xl border border-white/12 bg-white/6 p-6 backdrop-blur-md transition hover:bg-white/10">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0167C1]/25 text-sky-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white">
                        {lang === 'ur' ? area.titleUr : area.titleEn}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-stone-300 sm:text-sm">
                        {lang === 'ur' ? area.descUr : area.descEn}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-4">
            <PillButton to="/projects" variant="primary">
              {t('nav.projects')}
            </PillButton>
            <Link
              to="/about"
              className="text-xs font-semibold text-stone-300 underline underline-offset-4 hover:text-white"
            >
              {lang === 'ur' ? '← ہمارے بارے میں صفحے پر واپس جائیں' : '← Back to About Us'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
