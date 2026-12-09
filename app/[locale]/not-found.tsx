import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/routing';

export default async function LocaleNotFound() {
  const t = await getTranslations('statusPages');

  return (
    <div className="min-h-[70vh] bg-white px-4 py-24 flex items-center justify-center">
      <div className="max-w-lg text-center">
        <p className="text-xs uppercase tracking-widest text-gray-500 mb-4">Flow Productions</p>
        <h1 className="text-3xl md:text-4xl font-bold text-black mb-4">{t('notFoundTitle')}</h1>
        <p className="text-gray-600 leading-relaxed mb-8">{t('notFoundBody')}</p>
        <Link
          href="/"
          className="inline-block px-6 py-2 border-2 border-black rounded-full text-sm font-medium hover:bg-black hover:text-white transition-colors"
        >
          {t('backHome')}
        </Link>
      </div>
    </div>
  );
}
