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
/** Keep the Scoring banner pinned to its right edge. The frame crops the empty left side. */
export function blogCoverImageClass(src: string | null | undefined, extra = ''): string {
  const position = src?.includes('/awards/top5-pme-2026-card.webp') ? 'object-right' : 'object-center';
  return ['object-cover', position, extra].filter(Boolean).join(' ');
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
