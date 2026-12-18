import type { ReactNode } from 'react';
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/routing';

const ALGARVE2030_LOGO_SRC =
  '/images/logos/Barras%20de%20Assinaturas%20Algarve2030_Positivo.svg';

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group inline-flex h-11 w-11 items-center justify-center"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 transition-colors group-hover:border-black group-hover:bg-black group-hover:text-white">
        {children}
      </span>
    </a>
  );
}

export default async function Footer({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'footer' });

  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 pb-24 pt-16 sm:px-6 md:pb-16 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">

          {/* Column 1 - Logo */}
          <div className="flex flex-col items-center md:items-start">
            <Link href="/" className="inline-flex items-center min-h-11 mb-0" aria-label="Flow Productions">
              <Image
                src="/Logotipo/Logo Preto-01.png"
                alt=""
                width={160}
                height={40}
                sizes="160px"
                className="h-10 w-auto"
              />
            </Link>
            <div className="mt-8 flex max-w-full items-center justify-center gap-3 md:justify-start md:gap-4">
              <a
                href="/awards/top5-pme-2025-certificado.pdf"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('top5Award2025Label')}
                className="inline-flex shrink-0 items-center"
              >
                <Image
                  src="/awards/top5-pme-2025-selo.webp"
                  alt={t('top5Award2025Alt')}
                  width={192}
                  height={192}
                  sizes="(max-width: 767px) 80px, 96px"
                  className="h-20 w-auto md:h-24"
                />
              </a>
              <a
                href="/awards/top5-pme-2026-certificado.pdf"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('top5AwardLabel')}
                className="inline-flex shrink-0 items-center"
              >
                <Image
                  src="/awards/top5-pme-2026-selo.webp"
                  alt={t('top5AwardAlt')}
                  width={192}
                  height={192}
                  sizes="(max-width: 767px) 80px, 96px"
                  className="h-20 w-auto md:h-24"
                />
              </a>
            </div>
          </div>

          {/* Column 2 - Address */}
          <div className="space-y-4 text-center md:text-left">
            <p className="font-semibold text-sm">{t('addressLabel')}</p>
            <div className="space-y-4 text-sm text-gray-600 leading-relaxed">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-800 mb-1">
                  {t('addressLisbonLabel')}
                </p>
                <p className="whitespace-pre-line">{t('addressLisbon')}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-800 mb-1">
                  {t('addressFaroLabel')}
                </p>
                <p>{t('address')}</p>
              </div>
            </div>
            <a
              href="/13587_Ficha Webiste.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center min-h-11 w-fit mx-auto md:mx-0 text-xs text-gray-600 hover:text-gray-900 transition-colors"
            >
              {t('fichaDoProjeto')}
            </a>
          </div>

          {/* Column 3 - Email, Phone & Social */}
          <div className="space-y-4 text-center md:text-left">
            <p className="font-semibold text-sm">{t('emailLabel')}</p>
            <a
              href={`mailto:${t('email')}`}
              className="flex items-center min-h-11 w-fit text-sm text-gray-600 hover:text-black transition-colors underline"
            >
              {t('email')}
            </a>
            <a
              href={`tel:${t('phone')}`}
              className="flex items-center min-h-11 w-fit text-sm font-bold text-black hover:text-gray-700 transition-colors"
            >
              {t('phone')}
            </a>

            <div className="flex gap-1 pt-2 justify-center md:justify-start">
              <SocialLink href="https://www.facebook.com/flowproductions.pt" label="Facebook">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </SocialLink>
              <SocialLink href="https://www.instagram.com/flowproductions.pt" label="Instagram">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </SocialLink>
              <SocialLink href="https://www.linkedin.com/company/productions-flow/posts/?feedView=all" label="LinkedIn">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </SocialLink>
              <SocialLink href="https://www.youtube.com/@flowproductions1370" label="YouTube">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </SocialLink>
            </div>
          </div>

        </div>

        {/* Algarve 2030 co-financing signature bars */}
        <div className="mb-8 flex justify-center px-2">
          {/* eslint-disable-next-line @next/next/no-img-element -- wide SVG banner */}
          <img
            src={ALGARVE2030_LOGO_SRC}
            alt={t('algarve2030LogoAlt')}
            width={357}
            height={34}
            className="h-auto w-full max-w-[220px] sm:max-w-[260px] md:max-w-[300px]"
            loading="lazy"
            decoding="async"
          />
        </div>

        {/* Startup recognition + copyright */}
        <div className="border-t border-gray-200 pt-6 space-y-4">
          <p className="text-xs text-gray-600 leading-relaxed text-center md:text-left max-w-4xl mx-auto md:mx-0">
            {t('startupNotice')}
          </p>
          <div className="flex justify-end">
            <p className="text-xs text-gray-600">{t('rights')}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
