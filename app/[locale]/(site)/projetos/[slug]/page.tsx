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
import { parseProjectProof } from '@/lib/projectProof';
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
import ProjectVisuals from '@/components/projects/ProjectVisuals';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { galleryAlt, readProjectGalleryImages } from '@/lib/projectGallery';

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

function ProofParagraphs({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="space-y-4">
      {paragraphs.map((paragraph, index) => (
        <p
          key={index}
          className="text-base leading-relaxed text-gray-700"
          dangerouslySetInnerHTML={{ __html: formatBoldHtml(paragraph) }}
        />
      ))}
    </div>
  );
}

function plainText(value: string): string {
  return value.replace(/<[^>]+>/g, ' ').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
}

function getYouTubeEmbedUrl(url: string): string | null {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)([^&?/]+)/
  );
  return match ? `https://www.youtube.com/embed/${match[1]}?autoplay=0&rel=0&playsinline=1` : null;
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
  const sectorValue = tags.length > 0
    ? tags.map((tag) => tag.label?.[locale] || tag.label?.pt || tag.key).join(', ')
    : navigationCategory
      ? categoryLabel
      : '';
  const yearValue = yearLabel || publishedYear;
  const proof = content.trim() && content.trim() !== summary.trim() ? parseProjectProof(content) : null;
  const galleryImages = readProjectGalleryImages(project.gallery_images).map((image) => ({
    src: image.src,
    width: image.width,
    height: image.height,
    layout: image.layout,
    alt: galleryAlt(image, locale),
  }));

  return (
    <div className="bg-white min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript([creativeWorkSchema, breadcrumbSchema, ...(videoSchema ? [videoSchema] : [])]) }} />

      <section className="bg-white px-4 pb-10 pt-24 md:pt-32">
        <div className="mx-auto max-w-5xl">
          <Breadcrumb
            items={[
              { name: tNav('home'), href: '/' },
              { name: categoryLabel, href: categoryHref },
              { name: title, href: projectHref },
            ]}
          />
          <h1 className="mb-8 text-4xl font-bold leading-tight text-black sm:text-5xl">{title}</h1>
          <dl className="mb-8 grid gap-4 sm:grid-cols-3">
            {project.client_name ? (
              <div>
                <dt className="text-xs font-bold uppercase tracking-wide text-gray-500">{t('client')}</dt>
                <dd className="mt-1 text-base text-black">{project.client_name}</dd>
              </div>
            ) : null}
            {sectorValue ? (
              <div>
                <dt className="text-xs font-bold uppercase tracking-wide text-gray-500">{t('sector')}</dt>
                <dd className="mt-1 text-base text-black">{sectorValue}</dd>
              </div>
            ) : null}
            {yearValue ? (
              <div>
                <dt className="text-xs font-bold uppercase tracking-wide text-gray-500">{t('year')}</dt>
                <dd className="mt-1 text-base text-black">{yearValue}</dd>
              </div>
            ) : null}
          </dl>
          {appliedServices.length > 0 ? (
            <div className="mb-8">
              <h2 className="text-sm font-bold uppercase tracking-wide text-gray-500">{t('services')}</h2>
              <ul className="mt-3 flex flex-col gap-2">
                {appliedServices.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="font-medium text-[#5b54a0] hover:underline">
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {summary ? (
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wide text-gray-500">{t('summary')}</h2>
              <p className="mt-3 text-lg leading-relaxed text-gray-700">{summary}</p>
            </div>
          ) : null}
        </div>
      </section>

      <section className="bg-white px-4 pb-16">
        <div className="mx-auto flex max-w-5xl flex-col gap-8">
          {proof?.mode === 'sections' ? (
            <div className="space-y-8">
              {proof.intro.length > 0 ? <ProofParagraphs paragraphs={proof.intro} /> : null}
              {proof.blocks.map((block) => (
                <article key={block.heading} className="border-l-4 border-[#5b54a0] pl-6">
                  <h2 className="mb-3 text-2xl font-bold text-black">{block.heading}</h2>
                  <ProofParagraphs paragraphs={block.paragraphs} />
                </article>
              ))}
            </div>
          ) : null}
          {proof?.mode === 'plain' ? <ProofParagraphs paragraphs={proof.paragraphs} /> : null}

          {galleryImages.length > 0 ? (
            <ProjectVisuals
              images={galleryImages}
              slug={ptSlug}
              galleryLabel={t('gallery')}
              closeLabel={t('closeGallery')}
            />
          ) : project.featured_image_path ? (
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src={project.featured_image_path}
                alt={title}
                fill
                sizes="(max-width: 768px) 100vw, 66vw"
                className="object-cover"
                priority
              />
            </div>
          ) : null}

          {embedUrl ? (
            <div className="mx-auto w-full md:max-w-[min(100%,calc((58svh+120px)*16_/_9))]">
              <div className="relative w-full overflow-hidden pb-[56.25%]">
                <iframe
                  src={embedUrl}
                  title={title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full border-0"
                />
              </div>
            </div>
          ) : null}
        </div>
      </section>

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
