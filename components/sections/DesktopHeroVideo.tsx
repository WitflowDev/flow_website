'use client';

import { useSyncExternalStore } from 'react';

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

  return (
    <section className="hidden md:block relative w-full overflow-hidden bg-gray-900">
      <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- poster URL must match the video poster so the LCP frame is not rewritten */}
        <img src={poster} alt="" className="absolute inset-0 h-full w-full object-cover" />
        {isDesktop ? (
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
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
