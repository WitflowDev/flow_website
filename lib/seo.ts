import type { Metadata } from 'next';
import { CANONICAL_ORIGIN, canonicalOrigin } from '@/lib/canonicalHost';
import { routing } from '@/i18n/routing';

const SITE_NAME = 'Flow Productions';
const DEFAULT_SITE_URL = CANONICAL_ORIGIN;

const OPEN_GRAPH_LOCALES: Record<string, string> = {
  pt: 'pt_PT',
  en: 'en_US',
  fr: 'fr_FR',
};

const descriptions: Record<string, string> = {
  pt: 'A Flow Productions é uma agência criativa e de MarTech/IA fundada em 2019, com equipas em Faro e Lisboa. Trabalha em Portugal e na União Europeia nas áreas de Design, Marketing Digital, Audiovisual, Animação 2D/3D, Websites, MarTech e Soluções de IA.',
  en: 'Flow Productions is a creative and MarTech/AI agency founded in 2019, with teams in Faro and Lisbon. It works in Portugal and the European Union across Design, Digital Marketing, Audiovisual, 2D/3D Animation, Websites, MarTech and AI Solutions.',
  fr: 'Flow Productions est une agence créative et MarTech/IA fondée en 2019, avec des équipes à Faro et à Lisbonne. Elle travaille au Portugal et dans l\'Union européenne dans le Design, le Marketing Digital, l\'Audiovisuel, l\'Animation 2D/3D, les Sites web, le MarTech et les Solutions d\'IA.',
};

const disambiguatingDescriptions: Record<string, string> = {
  pt: 'Flow Productions é a agência criativa e de MarTech/IA em Portugal, fundada em 2019, com escritórios em Faro e Lisboa. Distingue-se de produtoras homónimas noutros países pela sede no Algarve e pela equipa que também trabalha a partir de Lisboa.',
  en: 'Flow Productions is the creative and MarTech/AI agency in Portugal, founded in 2019, with offices in Faro and Lisbon. It is distinct from similarly named production companies in other countries.',
  fr: 'Flow Productions est l\'agence créative et MarTech/IA au Portugal, fondée en 2019, avec des bureaux à Faro et à Lisbonne. Elle se distingue des sociétés de production homonymes dans d\'autres pays.',
};

export function getCanonicalDescription(locale: string): string {
  return descriptions[locale] ?? descriptions.pt;
}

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

function isLoopbackSiteUrl(value: string): boolean {
  try {
    const host = new URL(value).hostname.toLowerCase();
    return host === 'localhost' || host === '127.0.0.1';
  } catch {
    return /localhost|127\.0\.0\.1/i.test(value);
  }
}

/** Canonical origin without a trailing slash. Production never publishes a loopback URL. */
export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const loopbackInProduction = process.env.VERCEL_ENV === 'production' && !!configured && isLoopbackSiteUrl(configured);
  const raw = configured && configured.length > 0 && !loopbackInProduction ? configured : DEFAULT_SITE_URL;
  return canonicalOrigin(raw);
}

/**
 * Locale shell metadata. Canonical and hreflang stay on each page so the
 * layout cannot pin every route to the default-locale homepage.
 */
