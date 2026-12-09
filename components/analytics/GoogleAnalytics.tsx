'use client';

import Script from 'next/script';
import { usePathname } from '@/i18n/routing';
import { useEffect, useRef } from 'react';
import { flushAnalyticsQueue, trackAiReferralLanding } from '@/lib/analytics';

const MEASUREMENT_ID_PATTERN = /^G-[A-Z0-9]+$/;

function measurementIdFromEnv(): string | undefined {
  const raw = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
  if (!raw || !MEASUREMENT_ID_PATTERN.test(raw)) return undefined;
  return raw;
}

export default function GoogleAnalytics() {
  const measurementId = measurementIdFromEnv();
  const pathname = usePathname();
  const isFirstPathEffect = useRef(true);

  useEffect(() => {
    trackAiReferralLanding();
    flushAnalyticsQueue();
  }, []);

  useEffect(() => {
    if (!measurementId || typeof window === 'undefined') return;

    const path = `${window.location.pathname}${window.location.search}`;
    if (isFirstPathEffect.current) {
      isFirstPathEffect.current = false;
      return;
    }

    if (typeof window.gtag !== 'function') return;
    window.gtag('config', measurementId, { page_path: path });
  }, [pathname, measurementId]);

  if (!measurementId) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        strategy="afterInteractive"
        onLoad={flushAnalyticsQueue}
      />
      <Script id="google-analytics" strategy="afterInteractive" onReady={flushAnalyticsQueue}>
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${measurementId}', {
            page_path: window.location.pathname + window.location.search,
          });
        `}
      </Script>
    </>
  );
}
