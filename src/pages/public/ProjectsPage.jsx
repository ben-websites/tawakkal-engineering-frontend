import { useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { PageHero, Reveal } from '../../components/ui/MotionPrimitives';
import {
  getLocalized,
  PROJECT_CATEGORY_META,
  PROJECT_STATUS_META,
} from '../../utils/localize';
import { cloudinarySitePhoto } from '../../services/cloudinaryService';
import { usePageSeo } from '../../utils/seo';

export function ProjectsPage() {
  const { t, i18n } = useTranslation();
  const { projects } = useSite();
  const lang = i18n.language;

  const [category, setCategory] = useState('all');
  const [status, setStatus] = useState('all');

  usePageSeo({
    title: t('nav.projects'),
    description: t('projects.subtitle'),
  });

  const categories = Object.entries(PROJECT_CATEGORY_META);
  const statuses = ['all', 'completed', 'ongoing', 'upcoming'];

  const filtered = projects.filter((p) => {
    const matchCat = category === 'all' || p.category === category;
    const matchStatus = status === 'all' || p.status === status;
    return matchCat && matchStatus;
  });

  return (
    <div className="bg-[#F6F1EB]">
      {/* Interactive Architectural Hero */}
      <PageHero
        eyebrow={t('projects.eyebrow')}
        titlePrimary={t('projects.titlePrimary')}
        titleAccent={t('projects.titleAccent')}
        subtitle={t('projects.subtitle')}
        backgroundImage={cloudinarySitePhoto('petrol-taj-arafat-night')}
        breadcrumbs={[
          { label: t('nav.home'), to: '/' },
          { label: t('nav.projects') },
        ]}
        actions={
          <div className="flex flex-wrap gap-2">
            {categories.map(([key, meta]) => (
              <button
                key={key}
                type="button"
                onClick={() => setCategory(key)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  category === key
                    ? 'bg-[#FBF8F4] text-[#091622] shadow-md'
                    : 'border border-white/25 bg-white/10 text-white backdrop-blur-md hover:bg-white/20'
                }`}
              >
                {lang === 'ur' ? meta.ur : meta.en}
              </button>
            ))}
          </div>
        }
      />

      {/* Secondary Status Filter Bar */}
      <section className="mx-auto max-w-7xl px-5 pt-10 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DFD5C9] pb-5">
          <p className="text-xs font-semibold text-stone-600">
            {filtered.length}{' '}
            {lang === 'ur' ? 'منصوبے دستیاب ہیں' : filtered.length === 1 ? 'project shown' : 'projects shown'}
          </p>

          <div className="flex flex-wrap items-center gap-2">
            {statuses.map((st) => {
              const label =
                st === 'all'
                  ? t('projects.allStatuses')
                  : lang === 'ur'
                    ? PROJECT_STATUS_META[st]?.ur
                    : PROJECT_STATUS_META[st]?.en;
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatus(st)}
                  className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                    status === st
                      ? 'border-[#091622] bg-[#091622] text-white'
                      : 'border-[#DFD5C9] bg-[#FBF8F4] text-stone-700 hover:border-[#0167C1]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="mx-auto max-w-7xl px-5 py-14 pb-24 sm:px-8">
        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-[#DFD5C9] bg-[#FBF8F4] py-16 text-center">
            <p className="text-sm text-stone-500">{t('projects.empty')}</p>
          </div>
        ) : (
          <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project, idx) => {
              const statusMeta = PROJECT_STATUS_META[project.status] || PROJECT_STATUS_META.ongoing;
              const catMeta = PROJECT_CATEGORY_META[project.category];
              return (
                <Reveal key={project.id || project.slug} delay={(idx % 3) * 0.07}>
                  <Link
                    to={`/projects/${project.slug}`}
                    className="group block"
                  >
                    <div className="relative aspect-[4/3.6] overflow-hidden rounded-2xl border border-[#DFD5C9] bg-[#EDE5DC] shadow-sm">
                      <img
                        src={project.coverImage || cloudinarySitePhoto('petrol-taj-arafat-night')}
                        alt={getLocalized(project.title, lang)}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span
                        className={`absolute start-3.5 top-3.5 rounded-full border px-3 py-1 text-[11px] font-semibold backdrop-blur-md ${statusMeta.badge}`}
                      >
                        {lang === 'ur' ? statusMeta.ur : statusMeta.en}
                      </span>
                      <span className="absolute bottom-3.5 end-3.5 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-[#FBF8F4] text-[#091622] opacity-0 shadow-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <div className="mt-4">
                      <div className="flex items-center justify-between gap-2 text-xs text-stone-500">
                        <span className="inline-flex items-center gap-2 font-medium text-[#6E4F37]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#6E4F37]" />
                          {getLocalized(project.location, lang, 'Karachi, Pakistan')}
                        </span>
                        {catMeta && (
                          <span className="font-bold text-[#0167C1]">
                            {lang === 'ur' ? catMeta.ur : catMeta.en}
                          </span>
                        )}
                      </div>
                      <h2 className="mt-1.5 text-lg font-bold text-[#101E2B] transition-colors group-hover:text-[#0167C1]">
                        {getLocalized(project.title, lang)}
                      </h2>
                      {project.scale && (
                        <p className="mt-1 text-[11px] font-semibold text-[#0167C1]">
                          {project.scale}
                        </p>
                      )}
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-stone-600">
                        {getLocalized(project.shortDescription, lang)}
                      </p>
                      <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#0167C1]">
                        <span>{t('home.viewMore')}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
