import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export function usePageSeo({ title, description, structuredData } = {}) {
  const { i18n } = useTranslation();

  useEffect(() => {
    const baseTitle =
      i18n.language === 'ur'
        ? 'توکل انجینئرنگ — تعمیر و ترقی کے لیے قابلِ اعتماد انجینئرنگ'
        : 'Tawakkal Engineering — Building Infrastructure. Powering Progress.';

    document.title = title ? `${title} | ${i18n.language === 'ur' ? 'توکل انجینئرنگ' : 'Tawakkal Engineering'}` : baseTitle;

    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.name = 'description';
        document.head.appendChild(meta);
      }
      meta.content = description;
    }

    const scriptId = 'tawakkal-jsonld';
    let script = document.getElementById(scriptId);
    const defaultSchema = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: 'Tawakkal Engineering',
      description:
        'Construction, civil engineering, petrol pump construction & calibration, electrical works, and solar energy solutions in Karachi, Pakistan.',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Karachi',
        addressRegion: 'Sindh',
        addressCountry: 'PK',
      },
      areaServed: {
        '@type': 'City',
        name: 'Karachi',
      },
    };

    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(structuredData || defaultSchema);
  }, [title, description, structuredData, i18n.language]);
}
