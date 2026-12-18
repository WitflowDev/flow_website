'use client';

import { useEffect, useRef, useState } from 'react';

type DesktopHeroVideoProps = {
  src: string;
  poster: string;
  /** Homepage only: shorter desktop frame so the title and CTAs stay above the fold. */
  compact?: boolean;
};

function scheduleVideoLoad(enable: () => void) {
  if (typeof window.requestIdleCallback === 'function') {
    const id = window.requestIdleCallback(enable, { timeout: 2000 });
    return () => window.cancelIdleCallback(id);
  }

  const timeoutId = window.setTimeout(enable, 150);
  return () => window.clearTimeout(timeoutId);
}

export default function DesktopHeroVideo({ src, poster, compact = false }: DesktopHeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [loadVideo, setLoadVideo] = useState(false);
  const [playingSrc, setPlayingSrc] = useState<string | null>(null);
  const showVideoFrame = loadVideo && playingSrc === src;

  useEffect(() => scheduleVideoLoad(() => setLoadVideo(true)), []);

  useEffect(() => {
    if (!loadVideo) return;

    const video = videoRef.current;
    if (!video) return;

    const onPlaying = () => setPlayingSrc(src);
    video.addEventListener('playing', onPlaying);
    video.defaultMuted = true;
    video.muted = true;
    video.setAttribute('playsinline', '');
    video.load();
    void video.play().catch(() => {});

    return () => {
      video.removeEventListener('playing', onPlaying);
    };
  }, [loadVideo, src]);

  return (
    <section className="relative w-full max-w-full overflow-hidden bg-gray-900">
      <div
        className={
          compact
            ? 'relative w-full pb-[56.25%] md:h-[clamp(260px,38svh,390px)] md:pb-0'
            : 'relative w-full pb-[56.25%] md:h-[clamp(460px,calc(56svh+120px),660px)] md:pb-0'
        }
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- same URL as the video poster so the LCP frame is not rewritten */}
        <img
          src={poster}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-center md:object-[50%_38%]"
        />
        {loadVideo ? (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={poster}
            className={`absolute inset-0 h-full w-full object-cover object-center md:object-[50%_38%] ${showVideoFrame ? 'opacity-100' : 'opacity-0'}`}
          >
            <source src={src} type="video/mp4" />
          </video>
        ) : null}
      </div>
    </section>
  );
}
