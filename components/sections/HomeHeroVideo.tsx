'use client';

import { useTranslations } from 'next-intl';
import ScrollNavButton from '@/components/ui/ScrollNavButton';
import DesktopHeroVideo from '@/components/sections/DesktopHeroVideo';

const primaryBtnClass =
  'inline-flex items-center justify-center px-8 py-3 bg-[#5b54a0] text-white rounded-full hover:bg-[#4a4480] transition-colors font-medium';
const secondaryBtnClass =
  'inline-flex items-center justify-center px-8 py-3 border-2 border-[#5b54a0] text-[#5b54a0] rounded-full hover:bg-[#5b54a0] hover:text-white transition-colors font-medium';

export default function HomeHeroVideo() {
  const t = useTranslations('home.hero');

  return (
    <>
      <DesktopHeroVideo src="/videos/hero/home.mp4" poster="/images/hero/home-poster.webp" />

      <section className="bg-white px-4 pb-16 pt-4 md:pb-20">
        <div className="max-w-4xl mx-auto text-center">
          <p className="mb-3 text-xs uppercase tracking-widest text-gray-600">{t('label')}</p>
          <h1 className="mb-4 text-3xl font-bold leading-tight text-black sm:text-4xl md:text-5xl lg:text-6xl">
            {t('title')}
          </h1>
          <p className="text-gray-700 text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
            {t('description')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center">
            <ScrollNavButton href="/martech#diagnostico" center className={primaryBtnClass}>
              {t('ctaPrimary')}
            </ScrollNavButton>
            <ScrollNavButton href="/martech#services" center={false} className={secondaryBtnClass}>
              {t('ctaSecondary')}
            </ScrollNavButton>
          </div>
        </div>
      </section>
    </>
  );
}
