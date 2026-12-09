import { MetadataRoute } from 'next';
import { unstable_rethrow } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { SERVICE_ITEM_HREF, SERVICE_PAGE_SLUGS } from '@/lib/serviceItemRoutes';
import { localizedContentAlternates, staticLanguageAlternates } from '@/lib/seo';
import { createClient } from '@/lib/supabase/server';
import { TEAM_MEMBER_SLUGS } from '@/app/[locale]/(site)/team/[slug]/page';

type ChangeFreq = 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';

export const dynamic = 'force-dynamic';

const MARTECH_PATHS = [
  'martech',
  ...Object.values(SERVICE_ITEM_HREF.martech).map((href) => href.replace(/^\/+/, '')),
];

function logSitemapError(source: string, error: unknown): void {
  if (error && typeof error === 'object') {
    const record = error as { message?: unknown; code?: unknown; details?: unknown; hint?: unknown };
    console.error('[sitemap] supabase query failed', {
      source,
      message: typeof record.message === 'string' ? record.message : 'unknown error',
      code: record.code ?? null,
      details: record.details ?? null,
      hint: record.hint ?? null,
    });
    return;
  }

  console.error('[sitemap] supabase query failed', {
    source,
    message: String(error),
  });
}

function buildUrls(
  path: string,
  priority: number,
  changeFrequency: ChangeFreq = 'weekly',
): MetadataRoute.Sitemap {
  const languages = staticLanguageAlternates(path);
  return routing.locales.map((locale) => ({
    url: languages[locale],
    changeFrequency,
    priority,
    alternates: { languages },
  }));
}

function lastModifiedFrom(updatedAt: string | null, publishedAt: string | null): Date | undefined {
  const raw = updatedAt || publishedAt;
  if (!raw) return undefined;
  const date = new Date(raw);
  if (Number.isNaN(date.getTime())) {
    console.error('[sitemap] invalid lastModified', { value: raw });
    return undefined;
  }
  return date;
}

function dynamicEntries(
  section: 'blog' | 'projetos',
  slugValue: unknown,
  lastModified: Date | undefined,
  priority: number,
): MetadataRoute.Sitemap {
  const languages = localizedContentAlternates(section, slugValue);
  return routing.locales.flatMap((locale) => {
    const url = languages[locale];
    if (!url) return [];
    return [{
      url,
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: 'monthly' as const,
      priority,
      alternates: { languages },
    }];
  });
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticUrls: MetadataRoute.Sitemap = [
    ...buildUrls('', 1.0, 'daily'),
    ...buildUrls('sobre-nos', 0.7, 'monthly'),
    ...buildUrls('servicos', 0.9, 'weekly'),
    ...SERVICE_PAGE_SLUGS.flatMap((slug) => buildUrls(`servicos/${slug}`, 0.8, 'monthly')),
    ...buildUrls('contactos', 0.7, 'monthly'),
    ...buildUrls('projetos', 0.8, 'weekly'),
    ...buildUrls('animacao', 0.9, 'weekly'),
    ...buildUrls('audiovisual', 0.9, 'weekly'),
    ...buildUrls('design', 0.9, 'weekly'),
    ...buildUrls('marketing', 0.9, 'weekly'),
    ...MARTECH_PATHS.flatMap((path) => buildUrls(path, path === 'martech' ? 0.9 : 0.8, 'weekly')),
    ...buildUrls('projetos-sociais', 0.8, 'monthly'),
    ...buildUrls('blog', 0.8, 'daily'),
    ...buildUrls('ecoris', 0.7, 'monthly'),
    ...buildUrls('30-days-website-campanha', 0.7, 'monthly'),
    ...TEAM_MEMBER_SLUGS.flatMap((slug) => buildUrls(`team/${slug}`, 0.6, 'monthly')),
  ];

  let blogUrls: MetadataRoute.Sitemap = [];
  let projectUrls: MetadataRoute.Sitemap = [];

  try {
    const supabase = await createClient();
    if (!supabase) {
      console.error('[sitemap] supabase client unavailable', { source: 'createClient' });
    } else {
      const { data: posts, error: postsError } = await supabase
        .from('blog_posts')
        .select('slug, updated_at, published_at')
        .eq('status', 'published')
        .order('published_at', { ascending: false });

      if (postsError) {
        logSitemapError('blog_posts', postsError);
      } else if (posts) {
        blogUrls = posts.flatMap((post) => dynamicEntries(
          'blog',
          post.slug,
          lastModifiedFrom(post.updated_at, post.published_at),
          0.7,
        ));
      }

      const { data: projects, error: projectsError } = await supabase
        .from('projects')
        .select('slug, updated_at, published_at')
        .eq('status', 'published')
        .order('published_at', { ascending: false });

      if (projectsError) {
        logSitemapError('projects', projectsError);
      } else if (projects) {
        projectUrls = projects.flatMap((project) => dynamicEntries(
          'projetos',
          project.slug,
          lastModifiedFrom(project.updated_at, project.published_at),
          0.8,
        ));
      }
    }
  } catch (error) {
    unstable_rethrow(error);
    logSitemapError('dynamic-urls', error);
  }

  return [...staticUrls, ...blogUrls, ...projectUrls];
}
