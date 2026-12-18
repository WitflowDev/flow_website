import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { AnimateIn } from '@/components/ui/AnimateIn';
import MultiSlideCarousel from '@/components/sections/MultiSlideCarousel';
import YoutubeHero from '@/components/sections/YoutubeHero';
import ClientLogosCarousel from '@/components/sections/ClientLogosCarousel';
import { getCategorySchemaFaqs, getCategoryServiceType } from '@/lib/categoryPageSchemas';
import CitabilityBlock from '@/components/aeo/CitabilityBlock';
import { getPageMetadata, serviceJsonLd, faqJsonLd, breadcrumbJsonLd, jsonLdScript, getSiteUrl, videoObjectJsonLd, webPageJsonLd } from '@/lib/seo';
import RelatedWork from '@/components/sections/RelatedWork';

const SITE_URL = getSiteUrl();
const SHOWREEL_PUBLISHED_ON = '2026-02-24';
const SHOWREEL_VIDEO_ID = 'GBRdrWdv6L8';

export const revalidate = 300;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'audiovisual' });
  return getPageMetadata(locale, {
    title: t('metaTitle'),
    description: t('metaDescription'),
    path: 'audiovisual',
    image: `${SITE_URL}/images/hero/audiovisual-og.jpg`,
  });
}

const videosPromocionais = [
  { slug: 'witfy',                    title: 'Witfy',                    img: '/images/projects/audiovisual-carousel/witfy.jpg' },
  { slug: 'details-old-course-vilamoura', title: 'Vilamoura Pro-Am - GreenKeeping', img: '/images/projects/audiovisual-carousel/pro-am.jpeg' },
  { slug: 'pro-am-vilamoura',         title: 'Portugal Invitational 2026 - FOOH', img: '/images/projects/audiovisual-carousel/pro-am-portugal-invitational.png' },
  { slug: 'portugal-golf',            title: 'Open de Portugal 2026',     img: '/images/projects/audiovisual-carousel/portugal-golf.jpg' },
  { slug: 'chef-shirley-alves',       title: 'As Casas + A Ver Tavira - Chef Shirley Alves', img: '/images/projects/audiovisual-carousel/chef-shirley-alves.jpg' },
  { slug: 'clds-olhao-social',        title: 'CLDS 5.0 Olhão Social - Estudar com novas tecnologias', img: '/images/projects/audiovisual-carousel/clds-olhao-social.jpg' },
  { slug: 'dom-jose-beach-hotel',     title: 'Dom José Beach Hotel',     img: '/images/projects/audiovisual-carousel/dom-jose.jpg' },
  { slug: 'designer-outlet-algarve',  title: 'Designer Outlet Algarve',  img: '/images/projects/audiovisual-carousel/designer-outlet.jpg' },
  { slug: 'ibc-security',             title: 'IBC Security',             img: '/images/projects/audiovisual-carousel/ibc-security.jpg' },
  { slug: 'indasa',                   title: 'Indasa',                   img: '/images/projects/audiovisual-carousel/indasa.jpg' },
  { slug: 'dias-medievais-de-castro-marim', title: 'Dias Medievais de Castro Marim', img: '/images/projects/marketing-carousel/content-dias-medievais.webp' },
  { slug: 'rocamar-beach-hotel',      title: 'Rocamar Beach Hotel',      img: '/images/projects/audiovisual-carousel/rocamar.png' },
  { slug: 'odyssea',                  title: 'Odyssea',                  img: '/images/projects/audiovisual-carousel/odyssea.jpg' },
  { slug: 'the-originals',            title: 'The Originals',            img: '/images/projects/audiovisual-carousel/the-originals.jpg' },
  { slug: 'ria-shopping',             title: 'Ria Shopping',             img: '/images/projects/audiovisual-carousel/ria-shopping.jpg' },
  { slug: 'albufeira-digital-nomads', title: 'Albufeira Digital Nomads', img: '/images/projects/audiovisual-carousel/albufeira-dn.jpg' },
  { slug: 'parque-mineiro-aljustrel', title: 'Parque Mineiro Aljustrel', img: '/images/projects/audiovisual-carousel/aljustrel.webp' },
  { slug: 'fujifilm',                 title: 'Fujifilm',                 img: '/images/projects/audiovisual-carousel/fujifilm.jpg' },
  { slug: 'algarseafood',             title: 'Algarseafood',             img: '/images/projects/audiovisual-carousel/algarseafood.webp' },
];

