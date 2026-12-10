import { unstable_cache } from 'next/cache';
import { createAnonClient } from '@/lib/supabase/anon';

const COVERS_BUCKET = 'covers';

type PostCoverFields = {
  featured_image_path?: string | null;
  cms_id?: string | null;
};

/**
 * Resolves the hero/cover image for a blog post.
 * Published rows use featured_image_path directly.
 * Storage listing is only a fallback and is cached for an hour.
 */
const SCORING_COVER = '/awards/top5-pme-2026-card.webp';

function isScoringCover(src: string | null | undefined): boolean {
  return Boolean(src?.includes(SCORING_COVER));
}

/**
 * Scoring banner: pin the bitmap to the right edge so the frame crops the empty
 * left side and the seal's right edge stays visible. Height is unchanged.
 * object-position is also set inline because this file is outside Tailwind's
 * default scan, and a missing utility leaves the photo centered.
 */
export function blogCoverImageClass(src: string | null | undefined, extra = ''): string {
  const position = isScoringCover(src) ? 'object-right' : 'object-center';
  return ['object-cover', position, extra].filter(Boolean).join(' ');
}

export function blogCoverObjectPosition(src: string | null | undefined): 'right center' | 'center' {
  return isScoringCover(src) ? 'right center' : 'center';
}

export async function resolveBlogCoverImage(post: PostCoverFields): Promise<string | null> {
  const directPath = post.featured_image_path?.trim();
  if (directPath) return directPath;

  const cmsId = post.cms_id?.trim();
  if (!cmsId) return null;

  return getCachedCoverByCmsId(cmsId);
}

async function fetchCoverFromStorage(cmsId: string): Promise<string | null> {
  const supabase = createAnonClient();
  if (!supabase) return null;

  const { data: files, error } = await supabase.storage
    .from(COVERS_BUCKET)
    .list(cmsId, {
      limit: 20,
      sortBy: { column: 'created_at', order: 'desc' },
    });

  if (error || !files?.length) {
    return null;
  }

  const coverFile = files.find(
    (file) => file.name && (file.name.startsWith('cover-') || file.name.startsWith('cover.')),
  );
  if (!coverFile?.name) {
    return null;
  }

  const { data } = supabase.storage.from(COVERS_BUCKET).getPublicUrl(`${cmsId}/${coverFile.name}`);
  return data.publicUrl || null;
}

const getCachedCoverByCmsId = unstable_cache(fetchCoverFromStorage, ['blog-cover-storage'], {
  revalidate: 3600,
});
