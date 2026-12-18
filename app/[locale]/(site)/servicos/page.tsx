import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import { createClient } from '@/lib/supabase/server';
import ServicesGrid from '@/components/sections/ServicesGrid';
import ClientLogosCarousel from '@/components/sections/ClientLogosCarousel';
import DesktopHeroVideo from '@/components/sections/DesktopHeroVideo';
import { AnimateIn } from '@/components/ui/AnimateIn';
import CitabilityBlock from '@/components/aeo/CitabilityBlock';
import { getPageMetadata, breadcrumbJsonLd, jsonLdScript, getSiteUrl, webPageJsonLd } from '@/lib/seo';

const SITE_URL = getSiteUrl();

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'services' });

  return getPageMetadata(locale, {
    title: t('metaTitle'),
    description: t('metaDescription'),
    path: 'servicos',
    keywords: ['serviços criativos', 'design', 'marketing digital', 'audiovisual', 'animação', 'branding', 'flow productions serviços'],
  });
}

interface Service {
  id: string;
  key: string;
  title: Record<string, string>;
  order: number;
  service_items: Array<{
    id: string;
    label: Record<string, string>;
    order: number;
  }>;
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'services' });
  const supabase = await createClient();
  const breadcrumbSchema = breadcrumbJsonLd([
    { name: 'Flow Productions', url: `${SITE_URL}/${locale}` },
    { name: t('metaTitle'), url: `${SITE_URL}/${locale}/servicos` },
  ]);

  let servicesData: Service[] = [];

  // Only fetch if Supabase is configured
  if (supabase) {
    try {
      const { data: services, error } = await supabase
        .from('services')
        .select(`
          *,
          service_items (*)
        `)
        .order('order', { ascending: true });

      if (services && !error) {
        servicesData = services;
      } else if (error) {
        console.error('Error fetching services:', error);
      }
    } catch (error) {
      console.error('Error fetching services:', error);
    }
  }

  return (
    <div className="bg-white">
      <link
        rel="preload"
        as="image"
        href="/images/hero/services-poster.webp"
        fetchPriority="high"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript([
            breadcrumbSchema,
            webPageJsonLd({
              name: t('title'),
              description: t('intro'),
              url: `${SITE_URL}/${locale}/servicos`,
              locale,
            }),
          ]),
        }}
      />
      <DesktopHeroVideo src="/videos/hero/services.mp4" poster="/images/hero/services-poster.webp" />

      {/* Content Section */}
      <section className="bg-white px-4 pb-16 pt-6">
        <div className="max-w-7xl mx-auto">
          <AnimateIn>
            <p className="text-sm uppercase tracking-wider text-center mb-4">
              {t('pageLabel')}
            </p>
            <h1 className="text-4xl md:text-6xl font-bold text-center mb-6">
              {t('title')}
            </h1>
            <p className="text-lg text-gray-700 text-center max-w-3xl mx-auto mb-10">
              {t('intro')}
            </p>
          </AnimateIn>
        </div>
      </section>
      <CitabilityBlock locale={locale} page="servicos" />
      <section className="bg-white px-4 pb-16">
        <div className="max-w-7xl mx-auto">
          <AnimateIn>
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
              {t('whatWeOffer')}
            </h2>
          </AnimateIn>

          <ServicesGrid services={servicesData} locale={locale} />
        </div>
      </section>

      <ClientLogosCarousel />
    </div>
  );
}
