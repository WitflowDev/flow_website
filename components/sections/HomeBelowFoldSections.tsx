'use client';

import type { ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import HomeHowWeWork from '@/components/sections/HomeHowWeWork';
import ProjectsPreview from '@/components/sections/ProjectsPreview';
import HomeFaqSection from '@/components/sections/HomeFaqSection';
import HomeFinalIntro from '@/components/sections/HomeFinalIntro';
import ContactCTA from '@/components/sections/ContactCTA';

interface Props {
  locale: string;
  logos: ReactNode;
}

export default function HomeBelowFoldSections({ locale, logos }: Props) {
  const t = useTranslations('home.finalCta');

  return (
    <>
      <HomeHowWeWork />
      <ProjectsPreview locale={locale} variant="categories" />
      {logos}
      <HomeFaqSection />
      <HomeFinalIntro />
      <ContactCTA submitLabel={t('ctaPrimary')} />
    </>
  );
}
