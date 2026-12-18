import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import GraphicBanner from '@/components/sections/GraphicBanner';
import { AnimateIn } from '@/components/ui/AnimateIn';
import ProjectCarousel from '@/components/sections/ProjectCarousel';
import ClientLogosCarousel from '@/components/sections/ClientLogosCarousel';
import { getCategorySchemaFaqs, getCategoryServiceType } from '@/lib/categoryPageSchemas';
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
  const t = await getTranslations({ locale, namespace: 'marketing' });
  return getPageMetadata(locale, {
    title: t('metaTitle'),
    description: t('metaDescription'),
    path: 'marketing',
    image: `${SITE_URL}/images/hero/marketing-og.jpg`,
  });
}

const redesSociais = [
  { slug: 'dental-hpa',               title: 'DENTAL HPA',               img: '/images/projects/marketing-carousel/sociais-dental-hpa.jpg' },
  { slug: 'albufeira-digital-nomads', title: 'Albufeira Digital Nomads',  img: '/images/projects/marketing-carousel/sociais-albufeira-dn.png' },
  { slug: 'rb-woodfinish',            title: 'RB Woodfinish',             img: '/images/projects/marketing-carousel/sociais-rb-woodfinish.jpg' },
  { slug: 'adm-24',                   title: "ADM 24'",                   img: '/images/projects/marketing-carousel/sociais-adm-24.jpg' },
  { slug: 'nature-soul-food',         title: 'Nature Soul Food',          img: '/images/projects/marketing-carousel/sociais-nature-soul-food.jpg' },
  { slug: 'jardim-aurora',            title: 'Jardim Aurora',             img: '/images/projects/marketing-carousel/sociais-jardim-aurora.jpg' },
];

const contentWriting = [
  { slug: 'dias-medievais-de-castro-marim', title: 'Dias Medievais de Castro Marim', img: '/images/projects/marketing-carousel/content-dias-medievais.webp' },
  { slug: 'mia',                            title: 'MIA',                             img: '/images/projects/marketing-carousel/content-mia.webp' },
  { slug: 'witfy',                          title: 'Witfy',                           img: '/images/projects/marketing-carousel/content-witfy.jpg' },
  { slug: 'pro-am-vilamoura',               title: 'Portugal Invitational 2026 - FOOH', img: '/images/projects/marketing-carousel/content-pro-am-portugal-invitational.png' },
  { slug: 'dom-jose-beach-hotel',           title: 'Dom José Beach Hotel',            img: '/images/projects/marketing-carousel/content-dom-jose.jpg' },
  { slug: 'ria-shopping',                   title: 'Ria Shopping',                    img: '/images/projects/marketing-carousel/content-ria-shopping.jpg' },
];

export default async function MarketingProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'marketing' });
  const pageUrl = `${SITE_URL}/${locale}/marketing`;
  const serviceSchema = serviceJsonLd({
    name: t('metaTitle'),
    description: t('metaDescription'),
    url: pageUrl,
    serviceType: getCategoryServiceType('marketing'),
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
            faqJsonLd(getCategorySchemaFaqs('marketing', locale), `${pageUrl}#faq`),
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
        src="/images/hero/marketing.png"
        alt={t('imageAlt')}
        width={3918}
        height={1750}
        backgroundColor="#5C54A0"
        showOnMobile
      />

      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <AnimateIn>
            <p className="text-xs uppercase tracking-widest text-gray-600 mb-4 text-center">
              {t('pageLabel')}
            </p>
            <h1 className="text-4xl md:text-6xl font-bold mb-12 text-center">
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

      <CitabilityBlock locale={locale} page="marketing" />

      <section className="bg-white pb-4">
        <div className="px-4 pb-2 text-center">
          <AnimateIn>
            <h2 className="text-2xl md:text-3xl font-bold">
              {t('socialMediaTitle')} <span className="text-gray-500">{t('socialMediaTitleHighlight')}</span>
            </h2>
          </AnimateIn>
        </div>
        <ProjectCarousel projects={redesSociais} navigationCategory="marketing-social" />
      </section>

      <section className="bg-gray-50 pb-4">
        <div className="px-4 pt-12 pb-2 text-center">
          <AnimateIn>
            <h2 className="text-2xl md:text-3xl font-bold">
              {t('contentWritingTitle')} <span className="text-gray-500">{t('contentWritingTitleHighlight')}</span>
            </h2>
          </AnimateIn>
        </div>
        <ProjectCarousel projects={contentWriting} navigationCategory="marketing-content" />
      </section>

      <ClientLogosCarousel />
      <RelatedWork locale={locale} topic="marketing" />
    </div>
  );
}
