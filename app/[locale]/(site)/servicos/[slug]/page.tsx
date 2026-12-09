import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { getPageMetadata, breadcrumbJsonLd, faqJsonLd, serviceJsonLd, jsonLdScript, getSiteUrl } from '@/lib/seo';
import MartechServiceHero from '@/components/martech/MartechServiceHero';
import MartechSection from '@/components/martech/MartechSection';
import MartechContentList from '@/components/martech/MartechContentList';
import MartechDiagnosticCta from '@/components/martech/MartechDiagnosticCta';
import MartechFaqSection from '@/components/martech/MartechFaqSection';
import ScrollToDiagnostic from '@/components/martech/ScrollToDiagnostic';
import ServiceSlugAiTool from '@/components/services/ServiceSlugAiTool';
import { isServicePageSlug, SERVICE_PAGE_SLUGS } from '@/lib/serviceItemRoutes';
import { getServicosAiSectionIdForSlug, servicePagesByLocale } from '@/lib/servicePagesMessages';
import { getServiceSlugDiagnostic } from '@/lib/serviceSlugDiagnostics/registry';
import RelatedWork from '@/components/sections/RelatedWork';

export const revalidate = 300;

const LOCALES = ['pt', 'en', 'fr'] as const;
type AppLocale = (typeof LOCALES)[number];

function isAppLocale(s: string): s is AppLocale {
  return (LOCALES as readonly string[]).includes(s);
}

const SITE_URL = getSiteUrl();

export function generateStaticParams() {
  return SERVICE_PAGE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isServicePageSlug(slug) || !isAppLocale(locale)) {
    return {};
  }
  const page = servicePagesByLocale[locale][slug];

  return getPageMetadata(locale, {
    title: page.metaTitle,
    description: page.metaDescription,
    path: `servicos/${slug}`,
    keywords: [
      ...page.seoKeywords,
      slug.replace(/-/g, ' '),
      'Flow Productions',
      page.hero.title,
      page.hero.label,
    ],
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isServicePageSlug(slug) || !isAppLocale(locale)) {
    notFound();
  }

  const page = servicePagesByLocale[locale][slug];

  const tServices = await getTranslations({ locale, namespace: 'services' });
  const aiSectionId = getServicosAiSectionIdForSlug(slug);

  const breadcrumbSchema = breadcrumbJsonLd([
    { name: 'Flow Productions', url: `${SITE_URL}/${locale}` },
    { name: tServices('title'), url: `${SITE_URL}/${locale}/servicos` },
    { name: page.hero.title, url: `${SITE_URL}/${locale}/servicos/${slug}` },
  ]);

  const faqSchema = faqJsonLd(page.schemaFaqs);
  const serviceSchema = serviceJsonLd({
    name: page.hero.title,
    description: page.metaDescription,
    url: `${SITE_URL}/${locale}/servicos/${slug}`,
    serviceType: page.hero.title,
  });

  return (
    <div className="bg-white min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(serviceSchema) }} />

      <MartechServiceHero
        label={page.hero.label}
        title={page.hero.title}
        subtitle={page.hero.subtitle}
      />

      <MartechSection variant="muted">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{page.definitionTitle}</h2>
        <p className="text-lg leading-relaxed text-gray-700">{page.definition}</p>
      </MartechSection>

      <MartechSection variant="default">
        <MartechContentList title={page.deliverablesTitle} items={page.deliverables} icon="arrow" />
      </MartechSection>

      <MartechSection variant="muted">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{page.whenToChooseTitle}</h2>
        <p className="text-lg leading-relaxed text-gray-700">{page.whenToChoose}</p>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-12 mb-4">{page.timelineTitle}</h2>
        <p className="text-lg leading-relaxed text-gray-700">{page.timeline}</p>
      </MartechSection>

      <MartechSection variant="default">
        <MartechDiagnosticCta
          title={page.diagnostic.title}
          description={page.diagnostic.description}
          cta={
            <ScrollToDiagnostic
              targetId={aiSectionId}
              className="inline-block px-8 py-3 bg-[#5b54a0] text-white rounded-full hover:bg-[#4a4480] transition-colors font-medium shadow-md hover:shadow-lg"
            >
              {page.diagnostic.cta}
            </ScrollToDiagnostic>
          }
        />
      </MartechSection>

      <MartechFaqSection faqs={page.schemaFaqs} sectionTitle={page.faqSectionTitle} />

      <RelatedWork locale={locale} topic={slug} />

      <ServiceSlugAiTool
        locale={locale}
        serviceSlug={slug}
        serviceTitle={page.hero.title}
        diagnostic={getServiceSlugDiagnostic(slug)}
        sectionId={aiSectionId}
      />
    </div>
  );
}
