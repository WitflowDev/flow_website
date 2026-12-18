import type { LocalizedText, ProjectGalleryImage } from '@/lib/supabase/database';

export type { ProjectGalleryImage };
export type ProjectGalleryLayout = ProjectGalleryImage['layout'];

function isLayout(value: unknown): value is ProjectGalleryLayout {
  return value === 'frame' || value === 'photo';
}

function readAlt(value: unknown): LocalizedText | null {
  if (!value || typeof value !== 'object') return null;
  const alt: LocalizedText = {};
  for (const [locale, text] of Object.entries(value)) {
    if (typeof text === 'string' && text.trim()) alt[locale] = text.trim();
  }
  if (!alt.pt && !alt.en && !alt.fr) return null;
  return alt;
}

/** Reads gallery_images from a project row. Missing column or bad rows yield an empty list. */
export function readProjectGalleryImages(value: unknown): ProjectGalleryImage[] {
  if (!Array.isArray(value)) return [];
  const images: ProjectGalleryImage[] = [];

  for (const item of value) {
    if (!item || typeof item !== 'object') continue;
    const row = item as Record<string, unknown>;
    const src = typeof row.src === 'string' ? row.src.trim() : '';
    const width = typeof row.width === 'number' ? row.width : 0;
    const height = typeof row.height === 'number' ? row.height : 0;
    const alt = readAlt(row.alt);
    if (!src.startsWith('/') || width <= 0 || height <= 0 || !isLayout(row.layout) || !alt) continue;
    images.push({ src, width, height, layout: row.layout, alt });
  }

  return images;
}

export function galleryAlt(image: ProjectGalleryImage, locale: string): string {
  return image.alt[locale] || image.alt.pt || image.alt.en || image.alt.fr || '';
}

/**
 * Landscape photos wide enough to take their own row.
 * Includes panoramas such as Witfy screens and the ZION atelier,
 * plus other wide shots such as the Witfy stage and ZION cards.
 * A 4:3 pair like Dom José stays side by side.
 * Narrow crops such as the 546px Ria shop window stay in the normal grid.
 */
export function isWideGalleryRow(image: { width: number; height: number }): boolean {
  if (image.height <= 0) return false;
  return image.width >= 1000 && image.width / image.height >= 1.39;
}
