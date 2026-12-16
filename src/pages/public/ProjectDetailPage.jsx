import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Expand,
  Layers,
  MapPin,
  UserCheck,
  X,
} from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { PillButton } from '../../components/ui/PillButton';
import { Reveal } from '../../components/ui/MotionPrimitives';
import {
  getLocalized,
  PROJECT_CATEGORY_META,
  PROJECT_STATUS_META,
} from '../../utils/localize';
import { PROJECT_CASE_DETAILS } from '../../data/engineeringDetails';
import { cloudinarySitePhoto } from '../../services/cloudinaryService';
import { usePageSeo } from '../../utils/seo';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const { t, i18n } = useTranslation();
  const { projects } = useSite();
  const lang = i18n.language;

  const project = projects.find((p) => p.slug === slug) || null;
  const [photoState, setPhotoState] = useState({ slug, idx: 0 });
  const [lightboxImg, setLightboxImg] = useState(null);

  const activePhotoIdx = photoState.slug === slug ? photoState.idx : 0;

  usePageSeo({
    title: getLocalized(project?.title, lang) || t('nav.projects'),
    description: getLocalized(project?.shortDescription, lang),
  });

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8">
        <h1 className="text-2xl font-bold text-[#101E2B]">{t('common.notFoundTitle')}</h1>
        <p className="mt-2 text-sm text-stone-600">{t('common.notFoundDesc')}</p>
        <div className="mt-6">
          <PillButton to="/projects" variant="primary">
            {t('projects.backToProjects')}
          </PillButton>
        </div>
      </div>
    );
  }

  const catMeta = PROJECT_CATEGORY_META[project.category];
  const statusMeta = PROJECT_STATUS_META[project.status] || PROJECT_STATUS_META.ongoing;
  const images =
    Array.isArray(project.images) && project.images.length > 0
      ? project.images
      : project.coverImage
        ? [project.coverImage]
        : [cloudinarySitePhoto('petrol-taj-arafat-night')];

  const activePhoto = images[activePhotoIdx] || images[0];
  const caseDetails = PROJECT_CASE_DETAILS[project.slug] || null;
  const relatedProjects = projects.filter((p) => p.slug !== project.slug).slice(0, 3);

  const executionStages = [
    {
      step: '01',
      title: lang === 'ur' ? 'سائٹ سروے اور پلاننگ' : 'Site Assessment & Engineering Plan',
      detail: lang === 'ur' ? 'مقام کی پیمائش اور تکنیکی خاکہ' : 'Site survey, layout verification & technical BOQ',
    },
    {
      step: '02',
      title: lang === 'ur' ? 'تعمیراتی اور تکنیکی عملدرآمد' : 'Supervised Field Execution',
      detail: lang === 'ur' ? 'معیاری میٹیریل کے ساتھ مرحلہ وار کام' : 'Civil, calibration, electrical & solar execution',
    },
    {
      step: '03',
      title: lang === 'ur' ? 'کوالٹی ٹیسٹنگ اور حوالگی' : 'Testing, Quality Check & Handover',
      detail: lang === 'ur' ? 'حفاظتی معائنہ اور کلائنٹ کے حوالے کرنا' : 'Safety verification, commissioning & client handover',
    },
  ];

  return (
    <div className="bg-[#F6F1EB]">
      <section className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-xs font-bold text-[#6E4F37] transition hover:text-[#0167C1]"
        >
          <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
          <span>{t('projects.backToProjects')}</span>
        </Link>

        <Reveal>
          <div className="mt-6 max-w-4xl">
            <div className="flex flex-wrap items-center gap-3">
              {catMeta && (
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0167C1]">
                  {lang === 'ur' ? catMeta.ur : catMeta.en}
                </span>
              )}
              <span
                className={`rounded-full border px-3 py-0.5 text-[11px] font-semibold ${statusMeta.badge}`}
              >
                {lang === 'ur' ? statusMeta.ur : statusMeta.en}
              </span>
            </div>
            <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#101E2B] sm:text-5xl">
              {getLocalized(project.title, lang)}
            </h1>
            {project.scale && (
              <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#DFD5C9] bg-[#FBF8F4] px-4 py-1.5 text-xs font-bold text-[#0167C1]">
                <span>{project.scale}</span>
              </p>
            )}
            <p className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg">
              {getLocalized(project.shortDescription, lang)}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-2xl border border-[#DFD5C9] bg-[#FBF8F4] p-4">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#6E4F37]">
                <MapPin className="h-3.5 w-3.5 text-[#0167C1]" />
                {t('projects.location')}
              </div>
              <div className="mt-1.5 text-sm font-bold text-[#101E2B]">
                {getLocalized(project.location, lang, 'Karachi, Pakistan')}
              </div>
            </div>
            <div className="rounded-2xl border border-[#DFD5C9] bg-[#FBF8F4] p-4">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#6E4F37]">
                <Layers className="h-3.5 w-3.5 text-[#0167C1]" />
                {t('projects.category')}
              </div>
              <div className="mt-1.5 text-sm font-bold text-[#101E2B]">
                {catMeta ? (lang === 'ur' ? catMeta.ur : catMeta.en) : project.category}
              </div>
            </div>
            <div className="rounded-2xl border border-[#DFD5C9] bg-[#FBF8F4] p-4">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#6E4F37]">
                <UserCheck className="h-3.5 w-3.5 text-[#0167C1]" />
                {t('projects.client')}
              </div>
              <div className="mt-1.5 text-sm font-bold text-[#101E2B]">
                {project.client || 'Commercial / Private'}
              </div>
            </div>
            <div className="rounded-2xl border border-[#DFD5C9] bg-[#FBF8F4] p-4">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#6E4F37]">
                <Calendar className="h-3.5 w-3.5 text-[#0167C1]" />
                {t('projects.year')}
              </div>
              <div className="mt-1.5 text-sm font-bold text-[#101E2B]">
                {project.year || '—'}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-8 space-y-4">
            <div className="group relative overflow-hidden rounded-3xl border border-[#DFD5C9] bg-[#EDE5DC] shadow-sm">
              <img
                src={activePhoto}
                alt={getLocalized(project.title, lang)}
                onClick={() => setLightboxImg(activePhoto)}
                className="h-[340px] w-full cursor-zoom-in object-cover transition duration-500 sm:h-[520px]"
              />
              <button
                type="button"
                onClick={() => setLightboxImg(activePhoto)}
                className="absolute bottom-4 end-4 inline-flex items-center gap-2 rounded-full bg-[#091622]/80 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-[#0167C1]"
              >
                <Expand className="h-3.5 w-3.5" />
                <span>{lang === 'ur' ? 'بڑی تصویر دیکھیں' : 'View Fullscreen'}</span>
              </button>
            </div>

            {images.length > 1 && (
              <div className="flex flex-wrap gap-3">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setPhotoState({ slug, idx })}
                    className={`overflow-hidden rounded-xl border-2 transition ${
                      idx === activePhotoIdx
                        ? 'border-[#0167C1] shadow-sm'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`Thumbnail ${idx + 1}`}
                      className="h-20 w-28 object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <Reveal>
              <div className="rounded-3xl border border-[#DFD5C9] bg-[#FBF8F4] p-7 sm:p-9">
                <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[#6E4F37]">
                  {t('projects.projectOverview')}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-stone-700">
                  {getLocalized(project.description, lang)}
                </p>
              </div>
            </Reveal>

            {caseDetails && (
              <Reveal delay={0.05}>
                <div className="rounded-3xl border border-[#DFD5C9] bg-[#FBF8F4] p-7 sm:p-9">
                  <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[#0167C1]">
                    {lang === 'ur' ? 'انجینئرنگ چیلنج اور تکنیکی حل' : 'Engineering Challenge & Technical Solution'}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-stone-700 sm:text-base">
                    {getLocalized(caseDetails.challenge, lang)}
                  </p>
                  {Array.isArray(caseDetails.specs) && (
                    <div className="mt-6 grid gap-3 border-t border-[#E7DED3] pt-5 sm:grid-cols-2">
                      {caseDetails.specs.map((sp, i) => (
                        <div key={i} className="rounded-xl bg-[#F6F1EB] p-3.5">
                          <div className="text-[11px] font-bold uppercase tracking-wider text-[#6E4F37]">
                            {sp.label}
                          </div>
                          <div className="mt-1 text-sm font-bold text-[#101E2B]">{sp.value}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </Reveal>
            )}

            <Reveal delay={0.08}>
              <div>
                <h2 className="text-lg font-bold text-[#101E2B]">
                  {lang === 'ur' ? 'عملدرآمد کے مراحل' : 'Project Execution Workflow'}
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  {executionStages.map((st) => (
                    <div
                      key={st.step}
                      className="rounded-2xl border border-[#DFD5C9] bg-[#FBF8F4] p-5"
                    >
                      <span className="text-xs font-extrabold tracking-[0.18em] text-[#0167C1]">
                        {st.step}
                      </span>
                      <h3 className="mt-2 text-sm font-bold text-[#101E2B]">{st.title}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-stone-600">{st.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.08}>
              <div className="sticky top-28 rounded-3xl border border-[#DFD5C9] bg-[#FBF8F4] p-7 shadow-sm">
                <h2 className="text-lg font-bold text-[#101E2B]">
                  {t('projects.servicesPerformed')}
                </h2>
                {Array.isArray(project.servicesPerformed) &&
                project.servicesPerformed.length > 0 ? (
                  <ul className="mt-5 space-y-3">
                    {project.servicesPerformed.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 rounded-xl bg-[#F6F1EB] p-3 text-sm text-stone-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0167C1]" />
                        <span>{getLocalized(item, lang)}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-sm text-stone-500">—</p>
                )}

                <div className="mt-7 border-t border-[#E7DED3] pt-6">
                  <p className="mb-4 text-xs leading-relaxed text-stone-600">
                    {lang === 'ur'
                      ? 'اسی نوعیت کے منصوبے کے لیے ہماری انجینئرنگ ٹیم سے مشاورت حاصل کریں۔'
                      : 'Need a similar construction, calibration, electrical, or solar project in Karachi?'}
                  </p>
                  <PillButton
                    to={`/contact?service=${encodeURIComponent(
                      getLocalized(project.title, 'en')
                    )}`}
                    variant="primary"
                    className="w-full"
                  >
                    {t('home.startInquiry')}
                  </PillButton>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {relatedProjects.length > 0 && (
          <div className="mt-20 border-t border-[#DFD5C9] pt-14">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-2xl font-bold text-[#101E2B]">
                {lang === 'ur' ? 'دیگر منصوبے' : 'More Projects by Tawakkal Engineering'}
              </h2>
              <Link
                to="/projects"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#0167C1] hover:underline"
              >
                {t('home.viewAll')} <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="mt-8 grid gap-7 md:grid-cols-3">
              {relatedProjects.map((item) => (
                <Link
                  key={item.id || item.slug}
                  to={`/projects/${item.slug}`}
                  className="group block"
                >
                  <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-[#DFD5C9] bg-[#EDE5DC]">
                    <img
                      src={item.coverImage || cloudinarySitePhoto('petrol-taj-arafat-night')}
                      alt={getLocalized(item.title, lang)}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-3 text-xs font-medium text-[#6E4F37]">
                    {getLocalized(item.location, lang, 'Karachi, Pakistan')}
                  </p>
                  <h3 className="mt-1 text-base font-bold text-[#101E2B] group-hover:text-[#0167C1]">
                    {getLocalized(item.title, lang)}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      {lightboxImg && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#091622]/90 p-4 backdrop-blur-xs"
          onClick={() => setLightboxImg(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxImg(null)}
            aria-label="Close image"
            className="absolute right-5 top-5 rounded-full bg-white/15 p-2 text-white hover:bg-white/25"
          >
            <X className="h-6 w-6" />
          </button>
          <img
            src={lightboxImg}
            alt="Project preview"
            className="max-h-[88vh] max-w-[92vw] rounded-2xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
