import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';

export const routing = defineRouting({
  locales: ['en', 'pt', 'fr'],
  defaultLocale: 'pt',
  localePrefix: 'always',
  localeDetection: true,
  // hreflang lives in page metadata so the Link header cannot advertise `/` or the request host.
  alternateLinks: false,
});

export type AppLocale = (typeof routing.locales)[number];

export function isAppLocale(value: string | null | undefined): value is AppLocale {
  return typeof value === 'string' && routing.locales.some((locale) => locale === value);
}

/** Site locale from an explicit value or Accept-Language, otherwise Portuguese. */
export function resolveLocale(
  explicit: string | null | undefined,
  acceptLanguage?: string | null,
): AppLocale {
  if (isAppLocale(explicit)) return explicit;
  const primary = acceptLanguage?.split(',')[0]?.trim().toLowerCase() ?? '';
  const base = primary.split('-')[0] ?? '';
  if (isAppLocale(base)) return base;
  return routing.defaultLocale;
}

export const { Link, redirect, usePathname, useRouter } =
  createNavigation(routing);
