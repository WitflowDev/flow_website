import { createAnonClient } from '@/lib/supabase/anon';

/**
 * Hero source files downloaded by scripts/prepare-hero-videos.mjs.
 * Pages currently embed YouTube; these stay allowed so the proxy is not open
 * and the known site files still resolve.
 */
const SITE_DRIVE_FILE_IDS = [
  '1L-iRc0FlBvlbfyUqWVjHUCsXnHuNOXTH',
  '1Tr6QxcGr7lIVGqMqEC9nI5T4fwZ0hByP',
] as const;

const CACHE_OK_MS = 5 * 60_000;
const CACHE_ERROR_MS = 30_000;

const DRIVE_URL_RE = /https?:\/\/(?:drive\.google\.com|drive\.usercontent\.google\.com)[^"'\\\s<>]*/gi;
const DRIVE_ID_RE = /(?:\/file\/d\/|[?&]id=)([a-zA-Z0-9_-]{10,128})/g;

type IdCache = { ids: Set<string>; expiresAt: number };

let cache: IdCache | null = null;
let pending: Promise<Set<string>> | null = null;

function extractDriveFileIds(value: unknown, into: Set<string>) {
  const text = typeof value === 'string' ? value : JSON.stringify(value ?? '');
  if (!text) return;

  DRIVE_URL_RE.lastIndex = 0;
  const urls = text.match(DRIVE_URL_RE);
  if (!urls) return;

  for (const url of urls) {
    DRIVE_ID_RE.lastIndex = 0;
    for (const match of url.matchAll(DRIVE_ID_RE)) {
      into.add(match[1]);
    }
  }
}

function addRows(rows: unknown[] | null, into: Set<string>) {
  for (const row of rows ?? []) extractDriveFileIds(row, into);
}

async function loadAllowedIds(): Promise<Set<string>> {
  const ids = new Set<string>(SITE_DRIVE_FILE_IDS);
  const supabase = createAnonClient();
  if (!supabase) {
    cache = { ids, expiresAt: Date.now() + CACHE_ERROR_MS };
    return ids;
  }

  const [projects, posts, videos] = await Promise.all([
    supabase.from('projects').select('gallery, content').eq('status', 'published'),
    supabase.from('blog_posts').select('content, excerpt').eq('status', 'published'),
    supabase.from('blog_posts').select('video_url').eq('status', 'published'),
  ]);

  let sawPublishedContent = false;

  if (projects.error) {
    console.error('Drive allowlist project lookup failed', projects.error.code);
  } else {
    sawPublishedContent = true;
    addRows(projects.data, ids);
  }

  if (posts.error) {
    console.error('Drive allowlist blog lookup failed', posts.error.code);
  } else {
    sawPublishedContent = true;
    addRows(posts.data, ids);
  }

  const videoColumnMissing = videos.error?.code === '42703' || videos.error?.code === 'PGRST204';
  if (videos.error && !videoColumnMissing) {
    console.error('Drive allowlist blog video_url lookup skipped', videos.error.code);
  } else if (!videos.error) {
    sawPublishedContent = true;
    addRows(videos.data, ids);
  }

  cache = {
    ids,
    expiresAt: Date.now() + (sawPublishedContent ? CACHE_OK_MS : CACHE_ERROR_MS),
  };
  return ids;
}

async function allowedIds(): Promise<Set<string>> {
  if (cache && Date.now() < cache.expiresAt) return cache.ids;
  if (!pending) {
    pending = loadAllowedIds().finally(() => {
      pending = null;
    });
  }
  return pending;
}

/** True when the id is on the site allowlist or inside published project/blog content. */
export async function isAllowedDriveFileId(fileId: string): Promise<boolean> {
  const ids = await allowedIds();
  return ids.has(fileId);
}
