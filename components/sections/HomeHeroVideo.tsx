'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import ScrollNavButton from '@/components/ui/ScrollNavButton';
import DesktopHeroVideo from '@/components/sections/DesktopHeroVideo';
import { Link } from '@/i18n/routing';
import { CLIENT_LOGOS } from '@/lib/clientLogos';

const TRUST_LOGO_SLUGS = ['fujifilm', 'ualg', 'vilamoura', 'indasa', 'greencolab', 'ccdr'] as const;
const trustLogos = TRUST_LOGO_SLUGS.flatMap((slug) => {
  const logo = CLIENT_LOGOS.find((item) => item.slug === slug);
  return logo ? [logo] : [];
});

const primaryBtnClass =
  'inline-flex min-h-11 items-center justify-center rounded-full bg-[#5b54a0] px-8 py-3 font-medium text-white transition-colors hover:bg-[#4a4480]';
const secondaryBtnClass =
  'inline-flex min-h-11 items-center justify-center rounded-full border-2 border-[#5b54a0] px-8 py-3 font-medium text-[#5b54a0] transition-colors hover:bg-[#5b54a0] hover:text-white';

export default function HomeHeroVideo() {
  const t = useTranslations('home.hero');

  return (
    <>
      <DesktopHeroVideo src="/videos/hero/home.mp4" poster="/images/hero/home-poster.webp" compact />

      <section className="bg-white px-4 pb-6 pt-2 md:pb-4 md:pt-1">
        <div className="max-w-4xl mx-auto text-center">
          <p className="mb-2 text-xs uppercase tracking-widest text-gray-600">{t('label')}</p>
          <h1 className="mb-3 text-3xl font-bold leading-tight text-black sm:text-4xl md:text-4xl lg:text-5xl">
            {t('title')}
          </h1>
          <p className="mx-auto max-w-3xl text-base leading-relaxed text-gray-700 md:text-[1.05rem] md:leading-snug">
            {t('description')}
          </p>
          <div className="mt-5 flex flex-col justify-center gap-3 pr-16 sm:flex-row md:pr-0">
            <ScrollNavButton href="/martech#diagnostico" center className={primaryBtnClass}>
              {t('ctaPrimary')}
            </ScrollNavButton>
            <ScrollNavButton href="/martech#services" center={false} className={secondaryBtnClass}>
              {t('ctaSecondary')}
            </ScrollNavButton>
          </div>
          <Link
            href="/projetos"
            className="mt-6 block border-t border-gray-100 pt-4 pr-16 text-gray-600 transition-colors hover:text-black md:pr-0"
          >
            <p className="text-xs tracking-wide">{t('trust')}</p>
            <ul className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              {trustLogos.map((logo) => (
                <li key={logo.slug} className="relative h-8 w-[4.5rem]">
                  <Image
                    src={logo.src}
                    alt={logo.name}
                    fill
                    sizes="72px"
                    loading="lazy"
                    className="object-contain opacity-80"
                  />
                </li>
              ))}
            </ul>
          </Link>
        </div>
      </section>
    </>
  );
}
