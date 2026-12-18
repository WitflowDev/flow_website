import type { Metadata } from 'next';
import { getPageMetadata, breadcrumbJsonLd, jsonLdScript, getSiteUrl } from '@/lib/seo';
import ContactPageClient from './ContactPageClient';

const SITE_URL = getSiteUrl();

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  const titles: Record<string, string> = {
    pt: 'Contactos da Agência em Faro',
    en: 'Contact Our Faro and Lisbon Studio',
    fr: 'Contacter le Studio à Faro',
  };
  const descs: Record<string, string> = {
    pt: 'Fale com a Flow Productions em Faro e Lisboa. Estamos prontos para o próximo projeto de design, marketing, vídeo, animação, websites ou IA.',
    en: 'Talk to Flow Productions in Faro and Lisbon today. We are ready for the next design, marketing, video, animation, website or AI project.',
    fr: 'Contactez Flow Productions à Faro et Lisbonne. Nous sommes prêts pour le prochain projet de design, marketing, vidéo, animation, site ou IA.',
  };

  return getPageMetadata(locale, {
    title: titles[locale] || titles.pt,
    description: descs[locale] || descs.pt,
    path: 'contactos',
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const breadcrumbSchema = breadcrumbJsonLd([
    { name: 'Flow Productions', url: `${SITE_URL}/${locale}` },
    { name: 'Contactos', url: `${SITE_URL}/${locale}/contactos` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbSchema) }} />
      <ContactPageClient />
    </>
  );
}
