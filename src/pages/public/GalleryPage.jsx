import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Expand, X } from 'lucide-react';
import { publicApi } from '../../services/api';
import { PageHero, Reveal } from '../../components/ui/MotionPrimitives';
import { getLocalized, PROJECT_CATEGORY_META } from '../../utils/localize';
import { usePageSeo } from '../../utils/seo';

export function GalleryPage() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('all');
  const [selected, setSelected] = useState(null);

  usePageSeo({
    title: t('nav.gallery'),
    description: t('gallery.subtitle'),
  });

  useEffect(() => {
    publicApi
      .getGallery()
      .then((data) => setItems(Array.isArray(data) ? data : []))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, []);

  const categories = Object.entries(PROJECT_CATEGORY_META);
  const filtered =
    category === 'all' ? items : items.filter((item) => item.category === category);

  return (
    <div className="bg-[#F6F1EB]">
      <PageHero
        eyebrow={t('gallery.eyebrow')}
        titlePrimary={t('gallery.titlePrimary')}
        titleAccent={t('gallery.titleAccent')}
        subtitle={t('gallery.subtitle')}
        backgroundImage="https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797188802/tawakkal-engineering/site/solar-energy.jpg"
        breadcrumbs={[
          { label: t('nav.home'), to: '/' },
          { label: t('nav.gallery') },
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

      <section className="mx-auto max-w-7xl px-5 py-16 pb-24 sm:px-8">
        {loading ? (
          <p className="py-12 text-center text-sm text-stone-500">{t('common.loading')}</p>
        ) : filtered.length === 0 ? (
          <div className="rounded-3xl border border-[#DFD5C9] bg-[#FBF8F4] py-16 text-center">
            <p className="text-sm text-stone-500">{t('gallery.empty')}</p>
          </div>
        ) : (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, idx) => (
              <Reveal key={item.id} delay={(idx % 3) * 0.06}>
                <button
                  type="button"
                  onClick={() => setSelected(item)}
                  className="group block w-full text-start"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#DFD5C9] bg-[#EDE5DC] shadow-sm">
                    <img
                      src={item.imageUrl}
                      alt={getLocalized(item.title, lang)}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <span className="absolute bottom-3 end-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#091622]/75 text-white opacity-0 backdrop-blur-md transition group-hover:opacity-100">
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="mt-3.5">
                    <p className="inline-flex items-center gap-2 text-xs font-medium text-[#6E4F37]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#6E4F37]" />
                      <span>{getLocalized(item.location, lang, 'Karachi, Pakistan')}</span>
                    </p>
                    <h2 className="mt-1 text-base font-bold text-[#101E2B] group-hover:text-[#0167C1]">
                      {getLocalized(item.title, lang)}
                    </h2>
                    {getLocalized(item.caption, lang) && (
                      <p className="mt-1 line-clamp-2 text-xs text-stone-600">
                        {getLocalized(item.caption, lang)}
                      </p>
                    )}
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      {selected && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#091622]/90 p-4 backdrop-blur-xs"
          onClick={() => setSelected(null)}
        >
          <button
            type="button"
            onClick={() => setSelected(null)}
            aria-label="Close"
            className="absolute right-5 top-5 rounded-full bg-white/15 p-2 text-white hover:bg-white/25"
          >
            <X className="h-6 w-6" />
          </button>
          <div
            className="max-w-4xl overflow-hidden rounded-2xl bg-[#091622]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selected.imageUrl}
              alt={getLocalized(selected.title, lang)}
              className="max-h-[75vh] w-full object-contain"
            />
            <div className="bg-[#FBF8F4] p-5">
              <h3 className="text-lg font-bold text-[#101E2B]">
                {getLocalized(selected.title, lang)}
              </h3>
              <p className="mt-1 text-sm text-stone-600">
                {getLocalized(selected.caption, lang)}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
