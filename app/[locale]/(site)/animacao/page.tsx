import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import MultiSlideCarousel from '@/components/sections/MultiSlideCarousel';
import YoutubeHero from '@/components/sections/YoutubeHero';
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
  const t = await getTranslations({ locale, namespace: 'animacao' });
  return getPageMetadata(locale, {
    title: t('metaTitle'),
    description: t('metaDescription'),
    path: 'animacao',
    image: `${SITE_URL}/images/hero/animacao-og.jpg`,
  });
}

const animacoesPromocionais = [
  { slug: 'witfy-animation',       title: 'Witfy Animation',      img: '/images/projects/animacao-carousel/witfy-animation.png' },
  { slug: 'ultima-gota',           title: 'Última Gota',          img: '/images/projects/animacao-carousel/ultima-gota.webp' },
  { slug: 'likewise',              title: 'Likewise',             img: '/images/projects/animacao-carousel/likewise.jpg' },
  { slug: 'medwater',              title: 'Medwater',             img: '/images/projects/animacao-carousel/medwater.webp' },
  { slug: 'one-select-properties', title: 'One Select Properties',img: '/images/projects/animacao-carousel/one-select.jpg' },
  { slug: 'mia',                   title: 'MIA',                  img: '/images/projects/animacao-carousel/mia.webp' },
  { slug: 'barturs',               title: 'Barturs',              img: '/images/projects/animacao-carousel/barturs.png' },
  { slug: 'lets-communicate',      title: "Let's Communicate",    img: '/images/projects/animacao-carousel/lets-communicate.jpg' },
  { slug: 'kipt',                  title: 'KIPT',                 img: '/images/projects/animacao-carousel/kipt.webp' },
  { slug: 'emjogo',                title: 'EmJogo',               img: '/images/projects/animacao-carousel/emjogo.webp' },
  { slug: 'travel-tech-partners',  title: 'Travel Tech Partners', img: '/images/projects/animacao-carousel/travel-tech-partners.webp' },
  { slug: 'toma-la-da-ca',         title: 'Toma lá, dá cá',      img: '/images/projects/animacao-carousel/toma-la-da-ca.webp' },
];

export default async function AnimacaoProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'animacao' });
  const pageUrl = `${SITE_URL}/${locale}/animacao`;
  const serviceSchema = serviceJsonLd({
    name: t('metaTitle'),
    description: t('metaDescription'),
    url: pageUrl,
    serviceType: getCategoryServiceType('animacao'),
  });
  const faqSchema = faqJsonLd(getCategorySchemaFaqs('animacao', locale));
  const breadcrumbSchema = breadcrumbJsonLd([
    { name: 'Flow Productions', url: `${SITE_URL}/${locale}` },
    { name: t('metaTitle'), url: pageUrl },
  ]);

  return (
    <div className="overflow-x-clip max-w-full">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript([serviceSchema, faqSchema, breadcrumbSchema]) }} />

      <YoutubeHero 
        videoId="QEThcEBF8kY"
        label={t('label')}
        title={t('title')}
        titleAccent={t('titleAccent')}
        description={t('description')}
      />

      <MultiSlideCarousel
        projects={animacoesPromocionais}
        title={t('carouselTitle')}
        dark={true}
        navigationCategory="animacao"
      />

      <ClientLogosCarousel />
    </div>
  );
}
