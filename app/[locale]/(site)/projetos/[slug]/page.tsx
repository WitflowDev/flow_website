import type { Metadata } from 'next';
import Image from 'next/image';
import { cache } from 'react';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { createAnonClient } from '@/lib/supabase/anon';
import { throwSupabaseError } from '@/lib/supabase/errors';
import { Link } from '@/i18n/routing';
import { getPageMetadata, creativeWorkJsonLd, breadcrumbJsonLd, jsonLdScript, getSiteUrl, localizedContentAlternates, videoObjectJsonLd, youtubeVideoId } from '@/lib/seo';
import { appliedServicesForProject } from '@/lib/internalLinks';
import { ServiceLinks } from '@/components/sections/RelatedWork';
import { formatBoldHtml } from '@/lib/formatBoldHtml';
import { normalizeProjectYear, yearFromPublishedAt } from '@/lib/projectYear';
import {
  categoryPageHref,
  categoryPageLabel,
  fetchAdjacentProjectsInCategory,
  projectAboutEntities,
  projectDetailHref,
  resolveProjectNavigationCategory,
} from '@/lib/projectCategoryNavigation';
import Breadcrumb from '@/components/ui/Breadcrumb';

const SITE_URL = getSiteUrl();

export const revalidate = 300;

const PROJECT_SELECT = `
  *,
  project_project_tags (
    project_tags ( id, key, label )
  )
` as const;

function requireAnonClient(source: string) {
  const supabase = createAnonClient();
  if (!supabase) {
    console.error(`${source} supabase client unavailable`);
    throw new Error('Supabase client is not configured');
  }
  return supabase;
}

const getPublishedProject = cache(async (locale: string, slug: string) => {
  const supabase = requireAnonClient('[projetos/slug]');
  const { data: project, error } = await supabase
    .from('projects')
    .select(PROJECT_SELECT)
    .eq(`slug->>${locale}`, slug)
    .eq('status', 'published')
    .limit(1)
    .maybeSingle();

  if (error) throwSupabaseError('[projetos/slug] failed to load project', error);
  return project;
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const project = await getPublishedProject(locale, slug);
  if (!project) notFound();

  const title       = project.title[locale]   || project.title['pt']   || 'Projeto';
  const description = project.summary?.[locale] || project.summary?.['pt'] || '';
  const canonicalSlug = project.slug?.[locale] || slug;

  return getPageMetadata(locale, {
    title,
    description,
    path: `projetos/${canonicalSlug}`,
    image: project.featured_image_path || undefined,
    languages: localizedContentAlternates('projetos', project.slug),
  });
}

function schemaDate(value: string | null | undefined): string | undefined {
  if (!value) return undefined;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return undefined;
  return date.toISOString().slice(0, 10);
}

function plainText(value: string): string {
  return value.replace(/<[^>]+>/g, ' ').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
}

function getYouTubeEmbedUrl(url: string): string | null {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)([^&?/]+)/
  );
  return match ? `https://www.youtube.com/embed/${match[1]}?autoplay=0&rel=0` : null;
}

