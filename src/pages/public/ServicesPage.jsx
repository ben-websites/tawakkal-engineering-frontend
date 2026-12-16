import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { CheckCircle2 } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { PillButton } from '../../components/ui/PillButton';
import { PageHero, Reveal } from '../../components/ui/MotionPrimitives';
import { EstimatorSection } from '../../components/sections/EstimatorSection';
import { FaqSection } from '../../components/sections/FaqSection';
import { getLocalized, SERVICE_DIVISION_META } from '../../utils/localize';
import { cloudinarySitePhoto } from '../../services/cloudinaryService';
import { usePageSeo } from '../../utils/seo';

export function ServicesPage() {
  const { t, i18n } = useTranslation();
  const { services } = useSite();
  const [searchParams, setSearchParams] = useSearchParams();
  const lang = i18n.language;

  const [selectedDivision, setSelectedDivision] = useState(
    searchParams.get('division') || 'all'
  );

  useEffect(() => {
    setSelectedDivision(searchParams.get('division') || 'all');
  }, [searchParams]);

  usePageSeo({
    title: t('nav.services'),
    description: t('services.subtitle'),
  });

  const handleSelectDivision = (div) => {
    setSelectedDivision(div);
    if (div === 'all') {
      searchParams.delete('division');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ division: div }, { replace: true });
    }
  };

  const divisionEntries = Object.entries(SERVICE_DIVISION_META);
  const filteredServices =
    selectedDivision === 'all'
      ? services
      : services.filter((s) => s.division === selectedDivision);

  const heroBg =
    selectedDivision !== 'all' && SERVICE_DIVISION_META[selectedDivision]?.image
      ? SERVICE_DIVISION_META[selectedDivision].image
      : cloudinarySitePhoto('petrol-taj-arafat-night');

  return (
    <div className="bg-[#F6F1EB]">
      {/* Interactive Architectural Hero with live division filter pills */}
      <PageHero
        eyebrow={t('services.eyebrow')}
        titlePrimary={t('services.titlePrimary')}
        titleAccent={t('services.titleAccent')}
        subtitle={t('services.subtitle')}
        backgroundImage={heroBg}
        breadcrumbs={[
          { label: t('nav.home'), to: '/' },
          { label: t('nav.services') },
        ]}
        actions={
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => handleSelectDivision('all')}
              className={`rounded-full px-5 py-2.5 text-xs font-bold transition ${
                selectedDivision === 'all'
                  ? 'bg-[#0167C1] text-white shadow-md'
                  : 'border border-white/25 bg-white/10 text-white backdrop-blur-md hover:bg-white/20'
              }`}
            >
              {t('services.allDivisions')}
            </button>
            {divisionEntries.map(([key, meta]) => (
              <button
                key={key}
                type="button"
                onClick={() => handleSelectDivision(key)}
                className={`rounded-full px-5 py-2.5 text-xs font-bold transition ${
                  selectedDivision === key
                    ? 'bg-[#FBF8F4] text-[#091622] shadow-md'
                    : 'border border-white/25 bg-white/10 text-white backdrop-blur-md hover:bg-white/20'
                }`}
              >
                <span className="me-1.5 opacity-70">{meta.number}</span>
                {lang === 'ur' ? meta.ur : meta.en}
              </button>
            ))}
          </div>
        }
      />

      {/* Services Editorial List */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="divide-y divide-[#DFD5C9]">
          {filteredServices.map((service, idx) => {
            const divMeta = SERVICE_DIVISION_META[service.division];
            return (
              <Reveal key={service.id || service.slug} delay={idx * 0.05}>
                <article className="grid items-center gap-10 py-14 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#6E4F37]">
                      {divMeta?.number || '01'} ·{' '}
                      {lang === 'ur' ? divMeta?.ur : divMeta?.en}
                    </span>
                    <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#101E2B] sm:text-3xl">
                      {getLocalized(service.title, lang)}
                    </h2>
                    <p className="mt-3.5 text-sm leading-relaxed text-stone-600">
                      {getLocalized(service.shortDescription, lang)}
                    </p>

                    {Array.isArray(service.scopeOfWork) && service.scopeOfWork.length > 0 && (
                      <ul className="mt-5 space-y-2.5">
                        {service.scopeOfWork.slice(0, 4).map((item, sIdx) => (
                          <li
                            key={sIdx}
                            className="flex items-start gap-2.5 text-xs text-stone-700"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0167C1]" />
                            <span>{getLocalized(item, lang)}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-7 flex flex-wrap gap-3">
                      <PillButton
                        to={`/services/${service.slug}`}
                        variant="outline"
                        size="sm"
                      >
                        {t('home.viewMore')}
                      </PillButton>
                      <PillButton
                        to={`/contact?service=${encodeURIComponent(
                          getLocalized(service.title, 'en')
                        )}`}
                        variant="primary"
                        size="sm"
                      >
                        {t('nav.contactUs')}
                      </PillButton>
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <Link
                      to={`/services/${service.slug}`}
                      className="group block overflow-hidden rounded-3xl border border-[#DFD5C9] bg-[#EDE5DC] shadow-sm"
                    >
                      <img
                        src={service.coverImage || divMeta?.image || cloudinarySitePhoto('petrol-sales-mart-solar')}
                        alt={getLocalized(service.title, lang)}
                        loading="lazy"
                        className="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-84"
                      />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <EstimatorSection />
      <FaqSection />
    </div>
  );
}
