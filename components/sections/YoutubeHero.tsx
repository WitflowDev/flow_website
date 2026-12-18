'use client';

import { useEffect, useRef, useState } from 'react';
import { getGoogleDriveVideoSrc } from '@/lib/googleDrive';
import {
  createSeamlessLoopHandlers,
  loadYoutubeIframeApi,
  type YoutubePlayerInstance,
} from '@/lib/youtubeIframeApi';

interface Props {
  videoId?: string;
  videoSrc?: string;
  driveFileId?: string;
  poster?: string;
  label?: string;
  title?: string;
  titleAccent?: string;
  description?: string;
}

const playerFrameClass =
  'absolute inset-0 overflow-hidden [container-type:size] [&_iframe]:pointer-events-none [&_iframe]:!absolute [&_iframe]:!left-1/2 [&_iframe]:!top-1/2 [&_iframe]:!block [&_iframe]:!max-h-none [&_iframe]:!max-w-none [&_iframe]:!-translate-x-1/2 [&_iframe]:!-translate-y-1/2 [&_iframe]:!border-0 [&_iframe]:![width:max(100cqw,calc(100cqh*16/9))] [&_iframe]:![height:max(100cqh,calc(100cqw*9/16))]';

const driveVideoClass =
  'pointer-events-none absolute inset-0 h-full w-full object-cover object-center';

export default function YoutubeHero({
  videoId,
  videoSrc,
  driveFileId,
  poster,
  label,
  title,
  titleAccent,
  description,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerMountRef = useRef<HTMLDivElement>(null);
  const driveVideoRef = useRef<HTMLVideoElement>(null);
  const playerRef = useRef<YoutubePlayerInstance | null>(null);
  const loopHandlersRef = useRef<ReturnType<typeof createSeamlessLoopHandlers> | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [playingSrc, setPlayingSrc] = useState<string | null>(null);
  const hasOverlayText = label || title || description;
  const usesLocalVideo = Boolean(videoSrc);
  const usesDrive = Boolean(driveFileId) && !usesLocalVideo;
  const inlineSrc = usesLocalVideo ? videoSrc ?? '' : usesDrive ? driveFileId ?? '' : '';
  const showVideoFrame = Boolean(inlineSrc) && playingSrc === inlineSrc;

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldLoad || usesDrive || usesLocalVideo || !videoId || !playerMountRef.current) return;

    let cancelled = false;

    loadYoutubeIframeApi()
      .then((YT) => {
        if (cancelled || !playerMountRef.current) return;

        const loopHandlers = createSeamlessLoopHandlers(YT);
        loopHandlersRef.current = loopHandlers;

        playerRef.current = new YT.Player(playerMountRef.current, {
          videoId,
          playerVars: {
            autoplay: 1,
            mute: 1,
            controls: 0,
            disablekb: 1,
            fs: 0,
            rel: 0,
            modestbranding: 1,
            playsinline: 1,
            iv_load_policy: 3,
            enablejsapi: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: loopHandlers.onReady,
            onStateChange: loopHandlers.onStateChange,
          },
        });
      })
      .catch(() => {
        // Keep the black placeholder if the API fails to load.
      });

    return () => {
      cancelled = true;
      loopHandlersRef.current?.destroy();
      loopHandlersRef.current = null;
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, [shouldLoad, usesDrive, usesLocalVideo, videoId]);

  useEffect(() => {
    if (!shouldLoad || (!usesDrive && !usesLocalVideo)) return;

    const video = driveVideoRef.current;
    if (!video) return;

    const onPlaying = () => setPlayingSrc(inlineSrc);
    const tryPlay = () => {
      video.defaultMuted = true;
      video.muted = true;
      video.setAttribute('playsinline', '');
      void video.play().catch(() => {});
    };

    video.addEventListener('playing', onPlaying);
    video.addEventListener('loadeddata', tryPlay);
    video.addEventListener('canplay', tryPlay);
    video.defaultMuted = true;
    video.muted = true;
    video.setAttribute('playsinline', '');
    video.load();
    tryPlay();

    return () => {
      video.removeEventListener('playing', onPlaying);
      video.removeEventListener('loadeddata', tryPlay);
      video.removeEventListener('canplay', tryPlay);
    };
  }, [shouldLoad, usesDrive, usesLocalVideo, driveFileId, videoSrc, inlineSrc]);

  return (
    <section className="relative w-full max-w-full overflow-hidden bg-gray-900">
      {hasOverlayText && (
        <div className="relative z-10 bg-white px-4 py-16 text-center lg:absolute lg:inset-0 lg:z-10 lg:flex lg:flex-col lg:justify-center lg:bg-transparent lg:px-12 lg:py-0 lg:text-left xl:px-20">
          <div className="mx-auto max-w-4xl lg:mx-0 lg:max-w-3xl">
            {label && (
              <p className="mb-4 text-xs uppercase tracking-widest text-gray-600 lg:text-white/60">{label}</p>
            )}
            {title && (
              <h1 className="mb-6 text-3xl font-bold leading-tight text-black sm:text-4xl lg:mb-4 lg:text-5xl lg:text-white xl:text-6xl">
                {title}{' '}
                {titleAccent && <span className="text-gray-500 lg:text-white/30">{titleAccent}</span>}
              </h1>
            )}
            {description && (
              <p className="mx-auto max-w-xl text-base leading-relaxed text-gray-700 lg:mx-0 lg:text-lg lg:text-white/80">
                {description}
              </p>
            )}
          </div>
        </div>
      )}

      <div ref={containerRef} className="relative w-full overflow-hidden pb-[56.25%] md:h-[clamp(460px,calc(56svh+120px),660px)] md:pb-0">
          <div className={playerFrameClass}>
            {poster ? (
              // eslint-disable-next-line @next/next/no-img-element -- same URL as the video poster so the first frame is not rewritten
              <img src={poster} alt="" className="absolute inset-0 h-full w-full object-cover object-center" />
            ) : null}
            {shouldLoad ? (
              <>
                {usesLocalVideo || usesDrive ? (
                  <video
                    ref={driveVideoRef}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    poster={poster}
                    aria-label={title || 'Hero video'}
                    className={`${driveVideoClass} ${showVideoFrame ? 'opacity-100' : 'opacity-0'}`}
                    src={usesLocalVideo ? videoSrc : getGoogleDriveVideoSrc(driveFileId!)}
                  />
                ) : (
                  <div
                    ref={playerMountRef}
                    className="absolute inset-0"
                    aria-label={title || 'Hero video'}
                  />
                )}
                <div className="absolute inset-0 z-[1]" aria-hidden tabIndex={-1} />
              </>
            ) : poster ? null : (
              <div className="absolute inset-0 bg-gray-900" aria-hidden />
            )}
          </div>

          <div className="absolute inset-y-0 left-0 w-2/3 bg-gradient-to-r from-black via-black/70 to-transparent pointer-events-none hidden lg:block" />
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />
      </div>
    </section>
  );
}