export default async function ProjectDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; slug: string }>;
  searchParams: Promise<{ categoria?: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const { categoria } = await searchParams;
  const t = await getTranslations({ locale, namespace: 'projectDetail' });
  const tNav = await getTranslations({ locale, namespace: 'nav' });
  const tAuthority = await getTranslations({ locale, namespace: 'authority' });
  const project = await getPublishedProject(locale, slug);
  if (!project) notFound();
  const supabase = requireAnonClient('[projetos/slug]');

  const title     = project.title?.[locale]   || project.title?.['pt']   || 'Projeto';
  const summary   = project.summary?.[locale] || project.summary?.['pt'] || '';
  const content = String(project.content?.[locale] ?? project.content?.['pt'] ?? '');
  const yearLabel = normalizeProjectYear(project.year_label);

  const videoUrl: string | null = project.gallery?.video_url || null;
  const embedUrl = videoUrl ? getYouTubeEmbedUrl(videoUrl) : null;

  const tags = project.project_project_tags
    .map((row) => row.project_tags)
    .filter((tag) => tag !== null);

  const publishedYear = project.published_at ? yearFromPublishedAt(project.published_at) : '';
  const ptSlug = project.slug?.pt || slug;
  const tagKeys = tags.map((tag) => tag.key);
  const navigationCategory = resolveProjectNavigationCategory(ptSlug, tagKeys, categoria);

  let prevProject: { title: Record<string, string>; slug: Record<string, string> } | null = null;
  let nextProject: { title: Record<string, string>; slug: Record<string, string> } | null = null;

  if (navigationCategory) {
    const adjacent = await fetchAdjacentProjectsInCategory(supabase, ptSlug, navigationCategory);
    prevProject = adjacent.prev;
    nextProject = adjacent.next;
  }

  const creativeWorkSchema = creativeWorkJsonLd({
    name: title,
    description: summary,
    url: `${SITE_URL}/${locale}/projetos/${slug}`,
    image: project.featured_image_path || undefined,
    dateCreated: project.published_at || undefined,
    sponsorName: project.client_name || undefined,
    about: projectAboutEntities(locale, navigationCategory, tagKeys),
  });

  const categoryHref = navigationCategory ? categoryPageHref(navigationCategory) : '/projetos';
  const categoryLabel = navigationCategory
    ? categoryPageLabel(navigationCategory, locale)
    : t('backToProjects');
  const projectHref = projectDetailHref(slug, navigationCategory ?? undefined);

  const breadcrumbSchema = breadcrumbJsonLd([
    { name: 'Flow Productions', url: `${SITE_URL}/${locale}` },
    { name: categoryLabel, url: `${SITE_URL}/${locale}${categoryHref}` },
    { name: title, url: `${SITE_URL}/${locale}${projectHref}` },
  ]);
  const youtubeId = videoUrl ? youtubeVideoId(videoUrl) : null;
  const uploadDate = schemaDate(project.published_at) ?? (/^\d{4}$/.test(yearLabel) ? `${yearLabel}-01-01` : undefined);
  const videoDescription = plainText(summary) || plainText(content) || title;
  const videoSchema = youtubeId && uploadDate
    ? videoObjectJsonLd({
        name: title,
        description: videoDescription,
        videoId: youtubeId,
        uploadDate,
        pageUrl: `${SITE_URL}/${locale}/projetos/${slug}`,
      })
    : null;
  const appliedServices = appliedServicesForProject(locale, navigationCategory, tagKeys);

  return (
    <div className="bg-white min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript([creativeWorkSchema, breadcrumbSchema, ...(videoSchema ? [videoSchema] : [])]) }} />

      {/* Header: title centered over image area, then two-column — meta left, image right */}
      <section className="pt-24 md:pt-32 pb-0 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <Breadcrumb
            items={[
              { name: tNav('home'), href: '/' },
              { name: categoryLabel, href: categoryHref },
              { name: title, href: projectHref },
            ]}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-start">
            {/* Title: centered over the 2-col image area on desktop */}
            <h1 className="text-4xl sm:text-5xl font-bold text-black leading-tight text-center mb-8 md:mb-12 md:col-start-2 md:col-span-2">
              {title}
            </h1>
            {/* Left: meta */}
            <div className="md:col-span-1">
              {/* Meta */}
              <div className="space-y-3">
                {project.client_name && (
                  <div className="flex items-baseline gap-4">
                    <span className="text-sm font-bold text-black w-20">{t('client')}</span>
                    <span className="text-sm text-gray-500">{project.client_name}</span>
                  </div>
                )}
                {yearLabel && (
                  <div className="flex items-baseline gap-4">
                    <span className="text-sm font-bold text-black w-20">{t('year')}</span>
                    <span className="text-sm text-gray-500">{yearLabel}</span>
                  </div>
                )}
                {!yearLabel && publishedYear && (
                  <div className="flex items-baseline gap-4">
                    <span className="text-sm font-bold text-black w-20">{t('year')}</span>
                    <span className="text-sm text-gray-500">{publishedYear}</span>
                  </div>
                )}
                {tags.length > 0 && (
                  <div className="flex items-baseline gap-4">
                    <span className="text-sm font-bold text-black w-20">{t('category')}</span>
                    <span className="text-sm text-gray-500">
                      {tags.map(tag => tag.label?.[locale] || tag.label?.['pt'] || tag.key).join(', ')}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Right: featured image + video + description stacked */}
            <div className="flex flex-col gap-4 md:col-span-2">
              {project.featured_image_path && (
                <div className="overflow-hidden relative w-full aspect-[4/3]">
                  <Image
                    src={project.featured_image_path}
                    alt={title}
                    fill
                    sizes="(max-width: 768px) 100vw, 66vw"
                    className="object-cover"
                    priority
                  />
                </div>
              )}

              {(summary || content) && (
                <div className="space-y-4">
                  {summary ? (
                    <p className="text-base leading-relaxed text-gray-700">{summary}</p>
                  ) : null}
                  {content && content.trim() !== summary.trim() ? (
                    <div className="space-y-4">
                      {content.split('\n\n').map((paragraph: string, index: number) => (
                        <p
                          key={index}
                          className="text-sm leading-relaxed text-gray-600"
                          dangerouslySetInnerHTML={{ __html: formatBoldHtml(paragraph) }}
                        />
                      ))}
                    </div>
                  ) : null}
                </div>
              )}

              {embedUrl && (
                <div className="relative w-full aspect-video overflow-hidden">
                  <iframe
                    src={embedUrl}
                    title={title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 pb-4">
        <ServiceLinks title={tAuthority('appliedTitle')} links={appliedServices} />
      </div>

      {/* Prev / Next navigation within same category */}
      {(prevProject || nextProject) && (
        <nav className="border-t border-gray-100 mt-16">
          <div className="max-w-5xl mx-auto px-4 py-8 flex items-stretch justify-between gap-4">
            {prevProject ? (
              <Link
                href={projectDetailHref(
                  prevProject.slug?.[locale] || prevProject.slug?.['pt'] || '',
                  navigationCategory ?? undefined
                )}
                className="group flex items-center gap-3 text-left max-w-[45%]"
              >
                <span className="shrink-0 text-gray-600 group-hover:text-black transition-colors text-xl leading-none">←</span>
                <span className="flex flex-col">
                  <span className="text-xs text-gray-600 uppercase tracking-wider mb-1">{t('previousProject')}</span>
                  <span className="text-sm font-semibold text-black group-hover:text-gray-500 transition-colors leading-snug line-clamp-2">
                    {prevProject.title?.[locale] || prevProject.title?.['pt'] || ''}
                  </span>
                </span>
              </Link>
            ) : (
              <div />
            )}

            {nextProject ? (
              <Link
                href={projectDetailHref(
                  nextProject.slug?.[locale] || nextProject.slug?.['pt'] || '',
                  navigationCategory ?? undefined
                )}
                className="group flex items-center gap-3 text-right max-w-[45%] ml-auto"
              >
                <span className="flex flex-col items-end">
                  <span className="text-xs text-gray-600 uppercase tracking-wider mb-1">{t('nextProject')}</span>
                  <span className="text-sm font-semibold text-black group-hover:text-gray-500 transition-colors leading-snug line-clamp-2">
                    {nextProject.title?.[locale] || nextProject.title?.['pt'] || ''}
                  </span>
                </span>
                <span className="shrink-0 text-gray-600 group-hover:text-black transition-colors text-xl leading-none">→</span>
              </Link>
            ) : (
              <div />
            )}
          </div>
        </nav>
      )}
    </div>
  );
}
