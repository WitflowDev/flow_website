import type { Metadata } from 'next';
import { routing } from '@/i18n/routing';

const SITE_NAME = 'Flow Productions';
const DEFAULT_SITE_URL = 'https://flowproductions.pt';

const OPEN_GRAPH_LOCALES: Record<string, string> = {
  pt: 'pt_PT',
  en: 'en_US',
  fr: 'fr_FR',
};

const descriptions: Record<string, string> = {
  pt: 'Flow Productions — agência criativa em Faro, Portugal. Especializados em Design, Marketing Digital, Audiovisual e Animação 2D/3D.',
  en: 'Flow Productions — creative agency based in Faro, Portugal. Specialists in Design, Digital Marketing, Audiovisual Production and 2D/3D Animation.',
  fr: 'Flow Productions — agence créative basée à Faro, Portugal. Spécialisés en Design, Marketing Digital, Audiovisuel et Animation 2D/3D.',
};

interface PageMetadataOptions {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  locale?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  /** Page-specific keywords (merged with base keywords). */
  keywords?: string[];
  /** Absolute hreflang URLs. When omitted, every locale reuses `path`. */
  languages?: Record<string, string>;
}

/** Canonical origin without a trailing slash. */
export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const raw = configured && configured.length > 0 ? configured : DEFAULT_SITE_URL;
  return raw.replace(/\/+$/, '');
}

export function getDefaultOgImageUrl(): string {
  return `${getSiteUrl()}/opengraph-image`;
}

function openGraphLocale(locale: string): string {
  return OPEN_GRAPH_LOCALES[locale] ?? OPEN_GRAPH_LOCALES[routing.defaultLocale];
}

function normalizedPath(path: string): string {
  return path.replace(/^\/+|\/+$/g, '');
}

export function localeUrl(locale: string, path = ''): string {
  const suffix = normalizedPath(path);
  return `${getSiteUrl()}/${locale}${suffix ? `/${suffix}` : ''}`;
}

export function staticLanguageAlternates(path = ''): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const locale of routing.locales) {
    languages[locale] = localeUrl(locale, path);
  }
  languages['x-default'] = localeUrl(routing.defaultLocale, path);
  return languages;
}

function readLocalizedSlug(slugs: unknown, locale: string): string | null {
  if (!slugs || typeof slugs !== 'object') return null;
  const value = (slugs as Record<string, unknown>)[locale];
  return typeof value === 'string' && value.length > 0 ? value : null;
}

/** hreflang map for a section whose slug differs by locale. Missing slugs are omitted. */
export function localizedContentAlternates(section: string, slugs: unknown): Record<string, string> {
  const normalizedSection = normalizedPath(section);
  const languages: Record<string, string> = {};

  for (const locale of routing.locales) {
    const slug = readLocalizedSlug(slugs, locale);
    if (!slug) continue;
    languages[locale] = localeUrl(locale, `${normalizedSection}/${slug}`);
  }

  const defaultSlug = readLocalizedSlug(slugs, routing.defaultLocale);
  if (defaultSlug) {
    languages['x-default'] = localeUrl(routing.defaultLocale, `${normalizedSection}/${defaultSlug}`);
  }

  return languages;
}

function withXDefault(languages: Record<string, string>): Record<string, string> {
  const next = { ...languages };
  const defaultUrl = next[routing.defaultLocale];
  if (!next['x-default'] && defaultUrl) {
    next['x-default'] = defaultUrl;
  }
  return next;
}

function resolveLanguageAlternates(path: string, languages?: Record<string, string>): Record<string, string> {
  if (languages && Object.keys(languages).length > 0) {
    return withXDefault(languages);
  }
  return staticLanguageAlternates(path);
}

