'use client';

import { useEffect, useState } from 'react';
import { Poppins } from 'next/font/google';
import './globals.css';

const poppins = Poppins({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
});

const copy = {
  pt: {
    title: 'Não foi possível carregar esta página',
    body: 'Ocorreu um erro ao obter os dados. Podes tentar outra vez.',
    retry: 'Tentar novamente',
  },
  en: {
    title: 'This page could not be loaded',
    body: 'Something went wrong while fetching the data. You can try again.',
    retry: 'Try again',
  },
  fr: {
    title: 'Impossible de charger cette page',
    body: 'Une erreur s’est produite lors du chargement des données. Vous pouvez réessayer.',
    retry: 'Réessayer',
  },
} as const;

type StatusLocale = keyof typeof copy;

function localeFromPath(pathname: string): StatusLocale {
  const segment = pathname.split('/').filter(Boolean)[0];
  if (segment === 'en' || segment === 'fr' || segment === 'pt') return segment;
  return 'pt';
}

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const [locale, setLocale] = useState<StatusLocale>('pt');

  useEffect(() => {
    setLocale(localeFromPath(window.location.pathname));
    console.error('[global-error]', { message: error.message, digest: error.digest ?? null });
  }, [error]);

  const text = copy[locale];

  return (
    <html lang={locale}>
      <body className={`${poppins.className} antialiased bg-white text-black`}>
        <div className="min-h-screen px-4 flex items-center justify-center">
          <div className="max-w-lg text-center">
            <p className="text-xs uppercase tracking-widest text-gray-500 mb-4">Flow Productions</p>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">{text.title}</h1>
            <p className="text-gray-600 leading-relaxed mb-8">{text.body}</p>
            <button
              type="button"
              onClick={reset}
              className="px-6 py-2 bg-black text-white rounded-full text-sm font-medium hover:bg-gray-800 transition-colors"
            >
              {text.retry}
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
