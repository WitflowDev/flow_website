import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import GraphicBanner from '@/components/sections/GraphicBanner';
import { AnimateIn } from '@/components/ui/AnimateIn';
import ProjectCarousel from '@/components/sections/ProjectCarousel';
import ClientLogosCarousel from '@/components/sections/ClientLogosCarousel';
import { getCategorySchemaFaqs, getCategoryServiceType } from '@/lib/categoryPageSchemas';
import { designCarouselProjects } from '@/lib/designCarouselProjects';
import CitabilityBlock from '@/components/aeo/CitabilityBlock';
import { getPageMetadata, serviceJsonLd, faqJsonLd, breadcrumbJsonLd, jsonLdScript, getSiteUrl, webPageJsonLd } from '@/lib/seo';
import RelatedWork from '@/components/sections/RelatedWork';

const SITE_URL = getSiteUrl();

export const revalidate = 300;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'design' });
  return getPageMetadata(locale, {
    title: t('metaTitle'),
    description: t('metaDescription'),
    path: 'design',
    image: `${SITE_URL}/images/hero/design-og.jpg`,
  });
}

export default async function DesignProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'design' });
  const pageUrl = `${SITE_URL}/${locale}/design`;
  const serviceSchema = serviceJsonLd({
    name: t('metaTitle'),
    description: t('metaDescription'),
    url: pageUrl,
    serviceType: getCategoryServiceType('design'),
  });
  const breadcrumbSchema = breadcrumbJsonLd([
    { name: 'Flow Productions', url: `${SITE_URL}/${locale}` },
    { name: t('metaTitle'), url: pageUrl },
  ]);

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript([
            serviceSchema,
            faqJsonLd(getCategorySchemaFaqs('design', locale), `${pageUrl}#faq`),
            breadcrumbSchema,
            webPageJsonLd({
              name: t('title'),
              description: t('metaDescription'),
              url: pageUrl,
              locale,
            }),
          ]),
        }}
      />

      <GraphicBanner
        src="/images/hero/design.png"
        alt={t('imageAlt')}
        width={3918}
        height={1750}
        backgroundColor="#5C54A0"
        showOnMobile
      />

      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <AnimateIn priority>
            <p className="text-xs uppercase tracking-widest text-gray-600 mb-4 text-center">
              {t('label')}
            </p>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-8 md:mb-12 text-center">
              {t('title')} <span className="text-gray-500">{t('titleHighlight')}</span>
            </h1>
          </AnimateIn>
          <AnimateIn delay={0.2}>
            <div
              className="space-y-6 text-gray-700 leading-relaxed text-center md:text-left"
              dangerouslySetInnerHTML={{
                __html: [
                  `<p>${t.raw('paragraph1')}</p>`,
                  `<p>${t.raw('paragraph2')}</p>`,
                ].join(''),
              }}
            />
          </AnimateIn>
        </div>
      </section>

      <CitabilityBlock locale={locale} page="design" />

      <ProjectCarousel projects={designCarouselProjects} navigationCategory="design" />

      <ClientLogosCarousel />
      <RelatedWork locale={locale} topic="design" />
    </div>
  );
}
