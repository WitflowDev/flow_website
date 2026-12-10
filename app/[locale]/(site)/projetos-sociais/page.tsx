import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { AnimateIn } from '@/components/ui/AnimateIn';
import ProjectCarousel from '@/components/sections/ProjectCarousel';
import ClientLogosCarousel from '@/components/sections/ClientLogosCarousel';
import { getCategorySchemaFaqs, getCategoryServiceType } from '@/lib/categoryPageSchemas';
import { getPageMetadata, serviceJsonLd, faqJsonLd, breadcrumbJsonLd, jsonLdScript, getSiteUrl } from '@/lib/seo';

const SITE_URL = getSiteUrl();

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'socialProjects' });
  return getPageMetadata(locale, {
    title: t('metaTitle'),
    description: t('metaDescription'),
    path: 'projetos-sociais',
    image: `${SITE_URL}/images/hero/social-projects-og.jpg`,
  });
}

const socialProjects = [
  { slug: 'liga-portuguesa-contra-o-cancro', title: 'Liga Portuguesa Contra o Cancro', img: '/images/projects/social-carousel/liga-portuguesa-contra-o-cancro.jpg' },
  { slug: 'aequum',                          title: 'AeQuum',                          img: '/images/projects/social-carousel/aequum.jpg' },
  { slug: 'hackathon',                       title: 'Hackathon Green',                 img: '/images/projects/social-carousel/hackathon.jpg' },
  { slug: 'social-hackathon',               title: 'Social Hackathon',                img: '/images/projects/social-carousel/social-hackathon.jpg' },
  { slug: 'refood',                          title: 'ReFood',                          img: '/images/projects/social-carousel/refood.jpg' },
];

export default async function ProjetosSociaisPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'socialProjects' });
  const pageUrl = `${SITE_URL}/${locale}/projetos-sociais`;
  const serviceSchema = serviceJsonLd({
    name: t('metaTitle'),
    description: t('metaDescription'),
    url: pageUrl,
    serviceType: getCategoryServiceType('projetos-sociais'),
  });
  const faqSchema = faqJsonLd(getCategorySchemaFaqs('projetos-sociais', locale));
  const breadcrumbSchema = breadcrumbJsonLd([
    { name: 'Flow Productions', url: `${SITE_URL}/${locale}` },
    { name: t('metaTitle'), url: pageUrl },
  ]);

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript([serviceSchema, faqSchema, breadcrumbSchema]) }} />

      {/* Hero - Hidden on mobile */}
      <section className="relative hidden w-full overflow-hidden bg-gray-100 md:block md:h-[clamp(380px,calc(48svh+120px),600px)]">
        <Image
          src="/images/hero/social-projects.png"
          alt={t('imageAlt')}
          fill
          sizes="100vw"
          className="object-cover md:object-[50%_40%]"
          priority
        />
      </section>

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
                  `<p>${t.raw('paragraph3')}</p>`,
                  `<p>${t.raw('paragraph4')}</p>`,
                ].join(''),
              }}
            />
          </AnimateIn>
        </div>
      </section>

      <ProjectCarousel projects={socialProjects} navigationCategory="projetos-sociais" />

      <ClientLogosCarousel />
    </div>
  );
}
