import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import { AnimateIn } from '@/components/ui/AnimateIn';
import GraphicBanner from '@/components/sections/GraphicBanner';
import { Link } from '@/i18n/routing';
import CitabilityBlock from '@/components/aeo/CitabilityBlock';
import { getPageMetadata, breadcrumbJsonLd, faqJsonLd, jsonLdScript, getSiteUrl, webPageJsonLd } from '@/lib/seo';
import RelatedWork from '@/components/sections/RelatedWork';
import MartechDiagnostic from '@/components/martech/MartechDiagnostic';
import ScrollToDiagnostic from '@/components/martech/ScrollToDiagnostic';

const SITE_URL = getSiteUrl();

export const revalidate = 300;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'martech' });

  return getPageMetadata(locale, {
    title: t('metaTitle'),
    description: t('metaDescription'),
    path: 'martech',
    keywords: ['martech', 'marketing technology', 'AI marketing', 'demand generation', 'SEO', 'AEO', 'GEO', 'AI agents'],
  });
}

export default async function MartechPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'martech' });

  const breadcrumbSchema = breadcrumbJsonLd([
    { name: 'Flow Productions', url: `${SITE_URL}/${locale}` },
    { name: 'MarTech', url: `${SITE_URL}/${locale}/martech` },
  ]);

  const problems = t.raw('problems.items') as string[];
  const whatIsBullets = t.raw('whatIs.bullets') as string[];
  const whyNeedPoints = t.raw('whyNeed.points') as Array<{ title: string; description: string }>;
  const symptoms = t.raw('symptoms.items') as string[];
  const howWeWorkSteps = t.raw('howWeWork.steps') as Array<{ title: string; description: string }>;
  const faqs = t.raw('faqs.items') as Array<{ question: string; answer: string }>;

  const faqSchema = faqJsonLd(faqs, `${SITE_URL}/${locale}/martech#faq`);

  const servicesData = [
    { key: 'aeo', hasDescription: false, slug: 'aeo-seo-geo' },
    { key: 'demandGen', hasDescription: true, slug: 'non-gated-demand-gen' },
    { key: 'gtm', hasDescription: false, slug: 'go-to-market' },
    { key: 'paidMedia', hasDescription: false, slug: 'paid-media' },
    { key: 'landingPages', hasDescription: false, slug: 'landing-pages' },
    { key: 'aiAgents', hasDescription: false, slug: 'ai-agents' },
  ];

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript([
            breadcrumbSchema,
            faqSchema,
            webPageJsonLd({
              name: t('hero.title'),
              description: t('metaDescription'),
              url: `${SITE_URL}/${locale}/martech`,
              locale,
            }),
          ]),
        }}
      />

      <GraphicBanner
        src="/images/hero/martech banner.jpg"
        alt={t('imageAlt')}
        width={7836}
        height={3500}
        backgroundColor="#5C54A1"
      />

      {/* Intro Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center md:text-left">
          <AnimateIn>
            <div className="mb-12">
              <p className="text-xs uppercase tracking-widest text-gray-600 mb-4">
                {t('hero.label')}
              </p>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                {t('hero.title')}
              </h1>
              <p className="text-xl text-gray-600">
                {t('hero.subtitle')}
              </p>
            </div>
          </AnimateIn>
        </div>
      </section>
      <CitabilityBlock locale={locale} page="martech" />
      <section className="px-4 pb-20 bg-white">
        <div className="max-w-4xl mx-auto text-center md:text-left">
          <AnimateIn delay={0.1}>
            <h2 className="text-2xl md:text-3xl font-bold mb-6">{t('intro.title')}</h2>
            <p className="text-xl text-[#5b54a0] font-medium mb-8">{t('intro.description')}</p>
            <p className="text-gray-700 text-lg mb-4">{t('intro.paragraph1')}</p>
            <p className="text-gray-700 text-lg mb-8">{t('intro.paragraph2')}</p>
          </AnimateIn>

          <AnimateIn delay={0.1}>
            <div className="bg-gray-50 p-8 rounded-2xl">
              <h3 className="text-xl font-bold mb-6">{t('problems.title')}</h3>
              <ul className="space-y-3">
                {problems.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-700">
                    <span className="text-[#5b54a0] mt-1">✗</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimateIn>

          <AnimateIn delay={0.2}>
            <div className="flex flex-col sm:flex-row gap-4 mt-10 items-center md:items-start">
              <ScrollToDiagnostic className="px-8 py-3 bg-[#5b54a0] text-white rounded-full hover:bg-[#4a4480] transition-colors font-medium">
                  {t('ctaDiagnostic')}
              </ScrollToDiagnostic>
              <ScrollToDiagnostic targetId="services" center={false} className="px-8 py-3 border-2 border-[#5b54a0] text-[#5b54a0] rounded-full hover:bg-[#5b54a0] hover:text-white transition-colors font-medium">
                  {t('ctaSecondary')}
              </ScrollToDiagnostic>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* What is MarTech Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center md:text-left">
          <AnimateIn>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">{t('whatIs.title')}</h2>
            <p className="text-gray-700 text-lg mb-6">{t('whatIs.description')}</p>
            <p className="text-lg font-semibold mb-4">{t('whatIs.subtitle')}</p>
            <ul className="space-y-2 mb-6">
              {whatIsBullets.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-gray-700">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-gray-600 italic border-l-4 border-[#5b54a0] pl-4">
              {t('whatIs.aiNote')}
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Why You Need Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center md:text-left">
          <AnimateIn>
            <h2 className="text-3xl md:text-4xl font-bold mb-2">
              {t('whyNeed.title')}
            </h2>
            <p className="text-xl text-gray-500 mb-8">{t('whyNeed.subtitle')}</p>
            <p className="text-lg text-gray-700 mb-8">{t('whyNeed.intro')}</p>
          </AnimateIn>

          <div className="space-y-6">
            {whyNeedPoints.map((point, i) => (
              <AnimateIn key={i} delay={i * 0.1}>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                  <p className="text-sm text-[#5b54a0] font-semibold mb-2">{i + 1})</p>
                  <h3 className="font-bold text-lg mb-2">{point.title}</h3>
                  <p className="text-gray-600">{point.description}</p>
                </div>
              </AnimateIn>
            ))}
          </div>

          <AnimateIn delay={0.5}>
            <p className="text-lg font-semibold text-gray-800 mt-8 p-4 bg-gray-50 rounded-xl">
              {t('whyNeed.conclusion')}
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Symptoms Section */}
      <section className="py-20 px-4 bg-[#5b54a0] text-white">
        <div className="max-w-4xl mx-auto text-center md:text-left">
          <AnimateIn>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('symptoms.title')}</h2>
            <p className="text-xl text-white/80 mb-8">{t('symptoms.subtitle')}</p>
          </AnimateIn>

          <div className="space-y-4 mb-8">
            {symptoms.map((item, i) => (
              <AnimateIn key={i} delay={i * 0.05}>
                <p className="text-lg text-white/90 pl-4 border-l-2 border-white/30">
                  {item}
                </p>
              </AnimateIn>
            ))}
          </div>

          <AnimateIn delay={0.4}>
            <p className="text-xl font-semibold">{t('symptoms.cta')}</p>
            <ScrollToDiagnostic className="mt-6 px-8 py-3 bg-yellow-400 text-black rounded-full hover:bg-yellow-300 transition-colors font-medium">
                {t('ctaDiagnostic')}
            </ScrollToDiagnostic>
          </AnimateIn>
        </div>
      </section>

      {/* Diagnostic Section */}
      <MartechDiagnostic locale={locale} />

      {/* Services Section */}
      <section id="services" className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <AnimateIn>
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              {t('servicesSection.title')}
            </h2>
          </AnimateIn>

          <div className="space-y-12">
            {servicesData.map((service, i) => {
              const deliverables = t.raw(`servicesSection.${service.key}.deliverables`) as string[];
              const items = t.has(`servicesSection.${service.key}.items`) 
                ? t.raw(`servicesSection.${service.key}.items`) as string[]
                : [];

              return (
                <AnimateIn key={service.key} delay={i * 0.1}>
                  <div className="bg-gray-50 p-8 rounded-2xl">
                    <div className="flex items-start justify-between flex-wrap gap-4 mb-4">
                      <div>
                        <p className="text-sm text-[#5b54a0] font-semibold mb-1">0{i + 1}</p>
                        <h3 className="text-2xl font-bold">{t(`servicesSection.${service.key}.title`)}</h3>
                      </div>
                      <Link
                        href={`/martech/${service.slug}`}
                        aria-label={`${t('servicesSection.learnMore')}: ${t(`servicesSection.${service.key}.title`)}`}
                        className="inline-flex items-center shrink-0 min-h-11 px-4 py-2 text-sm font-medium text-[#5b54a0] border border-[#5b54a0] rounded-full hover:bg-[#5b54a0] hover:text-white transition-colors"
                      >
                        {t('servicesSection.learnMore')}
                      </Link>
                    </div>
                    <p className="text-gray-600 mb-4">{t(`servicesSection.${service.key}.subtitle`)}</p>
                    
                    {service.hasDescription && (
                      <p className="text-gray-700 mb-4">{t(`servicesSection.${service.key}.description`)}</p>
                    )}

                    {items.length > 0 && (
                      <ul className="space-y-2 mb-4">
                        {items.map((item, j) => (
                          <li key={j} className="text-gray-700 flex items-start gap-2">
                            <span className="text-[#5b54a0]">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">O que entregamos:</p>
                    <ul className="space-y-2 mb-6">
                      {deliverables.map((item, j) => (
                        <li key={j} className="text-gray-700 flex items-start gap-2">
                          <span className="text-green-500">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </AnimateIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* How We Work Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <AnimateIn>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('howWeWork.title')}</h2>
            <p className="text-lg text-gray-600 mb-12">{t('howWeWork.intro')}</p>
          </AnimateIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {howWeWorkSteps.map((step, i) => (
              <AnimateIn key={i} delay={i * 0.1} className="h-full">
                <div className="bg-white p-6 rounded-xl shadow-sm h-full flex flex-col">
                  <p className="text-sm text-[#5b54a0] font-bold mb-2">{i + 1}.</p>
                  <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-sm flex-1">{step.description}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <AnimateIn>
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">{t('faqs.title')}</h2>
          </AnimateIn>

          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <AnimateIn key={i} delay={i * 0.05}>
                <details className="group bg-gray-50 rounded-xl">
                  <summary className="p-6 cursor-pointer font-bold text-lg flex items-center justify-between">
                    {faq.question}
                    <span className="text-[#5b54a0] group-open:rotate-180 transition-transform">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </span>
                  </summary>
                  <div className="px-6 pb-6 text-gray-600">
                    {faq.answer}
                  </div>
                </details>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      <RelatedWork locale={locale} topic="martech" />

      {/* Final CTA Section */}
      <section className="py-20 px-4 bg-[#5b54a0] text-white">
        <div className="max-w-3xl mx-auto text-center">
          <AnimateIn>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('caseStudyCta.title')}</h2>
            <p className="text-xl text-white/80 mb-8">{t('caseStudyCta.description')}</p>
            <ScrollToDiagnostic className="px-10 py-4 bg-yellow-400 text-black rounded-full hover:bg-yellow-300 transition-colors font-semibold text-lg">
                {t('ctaDiagnostic')}
            </ScrollToDiagnostic>
          </AnimateIn>
        </div>
      </section>
    </div>
  );
}
