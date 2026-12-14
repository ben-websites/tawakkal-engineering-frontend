import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import {
  Building2,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { PillButton } from '../ui/PillButton';
import { LanguageSwitcher } from '../ui/LanguageSwitcher';
import { ArchitecturalNotch } from '../ui/ArchitecturalNotch';
import { useSite } from '../../context/SiteContext';
import { getLocalized } from '../../utils/localize';

export function Navbar() {
  const { t, i18n } = useTranslation();
  const { settings } = useSite();
  const location = useLocation();
  const lang = i18n.language;

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const hasDarkHero = [
    '/',
    '/about',
    '/owner',
    '/services',
    '/projects',
    '/team',
    '/gallery',
    '/contact',
  ].includes(location.pathname);

  const overlayMode = hasDarkHero && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { to: '/projects', label: t('nav.projects') },
    { to: '/services', label: t('nav.services') },
    { to: '/about', label: t('nav.about') },
    { to: '/team', label: t('nav.team') },
    { to: '/gallery', label: t('nav.gallery') },
    { to: '/contact', label: t('nav.contact') },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        overlayMode
          ? 'bg-transparent'
          : 'border-b border-[#DFD5C9] bg-[#F6F1EB]/95 shadow-xs backdrop-blur-md'
      }`}
    >
      {/* Slim Top Info Bar (Name, Location & Contact — permanently sticky above navbar) */}
      <div className="border-b border-white/10 bg-[#141210] text-[11px] text-stone-200">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-2 sm:px-8">
          <div className="flex min-w-0 items-center gap-3 sm:gap-5">
            <span className="inline-flex items-center gap-1.5 font-bold tracking-wide text-white">
              <Building2 className="h-3.5 w-3.5 shrink-0 text-sky-400" />
              <span className="truncate">{t('brand.name')}</span>
            </span>
            <span className="hidden h-3 w-px bg-white/20 sm:inline-block" />
            <span className="hidden items-center gap-1.5 text-stone-300 sm:inline-flex">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-amber-300" />
              <span className="truncate">
                {getLocalized(settings?.address, lang, 'Karachi, Sindh, Pakistan')}
              </span>
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-4 sm:gap-5">
            {settings?.phone && (
              <a
                href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                dir="ltr"
                className="inline-flex items-center gap-1.5 font-medium text-stone-200 transition hover:text-sky-300"
              >
                <Phone className="h-3 w-3 shrink-0 text-sky-400" />
                <span>{settings.phone}</span>
              </a>
            )}
            {settings?.email && (
              <a
                href={`mailto:${settings.email}`}
                dir="ltr"
                className="hidden items-center gap-1.5 font-medium text-stone-300 transition hover:text-sky-300 md:inline-flex"
              >
                <Mail className="h-3 w-3 shrink-0 text-sky-400" />
                <span>{settings.email}</span>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* 3-Column Symmetric Grid guarantees dead-center navlinks and zero overlap */}
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr] ${
          overlayMode ? 'pt-0 lg:items-start' : 'py-2.5 lg:items-center'
        }`}
      >
        {/* Left Column: Official SVG Logo */}
        <div className={`flex items-center justify-self-start ${overlayMode ? 'pt-3.5' : ''}`}>
          <BrandLogo
            surface={overlayMode ? 'dark' : 'light'}
            imgClassName={overlayMode ? 'h-7 w-auto sm:h-8' : 'h-8 w-auto sm:h-9'}
          />
        </div>

        {/* Center Column: Dead-Center Architectural Curved Notch before scroll, clean row after scroll */}
        <nav aria-label="Primary navigation" className="hidden justify-self-center lg:flex">
          {overlayMode ? (
            <ArchitecturalNotch
              position="top"
              size="lg"
              fill="#F6F1EB"
              className="px-8 pb-3.5 pt-4 shadow-sm"
            >
              <div className="flex items-center gap-5 xl:gap-7">
                {navLinks.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      `whitespace-nowrap text-[13px] font-semibold transition-colors ${
                        isActive
                          ? 'text-[#0167C1]'
                          : 'text-[#101E2B]/85 hover:text-[#0167C1]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            </ArchitecturalNotch>
          ) : (
            <div className="flex items-center gap-6 xl:gap-7">
              {navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `whitespace-nowrap text-[13.5px] font-semibold transition-colors ${
                      isActive
                        ? 'text-[#0167C1]'
                        : 'text-[#101E2B]/80 hover:text-[#0167C1]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          )}
        </nav>

        {/* Right Column: Language Switcher + Contact CTA */}
        <div
          className={`hidden items-center gap-2.5 justify-self-end lg:flex ${
            overlayMode ? 'pt-3.5' : ''
          }`}
        >
          {settings?.enableUrdu !== false && (
            <LanguageSwitcher theme={overlayMode ? 'dark' : 'light'} />
          )}
          <PillButton
            to="/contact"
            variant={overlayMode ? 'glass' : 'outline'}
            size="sm"
          >
            {t('nav.getStarted')}
          </PillButton>
        </div>

        {/* Mobile Controls */}
        <div className={`flex items-center gap-2 lg:hidden ${overlayMode ? 'pt-3.5' : ''}`}>
          {settings?.enableUrdu !== false && (
            <LanguageSwitcher theme={overlayMode ? 'dark' : 'light'} />
          )}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition ${
              overlayMode
                ? 'border-white/40 bg-white/15 text-white backdrop-blur-md'
                : 'border-[#DFD5C9] bg-[#FBF8F4] text-[#101E2B]'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="mx-4 mt-3 rounded-2xl border border-[#DFD5C9] bg-[#FBF8F4] p-5 shadow-xl lg:hidden animate-soft-fade">
          <div className="flex flex-col gap-1">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-4 py-2.5 text-sm font-semibold text-[#101E2B] hover:bg-[#EDE5DC]"
            >
              {t('nav.home')}
            </Link>
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-[#EBF4FC] text-[#0167C1]'
                      : 'text-[#101E2B] hover:bg-[#EDE5DC]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/owner"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-4 py-2.5 text-sm font-semibold text-[#6E4F37] hover:bg-[#EDE5DC]"
            >
              Founder — Shakir Nawaz
            </Link>
          </div>

          <div className="mt-4 border-t border-[#E7DED3] pt-4">
            <PillButton
              to="/contact"
              onClick={() => setMobileOpen(false)}
              variant="primary"
              className="w-full"
            >
              {t('nav.contactUs')}
            </PillButton>
          </div>
        </div>
      )}
    </header>
  );
}
