import { NextIntlClientProvider } from 'next-intl';
import type { AbstractIntlMessages } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { isAppLocale, routing } from '@/i18n/routing';
import { Poppins } from 'next/font/google';
import type { Metadata, Viewport } from 'next';
import { getSEOConfig, organizationJsonLd, websiteJsonLd, jsonLdScript } from '@/lib/seo';
import { Analytics } from '@vercel/analytics/next';
import '../globals.css';

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-poppins',
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return getSEOConfig(locale);
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isAppLocale(locale)) {
    notFound();
  }

  const messages: AbstractIntlMessages = await getMessages();
  const orgSchema = organizationJsonLd();
  const webSchema = websiteJsonLd();

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseOrigin = supabaseUrl ? new URL(supabaseUrl).origin : null;

  return (
    <html lang={locale} suppressHydrationWarning className={poppins.variable}>
      <head>
        <link rel="icon" type="image/png" href="/Logotipo/L_02.png" />
        {supabaseOrigin && (
          <link rel="preconnect" href={supabaseOrigin} />
        )}
        <link rel="preconnect" href="https://flagcdn.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript(webSchema) }}
        />
      </head>
      <body className={`${poppins.className} antialiased`}>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
        <Analytics />
      </body>
    </html>
  );
}
