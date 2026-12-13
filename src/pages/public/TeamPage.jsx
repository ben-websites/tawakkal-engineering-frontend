import { useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight, Mail, Phone, X } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { PageHero, Reveal } from '../../components/ui/MotionPrimitives';
import { PillButton } from '../../components/ui/PillButton';
import { getLocalized } from '../../utils/localize';
import { usePageSeo } from '../../utils/seo';

export function TeamPage() {
  const { t, i18n } = useTranslation();
  const { team, company } = useSite();
  const lang = i18n.language;

  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedMember, setSelectedMember] = useState(null);

  usePageSeo({
    title: t('nav.team'),
    description: t('team.subtitle'),
  });

  const ownerName = getLocalized(company?.ownerName, lang, 'Shakir Nawaz');

  return (
    <div className="bg-[#F6F1EB]">
      <PageHero
        eyebrow={t('team.eyebrow')}
        titlePrimary={t('team.titlePrimary')}
        titleAccent={t('team.titleAccent')}
        subtitle={t('team.subtitle')}
        backgroundImage="https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797188809/tawakkal-engineering/site/technical-calibration.jpg"
        breadcrumbs={[
          { label: t('nav.home'), to: '/' },
          { label: t('nav.team') },
        ]}
        actions={
          <div className="flex flex-wrap gap-3">
            <PillButton to="/owner" variant="glass" size="sm">
              {lang === 'ur' ? `بانی: ${ownerName}` : `Owner Profile: ${ownerName}`}
            </PillButton>
            <PillButton to="/contact" variant="primary" size="sm">
              {t('nav.contactUs')}
            </PillButton>
          </div>
        }
      />

      {/* Founder Highlight Banner */}
      <section className="mx-auto max-w-7xl px-5 pt-16 sm:px-8">
        <Reveal>
          <div className="grid items-center gap-8 rounded-3xl border border-[#DFD5C9] bg-[#FBF8F4] p-7 shadow-sm sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <div className="aspect-square overflow-hidden rounded-2xl bg-[#141210]">
                {company?.ownerPhoto ? (
                  <img
                    src={company.ownerPhoto}
                    alt={ownerName}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FBF8F4] p-3">
                      <img src="/tawakkal-engineering-icon.svg" alt="" className="h-full w-full" />
                    </div>
                    <p className="mt-4 text-base font-bold text-white">{ownerName}</p>
                    <p className="text-[11px] text-sky-300">Tawakkal Engineering</p>
                  </div>
                )}
              </div>
            </div>
            <div className="lg:col-span-9">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#6E4F37]">
                {lang === 'ur' ? 'ایگزیکٹو قیادت' : 'Founder & Executive Leadership'}
              </span>
              <h2 className="mt-2 text-2xl font-bold text-[#101E2B] sm:text-3xl">
                {ownerName}
              </h2>
              <p className="mt-1 text-sm font-semibold text-[#0167C1]">
                {getLocalized(company?.ownerRole, lang)}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-stone-600">
                {getLocalized(company?.ownerBio, lang, getLocalized(company?.ownerMessage, lang))}
              </p>
              <div className="mt-6">
                <PillButton to="/owner" variant="outline" size="sm">
                  {lang === 'ur' ? 'مکمل پروفائل دیکھیں' : 'View Detailed Owner Profile'}
                </PillButton>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Interactive Architectural Roster */}
      <section className="mx-auto max-w-7xl px-5 py-16 pb-24 sm:px-8">
        <div className="divide-y divide-[#DFD5C9] border-y border-[#DFD5C9]">
          {team.map((member, idx) => {
            const isActive = activeIdx === idx;
            const isFounder =
              member.order === 1 ||
              (member.name?.en || '').toLowerCase().includes('shakir');
            return (
              <Reveal key={member.id || idx} delay={idx * 0.05}>
                <div
                  onMouseEnter={() => setActiveIdx(idx)}
                  className="group grid items-center gap-6 py-8 md:grid-cols-12"
                >
                  <div className="md:col-span-2">
                    <div
                      className={`h-20 w-20 overflow-hidden rounded-2xl border border-[#DFD5C9] bg-[#FBF8F4] transition-all duration-300 ${
                        isActive ? 'scale-100 shadow-md' : 'opacity-80 group-hover:opacity-100'
                      }`}
                    >
                      {member.photoUrl ? (
                        <img
                          src={member.photoUrl}
                          alt={getLocalized(member.name, lang)}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center p-4">
                          <img
                            src="/tawakkal-engineering-icon.svg"
                            alt=""
                            className="h-full w-full object-contain"
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="md:col-span-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#6E4F37]">
                      {member.department || 'Engineering'}
                    </span>
                    <h3 className="mt-1 text-xl font-bold text-[#101E2B]">
                      {getLocalized(member.name, lang)}
                    </h3>
                  </div>

                  <div className="md:col-span-5">
                    <p className="text-sm font-semibold text-[#0167C1]">
                      {getLocalized(member.role, lang)}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
                      {getLocalized(member.bio, lang)}
                    </p>
                  </div>

                  <div className="md:col-span-2 md:text-end">
                    {isFounder ? (
                      <Link
                        to="/owner"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0167C1] underline underline-offset-4 transition hover:text-[#6E4F37]"
                      >
                        <span>{t('home.viewProfile')}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedMember(member)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#101E2B] underline underline-offset-4 transition hover:text-[#0167C1]"
                      >
                        <span>{t('home.viewProfile')}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Member Profile Modal */}
      {selectedMember && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#091622]/60 p-4 backdrop-blur-xs"
          onClick={() => setSelectedMember(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl border border-[#DFD5C9] bg-[#FBF8F4] p-7 shadow-2xl animate-soft-fade"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 overflow-hidden rounded-2xl border border-[#DFD5C9] bg-white">
                  {selectedMember.photoUrl ? (
                    <img
                      src={selectedMember.photoUrl}
                      alt={getLocalized(selectedMember.name, lang)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center p-3">
                      <img src="/tawakkal-engineering-icon.svg" alt="" className="h-full w-full" />
                    </div>
                  )}
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#6E4F37]">
                    {selectedMember.department || 'Engineering'}
                  </span>
                  <h3 className="text-xl font-bold text-[#101E2B]">
                    {getLocalized(selectedMember.name, lang)}
                  </h3>
                  <p className="text-xs font-semibold text-[#0167C1]">
                    {getLocalized(selectedMember.role, lang)}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                className="rounded-lg p-1.5 text-stone-400 hover:bg-[#EDE5DC] hover:text-stone-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-stone-700">
              {getLocalized(selectedMember.bio, lang)}
            </p>

            {(selectedMember.email || selectedMember.phone) && (
              <div className="mt-6 flex flex-wrap gap-4 border-t border-[#E7DED3] pt-5 text-xs text-stone-600">
                {selectedMember.email && (
                  <a
                    href={`mailto:${selectedMember.email}`}
                    dir="ltr"
                    className="inline-flex items-center gap-1.5 hover:text-[#0167C1]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    {selectedMember.email}
                  </a>
                )}
                {selectedMember.phone && (
                  <a
                    href={`tel:${selectedMember.phone}`}
                    dir="ltr"
                    className="inline-flex items-center gap-1.5 hover:text-[#0167C1]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    {selectedMember.phone}
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
