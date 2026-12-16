import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import {
  Building2,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Phone,
  X,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { BrandLogo } from '../common/BrandLogo';
import { PillButton } from '../ui/PillButton';
import { LanguageSwitcher } from '../ui/LanguageSwitcher';
import { ArchitecturalNotch } from '../ui/ArchitecturalNotch';
import { ConfirmModal } from '../ui/ConfirmModal';
import { useSite } from '../../context/SiteContext';
import { useAuth } from '../../context/AuthContext';
import { getLocalized } from '../../utils/localize';

function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'U';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function Navbar() {
  const { t, i18n } = useTranslation();
  const { settings } = useSite();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const lang = i18n.language;

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [signOutConfirmOpen, setSignOutConfirmOpen] = useState(false);
  const profileRef = useRef(null);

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

  useEffect(() => {
    const onClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const requestLogout = () => {
    setProfileOpen(false);
    setMobileOpen(false);
    setSignOutConfirmOpen(true);
  };

  const confirmLogout = async () => {
    setSignOutConfirmOpen(false);
    await logout();
    toast.success(lang === 'ur' ? 'آپ سائن آؤٹ ہو گئے ہیں' : 'Signed out successfully');
    navigate('/');
  };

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

        {/* Right Column: Language Switcher + Get Started (Login/Sign Up) OR Authenticated Profile Pill */}
        <div
          className={`hidden items-center gap-2.5 justify-self-end lg:flex ${
            overlayMode ? 'pt-3.5' : ''
          }`}
        >
          {settings?.enableUrdu !== false && (
            <LanguageSwitcher theme={overlayMode ? 'dark' : 'light'} />
          )}

          {isAuthenticated && user ? (
            <div ref={profileRef} className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen((prev) => !prev)}
                className={`inline-flex items-center gap-2.5 rounded-full border py-1 pe-3.5 ps-1.5 text-xs font-bold transition ${
                  overlayMode
                    ? 'border-white/35 bg-white/15 text-white backdrop-blur-md hover:bg-white/25'
                    : 'border-[#DFD5C9] bg-[#FBF8F4] text-[#101E2B] shadow-2xs hover:border-[#0167C1]'
                }`}
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0167C1] text-[11px] font-extrabold text-white">
                  {getInitials(user.name)}
                </span>
                <span className="max-w-[120px] truncate">{user.name}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 opacity-75 transition-transform ${
                    profileOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {profileOpen && (
                <div className="absolute end-0 mt-2.5 w-64 overflow-hidden rounded-2xl border border-[#DFD5C9] bg-[#FBF8F4] p-2 shadow-xl animate-soft-fade">
                  <div className="border-b border-[#E7DED3] px-3 py-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-bold text-[#101E2B]">{user.name}</p>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                          isAdmin
                            ? 'bg-sky-100 text-[#0167C1]'
                            : 'bg-amber-100 text-[#6E4F37]'
                        }`}
                      >
                        {isAdmin ? 'Admin' : 'Client'}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-stone-500" dir="ltr">
                      {user.email}
                    </p>
                  </div>

                  <div className="mt-1 space-y-1">
                    {isAdmin && (
                      <Link
                        to="/admin"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-[#0167C1] transition hover:bg-[#EBF4FC]"
                      >
                        <LayoutDashboard className="h-4 w-4" />
                        <span>{lang === 'ur' ? 'ایڈمن ڈیش بورڈ' : 'Admin Dashboard'}</span>
                      </Link>
                    )}
                    <Link
                      to="/contact"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-[#101E2B] transition hover:bg-[#EDE5DC]"
                    >
                      <MessageSquare className="h-4 w-4 text-[#6E4F37]" />
                      <span>{lang === 'ur' ? 'انکوائری / سائٹ وزٹ' : 'Request Quote / Site Visit'}</span>
                    </Link>
                    <button
                      type="button"
                      onClick={requestLogout}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>{lang === 'ur' ? 'سائن آؤٹ' : 'Sign Out'}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <PillButton
              to="/login"
              variant={overlayMode ? 'glass' : 'outline'}
              size="sm"
            >
              {t('nav.getStarted')}
            </PillButton>
          )}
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
          {isAuthenticated && user && (
            <div className="mb-3 flex items-center justify-between gap-3 rounded-xl border border-[#E5DCD1] bg-[#F6F1EB] p-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0167C1] text-xs font-extrabold text-white">
                  {getInitials(user.name)}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-[#101E2B]">{user.name}</p>
                  <p className="truncate text-[11px] text-stone-500" dir="ltr">
                    {user.email}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={requestLogout}
                className="rounded-lg bg-red-50 px-2.5 py-1.5 text-[11px] font-bold text-red-600"
              >
                {lang === 'ur' ? 'خروج' : 'Sign Out'}
              </button>
            </div>
          )}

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
            {isAdmin && (
              <Link
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl bg-[#EBF4FC] px-4 py-2.5 text-sm font-bold text-[#0167C1]"
              >
                Admin Dashboard
              </Link>
            )}
          </div>

          {!isAuthenticated && (
            <div className="mt-4 border-t border-[#E7DED3] pt-4">
              <PillButton
                to="/login"
                onClick={() => setMobileOpen(false)}
                variant="primary"
                className="w-full"
              >
                {t('nav.getStarted')}
              </PillButton>
            </div>
          )}
        </div>
      )}
      <ConfirmModal
        open={signOutConfirmOpen}
        title={lang === 'ur' ? 'کیا آپ سائن آؤٹ کرنا چاہتے ہیں؟' : 'Sign Out of Your Account?'}
        message={
          lang === 'ur'
            ? 'سائن آؤٹ ہونے کے بعد دوبارہ رسائی کے لیے آپ کو سائن ان کرنا ہوگا۔'
            : 'Are you sure you want to sign out? You can sign back in anytime.'
        }
        confirmLabel={lang === 'ur' ? 'جی ہاں، سائن آؤٹ کریں' : 'Yes, Sign Out'}
        cancelLabel={lang === 'ur' ? 'منسوخ کریں' : 'Cancel'}
        variant="danger"
        onConfirm={confirmLogout}
        onCancel={() => setSignOutConfirmOpen(false)}
      />
    </header>
  );
}