export function getLocaleShellMetadata(locale: string): Metadata {
  const siteUrl = getSiteUrl();
  const description = descriptions[locale] || descriptions[routing.defaultLocale];

  return {
    metadataBase: new URL(siteUrl),
    title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
    description,
    authors: [{ name: SITE_NAME, url: siteUrl }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    formatDetection: { email: false, address: false, telephone: false },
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

/**
 * JSON-LD for a script tag. Escapes `<` so the payload cannot close the script element.
 */
export function jsonLdGraph(nodes: readonly object[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': [...nodes],
  };
}

function toJsonLdDocument(data: unknown): unknown {
  if (Array.isArray(data)) {
    const nodes = data.filter((node): node is object => typeof node === 'object' && node !== null);
    return jsonLdGraph(nodes);
  }

  if (data && typeof data === 'object') {
    const record = data as Record<string, unknown>;
    if (Array.isArray(record['@graph'])) {
      if (typeof record['@context'] === 'string') return record;
      return { '@context': 'https://schema.org', ...record };
    }
    if (!('@context' in record)) {
      return jsonLdGraph([record]);
    }
  }

  return data;
}

export function jsonLdScript(data: unknown): string {
  return JSON.stringify(toJsonLdDocument(data)).replace(/</g, '\\u003c');
}

function seoLocale(locale: string): 'pt' | 'en' | 'fr' {
  if (locale === 'en' || locale === 'fr') return locale;
  return 'pt';
}

function googleBusinessProfileUrls(): string[] {
  const raw = process.env.NEXT_PUBLIC_GBP_URLS?.trim();
  if (!raw) return [];
  const urls = raw
    .split(',')
    .map((item) => item.trim())
    .filter((item) => item.startsWith('https://') || item.startsWith('http://'));
  return [...new Set(urls)];
}

const FARO_ADDRESS = {
  '@type': 'PostalAddress' as const,
  streetAddress: 'Edifício UAlg Tec Campus, Campus da Penha',
  addressLocality: 'Faro',
  addressRegion: 'Algarve',
  postalCode: '8005-139',
  addressCountry: 'PT',
};

const LISBON_ADDRESS = {
  '@type': 'PostalAddress' as const,
  streetAddress: 'Unicorn Factory, Av. Infante Dom Henrique 143',
  addressLocality: 'Lisboa',
  addressRegion: 'Lisboa',
  postalCode: '1950-406',
  addressCountry: 'PT',
};

const AREA_SERVED = [
  { '@type': 'Country' as const, name: 'Portugal' },
  { '@type': 'AdministrativeArea' as const, name: 'European Union' },
  { '@type': 'AdministrativeArea' as const, name: 'Algarve' },
  { '@type': 'City' as const, name: 'Lisboa' },
];

const KNOWS_ABOUT = [
  'Design',
  'Branding',
  'Digital Marketing',
  'Audiovisual Production',
  '2D & 3D Animation',
  'Motion Graphics',
  'Web Design & Development',
  'MarTech',
  'Artificial Intelligence Solutions',
  'AI Agents',
  'SEO',
  'AEO',
  'GEO',
];

// ─── JSON-LD Structured Data Helpers ─────────────────────────────────────────

export function organizationJsonLd(locale = 'pt') {
  const siteUrl = getSiteUrl();
  const lang = seoLocale(locale);
  const founderUrl = `${siteUrl}/${lang}/team/ricardo-pedro`;
  const sameAs = [
    'https://www.instagram.com/flowproductions.pt',
    'https://www.linkedin.com/company/productions-flow/',
    'https://www.facebook.com/flowproductions.pt',
    'https://www.youtube.com/@flowproductions1370',
    ...googleBusinessProfileUrls(),
  ];

  return {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': `${siteUrl}/#organization`,
    name: SITE_NAME,
    legalName: 'Flow With Us, Unipessoal, Lda',
    url: siteUrl,
    logo: {
      '@type': 'ImageObject',
      url: `${siteUrl}/images/logo.png`,
    },
    image: getDefaultOgImageUrl(),
    description: descriptions[lang],
    disambiguatingDescription: disambiguatingDescriptions[lang],
    foundingDate: '2019',
    award: [
      'SCORING TOP 5% Melhores PME de Portugal 2025 (Sustentabilidade Financeira)',
      'SCORING TOP 5% Melhores PME de Portugal 2026 (2.º ano consecutivo - Sustentabilidade Financeira)',
    ],
    founder: {
      '@type': 'Person',
      '@id': `${siteUrl}/#person-ricardo-pedro`,
      name: 'Ricardo Pedro',
      jobTitle: 'CEO | 2D Animator',
      url: founderUrl,
    },
    address: [FARO_ADDRESS, LISBON_ADDRESS],
    location: [
      {
        '@type': 'Place',
        name: 'Flow Productions Faro',
        address: FARO_ADDRESS,
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 37.0428,
          longitude: -7.9736,
        },
      },
      {
        '@type': 'Place',
        name: 'Flow Productions Lisboa',
        address: LISBON_ADDRESS,
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 38.7327,
          longitude: -9.1046,
        },
      },
    ],
    telephone: '+351 910 814 616',
    email: 'info@flowproductions.pt',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: '+351 910 814 616',
      email: 'info@flowproductions.pt',
      availableLanguage: ['Portuguese', 'English', 'French'],
      areaServed: AREA_SERVED,
    },
    sameAs: [...new Set(sameAs)],
    areaServed: AREA_SERVED,
    knowsAbout: KNOWS_ABOUT,
  };
}

