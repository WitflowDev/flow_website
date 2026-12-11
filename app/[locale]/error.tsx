'use client';

import { useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';

export default function LocaleError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations('statusPages');

  useEffect(() => {
    console.error('[locale-error]', {
      message: error.message,
      digest: error.digest ?? null,
      stack: error.stack ?? null,
    });
  }, [error]);

  return (
    <div className="min-h-[70vh] bg-white px-4 py-24 flex items-center justify-center">
      <div className="max-w-lg text-center">
        <p className="text-xs uppercase tracking-widest text-gray-500 mb-4">Flow Productions</p>
        <h1 className="text-3xl md:text-4xl font-bold text-black mb-4">{t('errorTitle')}</h1>
        <p className="text-gray-600 leading-relaxed mb-8">{t('errorBody')}</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="px-6 py-2 bg-black text-white rounded-full text-sm font-medium hover:bg-gray-800 transition-colors"
          >
            {t('retry')}
          </button>
          <Link
            href="/"
            className="px-6 py-2 border-2 border-black rounded-full text-sm font-medium hover:bg-black hover:text-white transition-colors"
          >
            {t('backHome')}
          </Link>
        </div>
      </div>
    </div>
  );
}