export function getPageMetadata(locale: string, options: PageMetadataOptions = {}): Metadata {
  const {
    title,
    description = descriptions[locale] || descriptions[routing.defaultLocale],
    path = '',
    image,
    type = 'website',
    publishedTime,
    modifiedTime,
    keywords: pageKeywords,
    languages,
  } = options;

  const siteUrl = getSiteUrl();
  const normalized = normalizedPath(path);
  const languageAlternates = resolveLanguageAlternates(normalized, languages);
  const canonicalUrl = languageAlternates[locale] ?? localeUrl(locale, normalized);
  const chosenImage = image && image.length > 0 ? image : getDefaultOgImageUrl();
  const absoluteImage = chosenImage.startsWith('http')
    ? chosenImage
    : `${siteUrl}${chosenImage.startsWith('/') ? '' : '/'}${chosenImage}`;

  const baseKeywords = ['design', 'marketing digital', 'audiovisual', 'animação', 'agência criativa', 'Faro', 'Portugal', 'flow productions'];
  const keywords = pageKeywords && pageKeywords.length > 0 ? [...pageKeywords, ...baseKeywords] : baseKeywords;

  const resolvedTitle = title
    ? { absolute: `${title} | ${SITE_NAME}` }
    : { default: SITE_NAME, template: `%s | ${SITE_NAME}` };

  return {
    metadataBase: new URL(siteUrl),
    title: resolvedTitle,
    description,
    keywords,
    authors: [{ name: SITE_NAME, url: siteUrl }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    formatDetection: { email: false, address: false, telephone: false },
    alternates: {
      canonical: canonicalUrl,
      languages: languageAlternates,
    },
    openGraph: {
      type,
      locale: openGraphLocale(locale),
      url: canonicalUrl,
      siteName: SITE_NAME,
      title: title || SITE_NAME,
      description,
      images: [{ url: absoluteImage, width: 1200, height: 630, alt: title || SITE_NAME }],
      ...(type === 'article' && publishedTime ? { publishedTime } : {}),
      ...(type === 'article' && modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      site: '@flowproductions',
      creator: '@flowproductions',
      title: title || SITE_NAME,
      description,
      images: [absoluteImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export function getSEOConfig(locale: string): Metadata {
  return getPageMetadata(locale);
}

/**
 * JSON-LD for a script tag. Escapes `<` so the payload cannot close the script element.
 */
export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

// ─── JSON-LD Structured Data Helpers ─────────────────────────────────────────

export function organizationJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness'],
    '@id': `${siteUrl}/#organization`,
    name: SITE_NAME,
    url: siteUrl,
    logo: {
      '@type': 'ImageObject',
      url: `${siteUrl}/images/logo.png`,
    },
    image: getDefaultOgImageUrl(),
    description: descriptions.pt,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Edifício UAlg Tec Campus, Campus da Penha',
      addressLocality: 'Faro',
      addressRegion: 'Algarve',
      postalCode: '8005-139',
      addressCountry: 'PT',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      email: 'info@flowproductions.pt',
      availableLanguage: ['Portuguese', 'English', 'French'],
    },
    sameAs: [
      'https://www.instagram.com/flowproductions.pt',
      'https://www.linkedin.com/company/productions-flow/posts/?feedView=all',
      'https://www.facebook.com/flowproductions.pt',
      'https://www.youtube.com/@flowproductions1370',
    ],
    foundingDate: '2018',
    areaServed: ['PT', 'EU'],
    knowsAbout: ['Design', 'Marketing Digital', 'Audiovisual', 'Animação 2D', 'Motion Graphics', 'Branding'],
  };
}

export function websiteJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    name: SITE_NAME,
    url: siteUrl,
    description: descriptions.pt,
    publisher: { '@id': `${siteUrl}/#organization` },
    inLanguage: ['pt-PT', 'en', 'fr'],
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function articleJsonLd(opts: {
  title: string;
  description: string;
  url: string;
  image: string;
  datePublished: string;
  dateModified?: string;
  authorName?: string;
}) {
  const siteUrl = getSiteUrl();
  const author = opts.authorName
    ? { '@type': 'Person' as const, name: opts.authorName }
    : { '@type': 'Organization' as const, name: SITE_NAME, url: siteUrl };
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: opts.title,
    description: opts.description,
    url: opts.url,
    image: opts.image,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified || opts.datePublished,
    author,
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: siteUrl,
      logo: { '@type': 'ImageObject', url: `${siteUrl}/images/logo.png` },
    },
    isPartOf: { '@id': `${siteUrl}/#website` },
  };
}

export function serviceJsonLd(opts: {
  name: string;
  description: string;
  url: string;
  serviceType: string;
}) {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    description: opts.description,
    url: opts.url,
    serviceType: opts.serviceType,
    provider: { '@id': `${siteUrl}/#organization` },
    areaServed: { '@type': 'Country', name: 'Portugal' },
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function creativeWorkJsonLd(opts: {
  name: string;
  description: string;
  url: string;
  image?: string;
  dateCreated?: string;
  client?: string;
}) {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: opts.name,
    description: opts.description,
    url: opts.url,
    ...(opts.image ? { image: opts.image } : {}),
    ...(opts.dateCreated ? { dateCreated: opts.dateCreated } : {}),
    creator: { '@id': `${siteUrl}/#organization` },
    ...(opts.client ? { funder: { '@type': 'Organization', name: opts.client } } : {}),
  };
}
