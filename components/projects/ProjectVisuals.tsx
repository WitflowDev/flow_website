'use client';

import Image from 'next/image';
import { useState } from 'react';
import { useDialogA11y } from '@/components/a11y/useDialogA11y';
import { isWideGalleryRow, type ProjectGalleryLayout } from '@/lib/projectGallery';

export type ProjectVisual = {
  src: string;
  width: number;
  height: number;
  alt: string;
  layout: ProjectGalleryLayout;
};

type ProjectVisualsProps = {
  images: ProjectVisual[];
  slug?: string;
  galleryLabel: string;
  closeLabel: string;
};

type GalleryMode = 'empty' | 'frame' | 'gallery';

type IndexedImage = {
  image: ProjectVisual;
  index: number;
};

function galleryMode(images: ProjectVisual[]): GalleryMode {
  if (images.length === 0) return 'empty';
  if (images.length === 1 && images[0].layout === 'frame') return 'frame';
  return 'gallery';
}

function naturalSizes(image: ProjectVisual, desktop: string): string {
  return `(max-width: 640px) min(100vw, ${image.width}px), min(${desktop}, ${image.width}px)`;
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

function GalleryImageButton({
  item,
  onOpen,
  priority,
  sizes,
  className,
  width,
}: {
  item: IndexedImage;
  onOpen: (index: number) => void;
  priority?: boolean;
  sizes: string;
  className: string;
  width?: number;
}) {
  const cap = item.image.width;
  return (
    <button
      type="button"
      className={className}
      style={width ? { width, maxWidth: '100%' } : { maxWidth: cap }}
      onClick={() => onOpen(item.index)}
    >
      <Image
        src={item.image.src}
        alt={item.image.alt}
        width={item.image.width}
        height={item.image.height}
        sizes={sizes}
        className="h-auto w-full max-w-full"
        priority={priority}
      />
    </button>
  );
}

function takeMatch(pool: IndexedImage[], token: string): IndexedImage | null {
  const found = pool.findIndex((item) => item.image.src.includes(token));
  if (found === -1) return null;
  const [item] = pool.splice(found, 1);
  return item ?? null;
}

function RiaEditorialGallery({
  images,
  galleryLabel,
  onOpen,
}: {
  images: ProjectVisual[];
  galleryLabel: string;
  onOpen: (index: number) => void;
}) {
  const pool = images.map((image, index) => ({ image, index }));
  const banner = takeMatch(pool, '/ria/02-banner');
  const cover = takeMatch(pool, '/ria/01-capa');
  const trio = [
    takeMatch(pool, '/ria/05-totem'),
    takeMatch(pool, '/ria/06-mupi'),
    takeMatch(pool, '/ria/07-cartaz'),
  ].filter((item): item is IndexedImage => item !== null);
  const montra = takeMatch(pool, '/ria/04-montra');
  const pair = [
    takeMatch(pool, '/ria/03-painel'),
    takeMatch(pool, '/ria/08-facebook'),
  ].filter((item): item is IndexedImage => item !== null);

  return (
    <div className="w-full max-w-full overflow-x-clip">
      <h2 className="mb-4 text-sm font-bold uppercase tracking-wide text-gray-500">{galleryLabel}</h2>
      <div className="flex flex-col gap-4">
        {banner ? (
          <GalleryImageButton
            item={banner}
            onOpen={onOpen}
            priority
            sizes={naturalSizes(banner.image, '64rem')}
            className="mx-auto block w-full text-left"
          />
        ) : null}
        {cover ? (
          <GalleryImageButton
            item={cover}
            onOpen={onOpen}
            sizes={naturalSizes(cover.image, `${cover.image.width}px`)}
            className="mx-auto block w-full text-left"
          />
        ) : null}
        {trio.length > 0 ? (
          <ul className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {trio.map((item) => (
              <li key={item.image.src} className="min-w-0">
                <GalleryImageButton
                  item={item}
                  onOpen={onOpen}
                  sizes={naturalSizes(item.image, '22rem')}
                  className="mx-auto block w-full text-left"
                />
              </li>
            ))}
          </ul>
        ) : null}
        {montra ? (
          <GalleryImageButton
            item={montra}
            onOpen={onOpen}
            sizes={naturalSizes(montra.image, `${montra.image.width}px`)}
            className="mx-auto block w-full text-left"
          />
        ) : null}
        {pair.length > 0 ? (
          <div className="flex min-w-0 flex-wrap items-center justify-center gap-4 rounded-2xl bg-neutral-50 p-6 sm:p-8">
            {pair.map((item) => (
              <GalleryImageButton
                key={item.image.src}
                item={item}
                onOpen={onOpen}
                sizes={`${item.image.width}px`}
                className="block min-w-0 max-w-full text-left"
                width={item.image.width}
              />
            ))}
          </div>
        ) : null}
        {pool.length > 0 ? (
          <DefaultGalleryList images={pool} onOpen={onOpen} />
        ) : null}
      </div>
    </div>
  );
}

function StackedGallery({
  images,
  galleryLabel,
  onOpen,
}: {
  images: ProjectVisual[];
  galleryLabel: string;
  onOpen: (index: number) => void;
}) {
  return (
    <div className="w-full max-w-full overflow-x-clip">
      <h2 className="mb-4 text-sm font-bold uppercase tracking-wide text-gray-500">{galleryLabel}</h2>
      <div className="flex flex-col gap-4">
        {images.map((image, index) => {
          const item = { image, index };
          return (
            <GalleryImageButton
              key={image.src}
              item={item}
              onOpen={onOpen}
              priority={index === 0}
              sizes={naturalSizes(image, `${image.width}px`)}
              className="mx-auto block w-full text-left"
            />
          );
        })}
      </div>
    </div>
  );
}

function UrlegfixGallery({
  images,
  galleryLabel,
  onOpen,
}: {
  images: ProjectVisual[];
  galleryLabel: string;
  onOpen: (index: number) => void;
}) {
  const pool = images.map((image, index) => ({ image, index }));
  const logo = takeMatch(pool, '/urlegfix/logotipo');
  const shopWindow = takeMatch(pool, '/urlegfix/montra');

  return (
    <div className="w-full max-w-full overflow-x-clip">
      <h2 className="mb-4 text-sm font-bold uppercase tracking-wide text-gray-500">{galleryLabel}</h2>
      <div className="flex flex-col gap-4">
        {logo ? (
          <GalleryImageButton
            item={logo}
            onOpen={onOpen}
            priority
            sizes={naturalSizes(logo.image, '64rem')}
            className="mx-auto block w-full text-left"
          />
        ) : null}
        {shopWindow ? (
          <GalleryImageButton
            item={shopWindow}
            onOpen={onOpen}
            sizes={naturalSizes(shopWindow.image, '64rem')}
            className="mx-auto block w-full text-left"
          />
        ) : null}
        {pool.length > 0 ? (
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {pool.map((item) => (
              <li key={item.image.src} className="min-w-0">
                <GalleryImageButton
                  item={item}
                  onOpen={onOpen}
                  sizes={naturalSizes(item.image, '32rem')}
                  className="mx-auto block w-full max-w-full text-left"
                />
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}

function groupClassName(count: number): string {
  if (count === 3) return 'grid grid-cols-1 gap-4 lg:grid-cols-3';
  return 'grid grid-cols-1 gap-4 sm:grid-cols-2';
}

function DefaultGalleryList({
  images,
  onOpen,
}: {
  images: IndexedImage[];
  onOpen: (index: number) => void;
}) {
  const rows: Array<{ type: 'full'; item: IndexedImage } | { type: 'group'; items: IndexedImage[] }> = [];
  let group: IndexedImage[] = [];
  const flush = () => {
    if (group.length === 0) return;
    rows.push({ type: 'group', items: group });
    group = [];
  };

  for (const item of images) {
    if (isWideGalleryRow(item.image)) {
      flush();
      rows.push({ type: 'full', item });
    } else {
      group.push(item);
    }
  }
  flush();

  return (
    <div className="flex flex-col gap-4">
      {rows.map((row) => {
        if (row.type === 'full' || row.items.length === 1) {
          const item = row.type === 'full' ? row.item : row.items[0];
          return (
            <GalleryImageButton
              key={item.image.src}
              item={item}
              onOpen={onOpen}
              priority={item.index === 0}
              sizes={naturalSizes(item.image, '64rem')}
              className="mx-auto block w-full text-left"
            />
          );
        }
        return (
          <ul key={row.items[0].image.src} className={groupClassName(row.items.length)}>
            {row.items.map((item) => (
              <li key={item.image.src} className="min-w-0">
                <GalleryImageButton
                  item={item}
                  onOpen={onOpen}
                  priority={item.index === 0}
                  sizes={naturalSizes(item.image, row.items.length === 3 ? '22rem' : '32rem')}
                  className="mx-auto block w-full max-w-full text-left"
                />
              </li>
            ))}
          </ul>
        );
      })}
    </div>
  );
}

export default function ProjectVisuals({ images, slug, galleryLabel, closeLabel }: ProjectVisualsProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const mode = galleryMode(images);
  const active = activeIndex !== null ? images[activeIndex] : null;

  const lightbox = active ? (
    <Lightbox image={active} label={galleryLabel} closeLabel={closeLabel} onClose={() => setActiveIndex(null)} />
  ) : null;

  if (mode === 'gallery' && (slug === 'ria' || slug === '100lixo' || slug === 'urlegfix')) {
    const gallery = (() => {
      switch (slug) {
        case 'ria':
          return <RiaEditorialGallery images={images} galleryLabel={galleryLabel} onOpen={setActiveIndex} />;
        case '100lixo':
          return <StackedGallery images={images} galleryLabel={galleryLabel} onOpen={setActiveIndex} />;
        case 'urlegfix':
          return <UrlegfixGallery images={images} galleryLabel={galleryLabel} onOpen={setActiveIndex} />;
        default: {
          const _never: never = slug;
          return _never;
        }
      }
    })();
    return (
      <>
        {gallery}
        {lightbox}
      </>
    );
  }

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
          <DefaultGalleryList
            images={images.map((image, index) => ({ image, index }))}
            onOpen={setActiveIndex}
          />
          {lightbox}
        </div>
      );
    default: {
      const _never: never = mode;
      return _never;
    }
  }
}
