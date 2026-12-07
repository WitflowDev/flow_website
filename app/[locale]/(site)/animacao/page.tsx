import type { Metadata } from 'next';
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

const serviceSchema = serviceJsonLd({
  name: 'Animação 2D e Motion Graphics',
  description: 'Criação de animações 2D, 3D e motion graphics para marcas, campanhas institucionais e redes sociais.',
  url: `${SITE_URL}/pt/animacao`,
  serviceType: 'Animation Production',
});

const faqSchema = faqJsonLd([
  {
    question: 'O que é animação 2D e motion graphics?',
    answer: 'Animação 2D é a criação de personagens e cenários em duas dimensões. Motion graphics é a animação de elementos gráficos como texto, logótipos e formas para comunicar mensagens de forma dinâmica e apelativa.',
  },
  {
    question: 'Quanto tempo demora a produção de uma animação?',
    answer: 'O tempo de produção varia consoante a complexidade do projeto. Um vídeo animado de 60 segundos pode demorar entre 2 a 4 semanas, incluindo conceito, storyboard, animação e revisões.',
  },
  {
    question: 'A Flow Productions faz animações para redes sociais?',
    answer: 'Sim. Criamos animações otimizadas para Instagram, TikTok, YouTube e outras plataformas digitais, com formatos adaptados a cada canal.',
  },
]);

const breadcrumbSchema = breadcrumbJsonLd([
  { name: 'Flow Productions', url: `${SITE_URL}/pt` },
  { name: 'Animação', url: `${SITE_URL}/pt/animacao` },
]);

export default async function AnimacaoProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'animacao' });

  return (
    <div className="overflow-x-hidden max-w-full">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbSchema) }} />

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