export function websiteJsonLd(locale = 'pt') {
  const siteUrl = getSiteUrl();
  const lang = seoLocale(locale);
  return {
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    name: SITE_NAME,
    url: siteUrl,
    description: descriptions[lang],
    publisher: { '@id': `${siteUrl}/#organization` },
    inLanguage: ['pt-PT', 'en', 'fr'],
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

function presentDate(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

export function personId(slug: string): string {
  return `${getSiteUrl()}/#person-${slug}`;
}

export function personJsonLd(opts: {
  slug: string;
  name: string;
  jobTitle: string;
  description: string;
  image?: string;
  url: string;
  knowsAbout: string[];
  sameAs?: string[];
}) {
  const siteUrl = getSiteUrl();
  const sameAs = (opts.sameAs ?? []).map((url) => url.trim()).filter(Boolean);
  return {
    '@type': 'Person',
    '@id': personId(opts.slug),
    name: opts.name,
    jobTitle: opts.jobTitle,
    description: opts.description,
    ...(opts.image ? { image: opts.image } : {}),
    url: opts.url,
    worksFor: { '@id': `${siteUrl}/#organization` },
    ...(opts.knowsAbout.length > 0 ? { knowsAbout: opts.knowsAbout } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function youtubeVideoId(url: string): string | null {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/,
  );
  return match?.[1] ?? null;
}

export function videoObjectJsonLd(opts: {
  name: string;
  description: string;
  videoId: string;
  uploadDate: string;
  pageUrl?: string;
}) {
  const siteUrl = getSiteUrl();
  return {
    '@type': 'VideoObject',
    name: opts.name,
    description: opts.description,
    thumbnailUrl: `https://i.ytimg.com/vi/${opts.videoId}/hqdefault.jpg`,
    embedUrl: `https://www.youtube.com/embed/${opts.videoId}`,
    contentUrl: `https://www.youtube.com/watch?v=${opts.videoId}`,
    uploadDate: opts.uploadDate,
    ...(opts.pageUrl ? { url: opts.pageUrl } : {}),
    publisher: { '@id': `${siteUrl}/#organization` },
  };
}

export function articleJsonLd(opts: {
  title: string;
  description: string;
  url: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
  authorName?: string;
  authorUrl?: string;
  authorId?: string;
}) {
  const siteUrl = getSiteUrl();
  const datePublished = presentDate(opts.datePublished);
  const dateModified = presentDate(opts.dateModified);
  const authorRef = opts.authorId
    ? { '@id': opts.authorId, ...(opts.authorUrl ? { url: opts.authorUrl } : {}) }
    : opts.authorUrl
      ? { '@id': `${opts.authorUrl}#person`, url: opts.authorUrl }
      : {};
  const author = opts.authorName
    ? {
        '@type': 'Person' as const,
        name: opts.authorName,
        ...authorRef,
      }
    : { '@id': `${siteUrl}/#organization` };
  return {
    '@type': 'Article',
    headline: opts.title,
    description: opts.description,
    url: opts.url,
    mainEntityOfPage: opts.url,
    ...(opts.image ? { image: opts.image } : {}),
    ...(datePublished ? { datePublished } : {}),
    ...(dateModified ? { dateModified } : {}),
    author,
    publisher: { '@id': `${siteUrl}/#organization` },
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
    '@type': 'Service',
    '@id': `${opts.url}#service`,
    name: opts.name,
    description: opts.description,
    url: opts.url,
    serviceType: opts.serviceType,
    provider: { '@id': `${siteUrl}/#organization` },
    areaServed: AREA_SERVED,
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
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
  sponsorName?: string;
  about?: Array<{ name: string; url: string }>;
}) {
  const siteUrl = getSiteUrl();
  const about = (opts.about ?? []).filter((item) => item.name && item.url);
  return {
    '@type': 'CreativeWork',
    name: opts.name,
    description: opts.description,
    url: opts.url,
    ...(opts.image ? { image: opts.image } : {}),
    ...(opts.dateCreated ? { dateCreated: opts.dateCreated } : {}),
    creator: { '@id': `${siteUrl}/#organization` },
    ...(opts.sponsorName
      ? { sponsor: { '@type': 'Organization', name: opts.sponsorName } }
      : {}),
    ...(about.length > 0
      ? {
          about: about.map((item) => ({
            '@type': 'Service',
            '@id': `${item.url}#service`,
            name: item.name,
            url: item.url,
          })),
        }
      : {}),
  };
}
