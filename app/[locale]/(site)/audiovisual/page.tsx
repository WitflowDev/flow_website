import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { AnimateIn } from '@/components/ui/AnimateIn';
import MultiSlideCarousel from '@/components/sections/MultiSlideCarousel';
import YoutubeHero from '@/components/sections/YoutubeHero';
import ClientLogosCarousel from '@/components/sections/ClientLogosCarousel';
import { getPageMetadata, serviceJsonLd, faqJsonLd, breadcrumbJsonLd, jsonLdScript } from '@/lib/seo';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://flowproductions.pt';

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

const serviceSchema = serviceJsonLd({
  name: 'Produção Audiovisual e Fotografia',
  description: 'Produção de vídeos publicitários, institucionais, promocionais e de eventos, bem como fotografia profissional de produto e eventos.',
  url: `${SITE_URL}/pt/audiovisual`,
  serviceType: 'Audiovisual Production',
});

const faqSchema = faqJsonLd([
  {
    question: 'Que tipos de vídeo a Flow Productions produz?',
    answer: 'Produzimos vídeos publicitários, institucionais, promocionais, de eventos, entrevistas e conteúdos para redes sociais. Tratamos de toda a produção: pré-produção, filmagem e edição final.',
  },
  {
    question: 'A Flow Productions também faz fotografia profissional?',
    answer: 'Sim. Realizamos sessões de fotografia de produto, fotografia corporativa, fotografia de eventos e fotografia de arquitetura e espaços.',
  },
  {
    question: 'Trabalham em todo o Portugal ou apenas no Algarve?',
    answer: 'A nossa base é em Faro, no Algarve, mas realizamos produções em todo o território nacional e no estrangeiro.',
  },
]);

const breadcrumbSchema = breadcrumbJsonLd([
  { name: 'Flow Productions', url: `${SITE_URL}/pt` },
  { name: 'Audiovisual', url: `${SITE_URL}/pt/audiovisual` },
]);

export default async function AudiovisualProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'audiovisual' });

  return (
    <div className="overflow-x-hidden max-w-full">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbSchema) }} />

      <YoutubeHero 
        videoId="GBRdrWdv6L8"
        label={t('label')}
        title={t('title')}
        titleAccent={t('titleAccent')}
        description={t('description')}
      />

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
            {t('photographyTitle')} <span className="text-gray-300">{t('photographyTitleHighlight')}</span>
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
    </div>
  );
}
