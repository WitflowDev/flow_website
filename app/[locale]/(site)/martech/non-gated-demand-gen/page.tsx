import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import { AnimateIn } from '@/components/ui/AnimateIn';
import { getPageMetadata, breadcrumbJsonLd, faqJsonLd, serviceJsonLd, jsonLdScript, getSiteUrl } from '@/lib/seo';
import MartechFaqSection from '@/components/martech/MartechFaqSection';
import RelatedWork from '@/components/sections/RelatedWork';
import MartechServiceHero from '@/components/martech/MartechServiceHero';
import MartechSection from '@/components/martech/MartechSection';
import MartechContentList from '@/components/martech/MartechContentList';
import MartechDiagnosticCta from '@/components/martech/MartechDiagnosticCta';
import NonGatedDemandGenDiagnostic from '@/components/martech/NonGatedDemandGenDiagnostic';
import ScrollToDiagnostic from '@/components/martech/ScrollToDiagnostic';

const SITE_URL = getSiteUrl();

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'martechDemandGen' });

  return getPageMetadata(locale, {
    title: t('metaTitle'),
    description: t('metaDescription'),
    path: 'martech/non-gated-demand-gen',
    keywords: ['demand generation', 'non-gated content', 'B2B marketing', 'content strategy', 'lead generation'],
  });
}

export default async function NonGatedDemandGenPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'martechDemandGen' });

  const breadcrumbSchema = breadcrumbJsonLd([
    { name: 'Flow Productions', url: `${SITE_URL}/${locale}` },
    { name: 'MarTech', url: `${SITE_URL}/${locale}/martech` },
    { name: t('hero.title'), url: `${SITE_URL}/${locale}/martech/non-gated-demand-gen` },
  ]);
  const schemaFaqs = t.raw('schemaFaqs') as Array<{ question: string; answer: string }>;
  const faqSchema = faqJsonLd(schemaFaqs);
  const serviceSchema = serviceJsonLd({
    name: t('hero.title'),
    description: t('metaDescription'),
    url: `${SITE_URL}/${locale}/martech/non-gated-demand-gen`,
    serviceType: 'Demand Generation',
  });

  const forWhoItems = t.raw('forWho.items') as string[];
  const deliversItems = t.raw('delivers.items') as string[];
  const improvementsItems = t.raw('improvements.items') as string[];

  return (
    <div className="bg-white min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(serviceSchema) }} />

      <MartechServiceHero
        label={t('hero.label')}
        title={t('hero.title')}
        subtitle={t('hero.subtitle')}
        intro={t('intro.text')}
      />

      <MartechSection variant="muted">
        <AnimateIn>
          <MartechContentList title={t('forWho.title')} subtitle={t('forWho.subtitle')} items={forWhoItems} icon="check" />
        </AnimateIn>
      </MartechSection>

      <MartechSection variant="default">
        <AnimateIn>
          <MartechContentList title={t('delivers.title')} items={deliversItems} icon="arrow" className="mb-10" />
        </AnimateIn>
        <MartechDiagnosticCta
          title={t('diagnostic.title')}
          description={t('diagnostic.description')}
          cta={
            <ScrollToDiagnostic targetId="demand-gen-diagnostic" className="inline-block px-8 py-3 bg-[#5b54a0] text-white rounded-full hover:bg-[#4a4480] transition-colors font-medium shadow-md hover:shadow-lg">
              {t('diagnostic.cta')}
            </ScrollToDiagnostic>
          }
        />
      </MartechSection>

      <MartechSection variant="muted">
        <AnimateIn>
          <MartechContentList title={t('improvements.title')} items={improvementsItems} icon="check" iconClassName="text-green-600" />
        </AnimateIn>
      </MartechSection>

      <MartechFaqSection faqs={schemaFaqs} sectionTitle={t('faqSectionTitle')} />

      <RelatedWork locale={locale} topic="non-gated-demand-gen" />

      <NonGatedDemandGenDiagnostic locale={locale} />
    </div>
  );
}
