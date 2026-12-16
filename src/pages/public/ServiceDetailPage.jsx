import { Link, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, CheckCircle2, MapPin } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { PillButton } from '../../components/ui/PillButton';
import { Reveal } from '../../components/ui/MotionPrimitives';
import { getLocalized, SERVICE_DIVISION_META } from '../../utils/localize';
import { SERVICE_TECH_SPECS } from '../../data/engineeringDetails';
import { cloudinarySitePhoto } from '../../services/cloudinaryService';
import { usePageSeo } from '../../utils/seo';

export function ServiceDetailPage() {
  const { slug } = useParams();
  const { t, i18n } = useTranslation();
  const { services } = useSite();
  const lang = i18n.language;

  const service = services.find((s) => s.slug === slug) || null;

  usePageSeo({
    title:
      getLocalized(service?.seoTitle, lang) ||
      getLocalized(service?.title, lang) ||
      t('nav.services'),
    description:
      getLocalized(service?.seoDescription, lang) ||
      getLocalized(service?.shortDescription, lang),
  });

  if (!service) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8">
        <h1 className="text-2xl font-bold text-[#101E2B]">{t('common.notFoundTitle')}</h1>
        <p className="mt-2 text-sm text-stone-600">{t('common.notFoundDesc')}</p>
        <div className="mt-6">
          <PillButton to="/services" variant="primary">
            {t('services.backToServices')}
          </PillButton>
        </div>
      </div>
    );
  }

  const divMeta = SERVICE_DIVISION_META[service.division];
  const techSpecs = SERVICE_TECH_SPECS[service.slug] || [];
  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <div className="bg-[#F6F1EB]">
      <section className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8">
        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-xs font-bold text-[#6E4F37] transition hover:text-[#0167C1]"
        >
          <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
          <span>{t('services.backToServices')}</span>
        </Link>

        <Reveal>
          <div className="mt-6 max-w-4xl">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0167C1]">
              {divMeta?.number || '01'} · {lang === 'ur' ? divMeta?.ur : divMeta?.en}
            </span>
            <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#101E2B] sm:text-5xl">
              {getLocalized(service.title, lang)}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg">
              {getLocalized(service.shortDescription, lang)}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-10 overflow-hidden rounded-3xl border border-[#DFD5C9] bg-[#EDE5DC] shadow-sm">
            <img
              src={service.coverImage || divMeta?.image || cloudinarySitePhoto('petrol-taj-arafat-night')}
              alt={getLocalized(service.title, lang)}
              className="h-[340px] w-full object-cover sm:h-[480px]"
            />
          </div>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            <Reveal>
              <div className="rounded-3xl border border-[#DFD5C9] bg-[#FBF8F4] p-7 sm:p-9">
                <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[#6E4F37]">
                  {t('projects.projectOverview')}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-stone-700">
                  {getLocalized(service.description, lang)}
                </p>
              </div>
            </Reveal>

            {techSpecs.length > 0 && (
              <Reveal delay={0.06}>
                <div>
                  <h2 className="text-xl font-bold text-[#101E2B]">
                    {lang === 'ur' ? 'تکنیکی معیارات اور میٹیریل تفصیلات' : 'Technical Specifications & Material Standards'}
                  </h2>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {techSpecs.map((spec, idx) => (
                      <div
                        key={idx}
                        className="rounded-2xl border border-[#DFD5C9] bg-[#FBF8F4] p-4"
                      >
                        <div className="text-[11px] font-bold uppercase tracking-wider text-[#6E4F37]">
                          {getLocalized(spec.label, lang)}
                        </div>
                        <div className="mt-1 text-sm font-bold text-[#101E2B]">
                          {getLocalized(spec.value, lang)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            )}

            {Array.isArray(service.scopeOfWork) && service.scopeOfWork.length > 0 && (
              <Reveal delay={0.08}>
                <div>
                  <h2 className="text-xl font-bold text-[#101E2B]">
                    {t('services.scopeOfWork')}
                  </h2>
                  <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                    {service.scopeOfWork.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 rounded-2xl border border-[#DFD5C9] bg-[#FBF8F4] p-4 text-sm text-stone-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0167C1]" />
                        <span>{getLocalized(item, lang)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}

            {Array.isArray(service.gallery) && service.gallery.length > 1 && (
              <Reveal delay={0.12}>
                <div className="border-t border-[#DFD5C9] pt-10">
                  <h2 className="text-xl font-bold text-[#101E2B]">
                    {t('projects.projectGallery')}
                  </h2>
                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    {service.gallery.map((img, idx) => (
                      <div
                        key={idx}
                        className="overflow-hidden rounded-2xl border border-[#DFD5C9] bg-[#EDE5DC]"
                      >
                        <img
                          src={img}
                          alt={`${getLocalized(service.title, lang)} ${idx + 1}`}
                          className="h-56 w-full object-cover transition duration-500 hover:scale-105"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            )}
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-28 rounded-3xl border border-[#DFD5C9] bg-[#FBF8F4] p-7 shadow-sm">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-[#0167C1]" />
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#6E4F37]">
                  {t('brand.location')}
                </span>
              </div>
              <h3 className="mt-4 text-xl font-bold text-[#101E2B]">
                {t('services.requestQuote')}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-stone-600">
                {t('home.ctaDesc')}
              </p>

              {Array.isArray(service.highlights) && service.highlights.length > 0 && (
                <ul className="mt-5 space-y-2.5 border-t border-[#E7DED3] pt-5">
                  {service.highlights.map((h, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-stone-700">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0167C1]" />
                      <span>{getLocalized(h, lang)}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-7">
                <PillButton
                  to={`/contact?service=${encodeURIComponent(
                    getLocalized(service.title, 'en')
                  )}`}
                  variant="primary"
                  className="w-full"
                >
                  {t('services.requestQuote')}
                </PillButton>
              </div>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <div className="mt-20 border-t border-[#DFD5C9] pt-14">
            <h2 className="text-2xl font-bold text-[#101E2B]">
              {t('services.relatedServices')}
            </h2>
            <div className="mt-8 grid gap-8 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.id || item.slug}
                  to={`/services/${item.slug}`}
                  className="group block"
                >
                  <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-[#DFD5C9] bg-[#EDE5DC]">
                    <img
                      src={item.coverImage || cloudinarySitePhoto('petrol-sales-mart-solar')}
                      alt={getLocalized(item.title, lang)}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-3.5 text-base font-bold text-[#101E2B] group-hover:text-[#0167C1]">
                    {getLocalized(item.title, lang)}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
