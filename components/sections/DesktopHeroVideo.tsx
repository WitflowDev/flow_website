'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';

const DESKTOP_QUERY = '(min-width: 768px)';

function subscribeToDesktop(onStoreChange: () => void) {
  const media = window.matchMedia(DESKTOP_QUERY);
  media.addEventListener('change', onStoreChange);
  return () => media.removeEventListener('change', onStoreChange);
}

function desktopSnapshot() {
  return window.matchMedia(DESKTOP_QUERY).matches;
}

function serverSnapshot() {
  return false;
}

type DesktopHeroVideoProps = {
  src: string;
  poster: string;
};

export default function DesktopHeroVideo({ src, poster }: DesktopHeroVideoProps) {
  const isDesktop = useSyncExternalStore(subscribeToDesktop, desktopSnapshot, serverSnapshot);
  const [loadVideo, setLoadVideo] = useState(false);

  useEffect(() => {
    if (!isDesktop) return;

    const enable = () => setLoadVideo(true);
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(enable, { timeout: 2000 });
      return () => window.cancelIdleCallback(id);
    }

    const timeoutId = window.setTimeout(enable, 1500);
    return () => window.clearTimeout(timeoutId);
  }, [isDesktop]);

  return (
    <section className="hidden md:block relative w-full overflow-hidden bg-gray-900">
      <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- same URL as the video poster so the LCP frame is not rewritten */}
        <img
          src={poster}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {isDesktop && loadVideo ? (
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster={poster}
            className="absolute inset-0 h-full w-full object-cover"
          >
            <source src={src} type="video/mp4" />
          </video>
        ) : null}
      </div>
    </section>
  );
}
