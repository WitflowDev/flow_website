import { getTranslations } from 'next-intl/server';

export default async function LocaleLoading() {
  const t = await getTranslations('statusPages');

  return (
    <div className="min-h-[50vh] bg-white px-4 flex items-center justify-center" aria-busy="true">
      <p className="text-xs uppercase tracking-widest text-gray-500">{t('loading')}</p>
    </div>
  );
}