const fotografias = [
  { slug: 'audiovisual', title: 'Fotografia', img: '/images/projects/audiovisual-carousel/foto-1.webp' },
  { slug: 'audiovisual', title: 'Fotografia', img: '/images/projects/audiovisual-carousel/foto-2.webp' },
  { slug: 'audiovisual', title: 'Fotografia', img: '/images/projects/audiovisual-carousel/foto-3.webp' },
  { slug: 'audiovisual', title: 'Fotografia', img: '/images/projects/audiovisual-carousel/foto-4.webp' },
  { slug: 'audiovisual', title: 'Fotografia', img: '/images/projects/audiovisual-carousel/foto-5.webp' },
  { slug: 'audiovisual', title: 'Fotografia', img: '/images/projects/audiovisual-carousel/foto-6.webp' },
];

export default async function AudiovisualProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'audiovisual' });
  const pageUrl = `${SITE_URL}/${locale}/audiovisual`;
  const serviceSchema = serviceJsonLd({
    name: t('metaTitle'),
    description: t('metaDescription'),
    url: pageUrl,
    serviceType: getCategoryServiceType('audiovisual'),
  });
  const faqSchema = faqJsonLd(getCategorySchemaFaqs('audiovisual', locale), `${pageUrl}#faq`);
  const breadcrumbSchema = breadcrumbJsonLd([
    { name: 'Flow Productions', url: `${SITE_URL}/${locale}` },
    { name: t('metaTitle'), url: pageUrl },
  ]);
  const showreel = t('showreel');
  const videoSchema = videoObjectJsonLd({
    name: t('metaTitle'),
    description: showreel,
    videoId: SHOWREEL_VIDEO_ID,
    uploadDate: SHOWREEL_PUBLISHED_ON,
    pageUrl,
  });

  return (
    <div className="overflow-x-clip max-w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript([
            serviceSchema,
            faqSchema,
            breadcrumbSchema,
            videoSchema,
            webPageJsonLd({
              name: t('title'),
              description: t('description'),
              url: pageUrl,
              locale,
            }),
          ]),
        }}
      />

      <YoutubeHero 
        videoId={SHOWREEL_VIDEO_ID}
        label={t('label')}
        title={t('title')}
        titleAccent={t('titleAccent')}
        description={t('description')}
      />

      <CitabilityBlock locale={locale} page="audiovisual" />

      <section className="bg-white px-4 py-12 md:py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-4 text-2xl font-bold text-black md:text-3xl">{t('showreelTitle')}</h2>
          <p className="text-base leading-relaxed text-gray-700 md:text-lg">{showreel}</p>
        </div>
      </section>

      <MultiSlideCarousel
        projects={videosPromocionais}
        title={t('carouselTitle')}
        dark={true}
        fadeTo="gray-50"
        navigationCategory="audiovisual"
      />

      <section className="bg-gray-50 py-16 px-4 md:px-12">
        <AnimateIn>
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">
            {t('photographyTitle')} <span className="text-gray-500">{t('photographyTitleHighlight')}</span>
          </h2>
        </AnimateIn>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-6xl mx-auto">
          {fotografias.slice(0, 6).map((p, i) => (
            <div key={i} className="overflow-hidden bg-gray-200 relative aspect-square">
              <Image
                src={p.img}
                alt={p.title}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </section>

      <ClientLogosCarousel />
      <RelatedWork locale={locale} topic="audiovisual" />
    </div>
  );
}
