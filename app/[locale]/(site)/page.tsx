import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import Image from 'next/image';
import { AnimateIn } from '@/components/ui/AnimateIn';
import { Link } from '@/i18n/routing';
import HomeHeroVideo from '@/components/sections/HomeHeroVideo';
import HomeBelowFoldSections from '@/components/sections/HomeBelowFoldSections';
import ClientLogosCarousel from '@/components/sections/ClientLogosCarousel';
import ServicesPreview from '@/components/sections/ServicesPreview';
import CitabilityBlock from '@/components/aeo/CitabilityBlock';
import { faqJsonLd, getPageMetadata, getSiteUrl, jsonLdScript, webPageJsonLd } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  const titles: Record<string, string> = {
    pt: 'Agência Criativa e MarTech em Portugal',
    en: 'Creative, Video & MarTech Agency Portugal',
    fr: 'Agence Créative, Vidéo & MarTech Portugal',
  };
  const descriptions: Record<string, string> = {
    pt: 'Agência criativa e MarTech em Faro e Lisboa desde 2019. Design, marketing digital, audiovisual, animação 2D/3D, websites e IA para Portugal e UE.',
    en: 'Creative and MarTech agency in Faro and Lisbon since 2019. Branding, digital marketing, video, 2D/3D animation, web and AI across Portugal and the EU.',
    fr: 'Agence créative et MarTech à Faro et Lisbonne depuis 2019. Design, marketing digital, vidéo, animation 2D/3D, sites web et IA au Portugal et dans l\'UE.',
  };

  return getPageMetadata(locale, {
    title: titles[locale] || titles.pt,
    description: descriptions[locale] || descriptions.pt,
    path: '',
    keywords: ['agência criativa Faro', 'design gráfico', 'marketing digital', 'produção audiovisual', 'animação 2D 3D', 'branding', 'motion graphics', 'MarTech', 'Inteligência Artificial'],
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'home' });
  const faqs = t.raw('faqs.items') as Array<{ question: string; answer: string }>;
  const pageUrl = `${getSiteUrl()}/${locale}`;

  return (
    <div>
      <link
        rel="preload"
        as="image"
        href="/images/hero/home-poster.webp"
        fetchPriority="high"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript([
            faqJsonLd(faqs, `${pageUrl}#faq`),
            webPageJsonLd({
              name: t('hero.title'),
              description: t('hero.description'),
              url: pageUrl,
              locale,
            }),
          ]),
        }}
      />
      <HomeHeroVideo />
      <CitabilityBlock locale={locale} page="home" />

      {/* Team Section - "Somos Flow" */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimateIn priority>
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-white p-6">
                <div className="relative h-full w-full">
                  <Image
                    src="/images/about_us_creativo.png"
                    alt={t('team.imageAlt')}
                    fill
                    sizes="(max-width: 1024px) calc(100vw - 2rem), 616px"
                    className="object-contain"
                  />
                </div>
              </div>
            </AnimateIn>

            <AnimateIn delay={0.2} priority>
              <div className="text-center lg:text-left">
                <p className="text-sm uppercase tracking-wider mb-2 text-gray-600">
                  {t('team.label')}
                </p>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                  {t('team.title')}
                </h2>
                <div className="space-y-4 text-lg text-gray-700 leading-relaxed mb-8">
                  <p>{t('team.description')}</p>
                  <p>{t('team.description2')}</p>
                  <p>{t('team.description3')}</p>
                </div>
                <div className="flex justify-center lg:justify-start">
                  <Link
                    href="/sobre-nos"
                    className="inline-flex items-center justify-center px-8 py-3 border-2 border-[#5b54a0] text-[#5b54a0] rounded-full hover:bg-[#5b54a0] hover:text-white transition-colors font-medium"
                  >
                    {t('team.cta')}
                  </Link>
                </div>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* MarTech & AI Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimateIn priority>
              <div className="text-center lg:text-left">
                <p className="text-sm uppercase tracking-wider mb-4 text-gray-500">
                  {t('martech.label')}
                </p>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  {t('martech.title')}
                </h2>
                <p className="text-lg text-gray-700 mb-6">
                  {t('martech.intro')}
                </p>
                <ul className="text-lg text-gray-700 mb-6 space-y-3 inline-block text-left">
                  {(t.raw('martech.bullets') as string[]).map((item: string, i: number) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-[#5b54a0] mt-0.5 shrink-0">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-gray-600 mb-8">
                  {t('martech.paragraph')}
                </p>
                <div className="flex justify-center lg:justify-start">
                  <Link
                    href="/martech"
                    className="inline-flex px-8 py-3 bg-[#5b54a0] text-white rounded-full hover:bg-[#4a4480] transition-colors text-lg font-medium border-2 border-[#5b54a0] hover:border-[#4a4480]"
                  >
                    {t('martech.cta')}
                  </Link>
                </div>
              </div>
            </AnimateIn>

            <AnimateIn delay={0.2}>
              <div className="relative aspect-[4/3] bg-gradient-to-br from-purple-100 to-blue-100 rounded-2xl overflow-hidden">
                <Image
                  src="/images/martech.jpg"
                  alt="MarTech & AI"
                  fill
                  sizes="(max-width: 1024px) calc(100vw - 2rem), 616px"
                  className="object-cover"
                />
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      <ServicesPreview />

      <HomeBelowFoldSections locale={locale} logos={<ClientLogosCarousel />} />
    </div>
  );
}
