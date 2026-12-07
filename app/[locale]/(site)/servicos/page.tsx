import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import { createClient } from '@/lib/supabase/server';
import ServicesGrid from '@/components/sections/ServicesGrid';
import ClientLogosCarousel from '@/components/sections/ClientLogosCarousel';
import { AnimateIn } from '@/components/ui/AnimateIn';
import { getPageMetadata, breadcrumbJsonLd, jsonLdScript } from '@/lib/seo';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://flowproductions.pt';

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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbSchema) }} />
      {/* Hero Video Section - Hidden on mobile */}
      <section className="hidden md:block relative w-full overflow-hidden bg-gray-900">
        <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src="/videos/hero/services.mp4" type="video/mp4" />
          </video>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <AnimateIn>
            <p className="text-sm uppercase tracking-wider text-center mb-4">
              {t('pageLabel')}
            </p>
            <h1 className="text-4xl md:text-6xl font-bold text-center mb-6">
              {t('title')}
            </h1>
            <p className="text-lg text-gray-700 text-center max-w-3xl mx-auto mb-16">
              {t('intro')}
            </p>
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
