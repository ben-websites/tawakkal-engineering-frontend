import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Mail, MapPin, Phone, UserCheck } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { LanguageSwitcher } from '../ui/LanguageSwitcher';
import { useSite } from '../../context/SiteContext';
import { getLocalized, SERVICE_DIVISION_META } from '../../utils/localize';
import { cloudinarySitePhoto } from '../../services/cloudinaryService';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const { t, i18n } = useTranslation();
  const { settings } = useSite();
  const lang = i18n.language;

  const divisions = Object.entries(SERVICE_DIVISION_META);

  return (
    <footer className="relative overflow-hidden border-t border-[#DFD5C9] bg-[#141210] text-stone-300">
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.09]"
        style={{ backgroundImage: `url('${cloudinarySitePhoto('petrol-taj-arafat-night')}')` }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BrandLogo surface="dark" imgClassName="h-8 w-auto" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-stone-400">
              {t('footer.desc')}
            </p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-sky-400">
              {t('brand.tagline')}
            </p>
            <div className="mt-6">
              <LanguageSwitcher theme="dark" />
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
              {t('footer.quickLinks')}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="transition hover:text-white">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:text-white">
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link
                  to="/owner"
                  className="inline-flex items-center gap-1.5 text-amber-200/90 transition hover:text-white"
                >
                  <UserCheck className="h-3.5 w-3.5" />
                  <span>{lang === 'ur' ? 'بانی — شاکر نواز' : 'Shakir Nawaz'}</span>
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition hover:text-white">
                  {t('nav.services')}
                </Link>
              </li>
              <li>
                <Link to="/projects" className="transition hover:text-white">
                  {t('nav.projects')}
                </Link>
              </li>
              <li>
                <Link to="/team" className="transition hover:text-white">
                  {t('nav.team')}
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="transition hover:text-white">
                  {t('nav.gallery')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-white">
                  {t('nav.contact')}
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
              {t('footer.divisions')}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {divisions.map(([key, meta]) => (
                <li key={key}>
                  <Link
                    to={`/services?division=${key}`}
                    className="flex items-start gap-2 transition hover:text-white"
                  >
                    <span className="mt-0.5 text-[11px] font-bold text-sky-400">
                      {meta.number}
                    </span>
                    <span>{lang === 'ur' ? meta.ur : meta.en}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
              {t('footer.contactInfo')}
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <span>{getLocalized(settings?.address, lang, 'Karachi, Pakistan')}</span>
              </li>
              {settings?.phone && (
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                  <div className="flex flex-col gap-1" dir="ltr">
                    <a
                      href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                      className="transition hover:text-white"
                    >
                      {settings.phone}
                    </a>
                    {settings?.secondaryPhone && (
                      <a
                        href={`tel:${settings.secondaryPhone.replace(/\s+/g, '')}`}
                        className="text-xs text-stone-400 transition hover:text-white"
                      >
                        {settings.secondaryPhone}
                      </a>
                    )}
                  </div>
                </li>
              )}
              {settings?.email && (
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-sky-400" />
                  <a
                    href={`mailto:${settings.email}`}
                    dir="ltr"
                    className="transition hover:text-white"
                  >
                    {settings.email}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-stone-400 sm:flex-row">
          <span>
            © {CURRENT_YEAR} {t('brand.name')}. {t('footer.rights')}
          </span>
          <span className="text-stone-500">
            {t('brand.location')} · {t('brand.tagline')}
          </span>
        </div>
      </div>
    </footer>
  );
}
