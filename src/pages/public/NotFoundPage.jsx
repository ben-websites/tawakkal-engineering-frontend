import { useTranslation } from 'react-i18next';
import { PillButton } from '../../components/ui/PillButton';

export function NotFoundPage() {
  const { t } = useTranslation();
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
      <img
        src="/tawakkal-engineering-icon.svg"
        alt="Tawakkal Engineering"
        className="h-14 w-14 opacity-90"
      />
      <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-[#0167C1]">
        404
      </p>
      <h1 className="mt-2 text-3xl font-bold text-[#101E2B] sm:text-4xl">
        {t('common.notFoundTitle')}
      </h1>
      <p className="mt-2.5 max-w-md text-sm text-slate-500">
        {t('common.notFoundDesc')}
      </p>
      <div className="mt-7">
        <PillButton to="/" variant="primary">
          {t('common.backHome')}
        </PillButton>
      </div>
    </div>
  );
}
