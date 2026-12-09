import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { getSiteUrl } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
};

/** Document shell lives in `app/[locale]/layout.tsx` so next-intl keeps the locale segment. */
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
