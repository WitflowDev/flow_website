'use client';

import Image from 'next/image';
import { useState } from 'react';
import { useDialogA11y } from '@/components/a11y/useDialogA11y';
import type { ProjectGalleryLayout } from '@/lib/projectGallery';

export type ProjectVisual = {
  src: string;
  width: number;
  height: number;
  alt: string;
  layout: ProjectGalleryLayout;
};

type ProjectVisualsProps = {
  images: ProjectVisual[];
  galleryLabel: string;
  closeLabel: string;
};

type GalleryMode = 'empty' | 'frame' | 'gallery';

function galleryMode(images: ProjectVisual[]): GalleryMode {
  if (images.length === 0) return 'empty';
  if (images.length === 1 && images[0].layout === 'frame') return 'frame';
  return 'gallery';
}

function Lightbox({
  image,
  label,
  closeLabel,
  onClose,
}: {
  image: ProjectVisual;
  label: string;
  closeLabel: string;
  onClose: () => void;
}) {
  const containerRef = useDialogA11y(true, onClose);

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      tabIndex={-1}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      onClick={onClose}
    >
      <div className="flex max-h-full max-w-full flex-col items-end gap-3" onClick={(event) => event.stopPropagation()}>
        <button
          type="button"
          onClick={onClose}
          className="bg-white px-3 py-2 text-sm font-semibold text-black"
        >
          {closeLabel}
        </button>
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={`${image.width}px`}
          className="h-auto max-h-[80vh] w-auto max-w-full"
          style={{ maxWidth: image.width }}
        />
      </div>
    </div>
  );
}

export default function ProjectVisuals({ images, galleryLabel, closeLabel }: ProjectVisualsProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const mode = galleryMode(images);
  const active = activeIndex !== null ? images[activeIndex] : null;

  const lightbox = active ? (
    <Lightbox image={active} label={galleryLabel} closeLabel={closeLabel} onClose={() => setActiveIndex(null)} />
  ) : null;

  switch (mode) {
    case 'empty':
      return null;
    case 'frame': {
      const image = images[0];
      return (
        <div className="w-full max-w-full overflow-x-clip">
          <button
            type="button"
            className="mx-auto block w-full max-w-2xl text-left"
            style={{ maxWidth: `min(${image.width}px, 42rem)` }}
            onClick={() => setActiveIndex(0)}
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes={`(max-width: ${image.width}px) 100vw, ${image.width}px`}
              className="h-auto w-full max-w-full"
              priority
            />
          </button>
          {lightbox}
        </div>
      );
    }
    case 'gallery':
      return (
        <div className="w-full max-w-full overflow-x-clip">
          <h2 className="mb-4 text-sm font-bold uppercase tracking-wide text-gray-500">{galleryLabel}</h2>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {images.map((image, index) => (
              <li key={image.src} className="min-w-0">
                <button
                  type="button"
                  className="mx-auto block w-full max-w-full text-left"
                  style={{ maxWidth: image.width }}
                  onClick={() => setActiveIndex(index)}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    sizes={`(max-width: 640px) min(100vw, ${image.width}px), min(32rem, ${image.width}px)`}
                    className="h-auto w-full max-w-full"
                    priority={index === 0}
                  />
                </button>
              </li>
            ))}
          </ul>
          {lightbox}
        </div>
      );
    default: {
      const _never: never = mode;
      return _never;
    }
  }
}
