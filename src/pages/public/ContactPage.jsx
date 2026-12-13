import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import toast from 'react-hot-toast';
import { publicApi } from '../../services/api';
import { useSite } from '../../context/SiteContext';
import { useAuth } from '../../context/AuthContext';
import { PillButton } from '../../components/ui/PillButton';
import { ConfirmModal } from '../../components/ui/ConfirmModal';
import { PageHero, Reveal } from '../../components/ui/MotionPrimitives';
import { getLocalized } from '../../utils/localize';
import { usePageSeo } from '../../utils/seo';

export function ContactPage() {
  const { t, i18n } = useTranslation();
  const { settings, services } = useSite();
  const { user, profile } = useAuth();
  const [searchParams] = useSearchParams();
  const lang = i18n.language;

  const preselectedService = searchParams.get('service') || '';

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      companyName: '',
      service: preselectedService || 'Construction & Civil Engineering',
      location: 'Karachi, Pakistan',
      message: '',
    },
  });

  // Automatically prefill logged-in customer details
  useEffect(() => {
    if (user || profile) {
      if (profile?.name || user?.displayName) setValue('name', profile?.name || user.displayName);
      if (profile?.phone) setValue('phone', profile.phone);
      if (user?.email) setValue('email', user.email);
      if (profile?.companyName) setValue('companyName', profile.companyName);
    }
  }, [user, profile, setValue]);

  const [pendingData, setPendingData] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  usePageSeo({
    title: t('nav.contact'),
    description: t('contact.subtitle'),
  });

  const onFormValid = (data) => {
    setPendingData(data);
  };

  const confirmSubmission = async () => {
    if (!pendingData) return;
    setSubmitting(true);
    try {
      await publicApi.submitInquiry({
        ...pendingData,
        language: lang,
      });
      toast.success(t('contact.successTitle'));
      setSubmitted(true);
      setPendingData(null);
      reset();
    } catch (err) {
      toast.error(err.message || t('common.error'));
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappDigits = (settings?.whatsapp || settings?.phone || '').replace(/[^0-9]/g, '');
  const whatsappLink = whatsappDigits
    ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
        'Assalam-o-Alaikum Tawakkal Engineering, I would like to inquire about your services.'
      )}`
    : null;

  const serviceOptions = [
    'Construction & Civil Engineering',
    'Petrol Pump Construction',
    'Petrol Pump Calibration & Technical Services',
    'Electrical Engineering & Wiring',
    'Solar Energy Solutions & Installments',
    ...services
      .map((s) => getLocalized(s.title, 'en'))
      .filter((title) => title && !title.startsWith('Construction')),
  ];
  const uniqueServiceOptions = [...new Set(serviceOptions)];

  return (
    <div className="bg-[#F6F1EB]">
      <PageHero
        eyebrow={t('contact.eyebrow')}
        titlePrimary={t('contact.titlePrimary')}
        titleAccent={t('contact.titleAccent')}
        subtitle={t('contact.subtitle')}
        backgroundImage="https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797188736/tawakkal-engineering/site/electrical-engineering.jpg"
        breadcrumbs={[
          { label: t('nav.home'), to: '/' },
          { label: t('nav.contact') },
        ]}
        actions={
          <div className="flex flex-wrap gap-3">
            {whatsappLink && (
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white shadow-md transition hover:bg-emerald-500"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t('contact.whatsappBtn')}</span>
              </a>
            )}
            {settings?.phone && (
              <a
                href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-xs font-bold text-white backdrop-blur-md transition hover:bg-white/20"
              >
                <Phone className="h-4 w-4" />
                <span>{t('contact.callBtn')}</span>
              </a>
            )}
          </div>
        }
      />

      <section className="mx-auto max-w-7xl px-5 py-16 pb-24 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Contact Details Column */}
          <Reveal className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl bg-[#141210] p-8 text-white shadow-md">
              <img
                src="https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797188792/tawakkal-engineering/site/hero-architecture.jpg"
                alt=""
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15"
              />
              <div className="relative z-10">
                <div className="inline-flex items-center rounded-2xl bg-[#FBF8F4]/95 px-3.5 py-2">
                  <img
                    src="/tawakkal-engineering-logo.svg"
                    alt="Tawakkal Engineering"
                    className="h-7 w-auto"
                  />
                </div>

                <ul className="mt-8 space-y-5 text-sm text-stone-200">
                  <li className="flex items-start gap-3.5">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
                    <span>{getLocalized(settings?.address, lang, 'Karachi, Sindh, Pakistan')}</span>
                  </li>
                  {settings?.phone && (
                    <li className="flex items-center gap-3.5">
                      <Phone className="h-5 w-5 shrink-0 text-sky-400" />
                      <a
                        href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                        dir="ltr"
                        className="hover:text-white"
                      >
                        {settings.phone}
                      </a>
                    </li>
                  )}
                  {settings?.email && (
                    <li className="flex items-center gap-3.5">
                      <Mail className="h-5 w-5 shrink-0 text-sky-400" />
                      <a href={`mailto:${settings.email}`} dir="ltr" className="hover:text-white">
                        {settings.email}
                      </a>
                    </li>
                  )}
                  <li className="flex items-center gap-3.5">
                    <Clock className="h-5 w-5 shrink-0 text-sky-400" />
                    <span>
                      {getLocalized(settings?.workingHours, lang, 'Mon – Sat: 9:00 AM – 6:00 PM')}
                    </span>
                  </li>
                </ul>

                <div className="mt-8 border-t border-white/10 pt-6">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-300">
                    {lang === 'ur' ? 'کراچی سروس ایریاز' : 'Karachi Coverage'}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-stone-300">
                    {lang === 'ur'
                      ? 'ڈی ایچ اے، کلفٹن، گلشن، پی ای سی ایچ ایس، سائٹ، کورنگی، سپر ہائی وے اور پورے کراچی میں خدمات۔'
                      : 'Serving DHA, Clifton, Gulshan-e-Iqbal, PECHS, SITE, Korangi, Malir, Super Highway, and commercial corridors across Karachi.'}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Inquiry Form Column */}
          <Reveal delay={0.08} className="lg:col-span-7">
            {submitted ? (
              <div className="rounded-3xl border border-emerald-200 bg-[#FBF8F4] p-10 text-center shadow-sm animate-soft-fade">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h2 className="mt-5 text-2xl font-bold text-[#101E2B]">
                  {t('contact.successTitle')}
                </h2>
                <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-stone-600">
                  {t('contact.successDesc')}
                </p>
                <div className="mt-7">
                  <PillButton
                    onClick={() => setSubmitted(false)}
                    variant="primary"
                  >
                    {t('contact.sendAnother')}
                  </PillButton>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onFormValid)}
                className="rounded-3xl border border-[#DFD5C9] bg-[#FBF8F4] p-7 shadow-sm sm:p-10"
              >
                <h2 className="text-xl font-bold text-[#101E2B]">
                  {t('contact.formTitle')}
                </h2>

                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700">
                      {t('contact.name')} *
                    </label>
                    <input
                      type="text"
                      placeholder={t('contact.namePlaceholder')}
                      {...register('name', {
                        required: 'Full name is required',
                        minLength: { value: 2, message: 'Enter at least 2 characters' },
                      })}
                      className="mt-1.5 w-full rounded-xl border border-[#DFD5C9] bg-white px-4 py-3 text-sm text-[#101E2B] focus:border-[#0167C1] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700">
                      {t('contact.phone')} *
                    </label>
                    <input
                      type="tel"
                      dir="ltr"
                      placeholder={t('contact.phonePlaceholder')}
                      {...register('phone', {
                        required: 'Phone or WhatsApp number is required',
                      })}
                      className="mt-1.5 w-full rounded-xl border border-[#DFD5C9] bg-white px-4 py-3 text-sm text-[#101E2B] focus:border-[#0167C1] focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700">
                      {t('contact.email')}
                    </label>
                    <input
                      type="email"
                      dir="ltr"
                      placeholder={t('contact.emailPlaceholder')}
                      {...register('email', {
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: 'Enter a valid email address',
                        },
                      })}
                      className="mt-1.5 w-full rounded-xl border border-[#DFD5C9] bg-white px-4 py-3 text-sm text-[#101E2B] focus:border-[#0167C1] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700">
                      {t('contact.company')}
                    </label>
                    <input
                      type="text"
                      placeholder={t('contact.companyPlaceholder')}
                      {...register('companyName')}
                      className="mt-1.5 w-full rounded-xl border border-[#DFD5C9] bg-white px-4 py-3 text-sm text-[#101E2B] focus:border-[#0167C1] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700">
                      {t('contact.service')}
                    </label>
                    <select
                      {...register('service')}
                      className="mt-1.5 w-full rounded-xl border border-[#DFD5C9] bg-white px-4 py-3 text-sm text-[#101E2B] focus:border-[#0167C1] focus:outline-none"
                    >
                      {uniqueServiceOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700">
                      {t('contact.location')}
                    </label>
                    <input
                      type="text"
                      placeholder={t('contact.locationPlaceholder')}
                      {...register('location')}
                      className="mt-1.5 w-full rounded-xl border border-[#DFD5C9] bg-white px-4 py-3 text-sm text-[#101E2B] focus:border-[#0167C1] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label className="block text-xs font-semibold text-stone-700">
                    {t('contact.message')} *
                  </label>
                  <textarea
                    rows={5}
                    placeholder={t('contact.messagePlaceholder')}
                    {...register('message', {
                      required: 'Please describe your inquiry',
                      minLength: { value: 10, message: 'Please write at least 10 characters' },
                    })}
                    className="mt-1.5 w-full rounded-xl border border-[#DFD5C9] bg-white px-4 py-3 text-sm text-[#101E2B] focus:border-[#0167C1] focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>
                  )}
                </div>

                <div className="mt-7">
                  <PillButton type="submit" variant="primary">
                    {t('contact.submit')}
                  </PillButton>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </section>

      <ConfirmModal
        open={Boolean(pendingData)}
        title={t('contact.confirmTitle')}
        message={t('contact.confirmMessage')}
        confirmLabel={t('contact.confirmYes')}
        cancelLabel={t('contact.cancel')}
        variant="primary"
        loading={submitting}
        onConfirm={confirmSubmission}
        onCancel={() => setPendingData(null)}
      />
    </div>
  );
}
