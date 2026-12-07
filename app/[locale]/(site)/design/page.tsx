import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { AnimateIn } from '@/components/ui/AnimateIn';
import ProjectCarousel from '@/components/sections/ProjectCarousel';
import ClientLogosCarousel from '@/components/sections/ClientLogosCarousel';
import { designCarouselProjects } from '@/lib/designCarouselProjects';
import { getPageMetadata, serviceJsonLd, faqJsonLd, breadcrumbJsonLd, jsonLdScript } from '@/lib/seo';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://flowproductions.pt';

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

const serviceSchema = serviceJsonLd({
  name: 'Design Gráfico e Identidade Visual',
  description: 'Criação de identidades visuais, logótipos, materiais gráficos e websites para marcas com consistência e impacto.',
  url: `${SITE_URL}/pt/design`,
  serviceType: 'Graphic Design',
});

const faqSchema = faqJsonLd([
  {
    question: 'O que inclui um projeto de identidade visual?',
    answer: 'Um projeto de identidade visual inclui a criação do logótipo, definição da paleta de cores, tipografia, padrões gráficos e manual de marca. O objetivo é garantir consistência em todos os pontos de contacto da marca.',
  },
  {
    question: 'A Flow Productions cria websites?',
    answer: 'Sim. Desenvolvemos websites modernos e responsivos para empresas e marcas, com foco em experiência do utilizador, performance e identidade visual.',
  },
  {
    question: 'Quanto custa criar um logótipo com a Flow Productions?',
    answer: 'O custo varia consoante o âmbito do projeto. Contacte-nos para um orçamento personalizado em info@flowproductions.pt.',
  },
]);

const breadcrumbSchema = breadcrumbJsonLd([
  { name: 'Flow Productions', url: `${SITE_URL}/pt` },
  { name: 'Design', url: `${SITE_URL}/pt/design` },
]);

export default async function DesignProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'design' });

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbSchema) }} />

      {/* Hero - Hidden on mobile */}
      <section className="hidden md:block relative w-full overflow-hidden bg-gray-100">
        <Image
          src="/images/hero/design.png"
          alt={t('imageAlt')}
          width={1920}
          height={600}
          sizes="100vw"
          className="w-full h-auto"
          priority
        />
      </section>

      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <AnimateIn priority>
            <p className="text-xs uppercase tracking-widest text-gray-600 mb-4 text-center">
              {t('label')}
            </p>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-8 md:mb-12 text-center">
              {t('title')} <span className="text-gray-300">{t('titleHighlight')}</span>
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

      <ProjectCarousel projects={designCarouselProjects} navigationCategory="design" />

      <ClientLogosCarousel />
    </div>
  );
}
