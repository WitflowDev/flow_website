import type { Metadata } from 'next';
import Image from 'next/image';
import { cache } from 'react';
import { notFound, permanentRedirect } from 'next/navigation';
import { Link, routing } from '@/i18n/routing';
import { createAnonClient } from '@/lib/supabase/anon';
import { throwSupabaseError } from '@/lib/supabase/errors';
import { getPageMetadata, articleJsonLd, breadcrumbJsonLd, jsonLdScript, getSiteUrl, getDefaultOgImageUrl, localizedContentAlternates, personId, youtubeVideoId } from '@/lib/seo';
import { getGoogleDriveFileId, getGoogleDrivePreviewUrl } from '@/lib/googleDrive';
import type { LocalizedText } from '@/lib/supabase/database';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { marked } from 'marked';
import RegisterSlugMap from '@/components/blog/RegisterSlugMap';
import { teamMemberSlugForAuthor } from '@/app/[locale]/(site)/team/[slug]/page';
import { relatedServicesForArticle } from '@/lib/internalLinks';
import { ServiceLinks } from '@/components/sections/RelatedWork';
import { resolveBlogAuthor } from '@/lib/blogAuthor';
import { blogCoverImageClass, blogCoverObjectPosition, resolveBlogCoverImage } from '@/lib/blogCoverImage';
import { sanitizeBlogHtml } from '@/lib/sanitizeBlogHtml';

const SITE_URL = getSiteUrl();

export const revalidate = 300;

const BLOG_POST_SELECT =
  'id, title, excerpt, content, featured_image_path, cms_id, media_type, video_url, published_at, updated_at, author, author_name, author_job_title, author_bio, author_avatar_url, slug, seo_title, meta_description' as const;

const blogImageFrameClass =
  'relative aspect-video w-full overflow-hidden bg-gray-200 md:aspect-auto md:h-[clamp(320px,calc(46svh+80px),520px)]';
const blogVideoFrameClass =
  'relative mx-auto aspect-video w-full overflow-hidden bg-black md:h-[clamp(320px,calc(46svh+80px),520px)] md:w-auto md:max-w-full';

function localeBlogRedirectPath(
  locale: string,
  requestedSlug: string,
  slugMap: { [key: string]: string } | null | undefined,
): string | null {
  const canonical = slugMap?.[locale];
  if (!canonical || canonical === requestedSlug) return null;
  return `/${locale}/blog/${encodeURIComponent(canonical)}`;
}

function requireAnonClient(source: string) {
  const supabase = createAnonClient();
  if (!supabase) {
    console.error(`${source} supabase client unavailable`);
    throw new Error('Supabase client is not configured');
  }
  return supabase;
}

export async function generateStaticParams() {
  const supabase = requireAnonClient('[blog/slug] generateStaticParams');
  const { data, error } = await supabase
    .from('blog_posts')
    .select('slug')
    .eq('status', 'published');
  if (error) throwSupabaseError('[blog/slug] failed to list slugs for static params', error);

  const params: { locale: string; slug: string }[] = [];
  const seen = new Set<string>();

  for (const post of data ?? []) {
    for (const locale of routing.locales) {
      const slug = post.slug?.[locale];
      if (!slug) continue;
      const key = `${locale}/${slug}`;
      if (seen.has(key)) continue;
      seen.add(key);
      params.push({ locale, slug });
    }
  }

  return params;
}

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function isUuid(s: string): boolean {
  return UUID_REGEX.test(s);
}

const getPublishedBlogPost = cache(async (locale: string, slug: string) => {
  const supabase = requireAnonClient('[blog/slug]');

  const byLocaleSlug = await supabase
    .from('blog_posts')
    .select(BLOG_POST_SELECT)
    .eq(`slug->>${locale}`, slug)
    .eq('status', 'published')
    .maybeSingle();
  if (byLocaleSlug.error) throwSupabaseError('[blog/slug] failed to load post', byLocaleSlug.error);

  if (byLocaleSlug.data) {
    return { redirectPath: null, post: byLocaleSlug.data };
  }

  for (const candidate of routing.locales) {
    if (candidate === locale) continue;
    const byOtherSlug = await supabase
      .from('blog_posts')
      .select(BLOG_POST_SELECT)
      .eq(`slug->>${candidate}`, slug)
      .eq('status', 'published')
      .maybeSingle();
    if (byOtherSlug.error) throwSupabaseError('[blog/slug] failed to load post', byOtherSlug.error);
    if (byOtherSlug.data) {
      return {
        redirectPath: localeBlogRedirectPath(locale, slug, byOtherSlug.data.slug),
        post: byOtherSlug.data,
      };
    }
  }

  if (isUuid(slug)) {
    const byId = await supabase
      .from('blog_posts')
      .select(BLOG_POST_SELECT)
      .eq('id', slug)
      .eq('status', 'published')
      .maybeSingle();
    if (byId.error) throwSupabaseError('[blog/slug] failed to load post by id', byId.error);
    if (byId.data) {
      return { redirectPath: null, post: byId.data };
    }
  }

  return { redirectPath: null, post: null };
});

function requireBlogPost(lookup: Awaited<ReturnType<typeof getPublishedBlogPost>>) {
  if (lookup.redirectPath) permanentRedirect(lookup.redirectPath);
  if (!lookup.post) notFound();
  return lookup.post;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const post = requireBlogPost(await getPublishedBlogPost(locale, slug));

  const title = post.seo_title?.[locale] || post.seo_title?.pt || post.title?.[locale] || post.title?.pt || '';
  const description = post.meta_description?.[locale] || post.meta_description?.pt || post.excerpt?.[locale] || post.excerpt?.pt || '';
  const canonicalSlug = post.slug?.[locale] || slug;
  const coverImage = await resolveBlogCoverImage(post);
  const languages = localizedContentAlternates('blog', post.slug);
  return getPageMetadata(locale, {
    title,
    description,
    path: `blog/${canonicalSlug}`,
    image: coverImage || undefined,
    type: 'article',
    publishedTime: post.published_at || undefined,
    modifiedTime: post.updated_at || undefined,
    languages,
  });
}

function formatDate(dateStr: string, locale: string): string {
  return new Date(dateStr).toLocaleDateString(
    locale === 'pt' ? 'pt-PT' : locale === 'fr' ? 'fr-FR' : 'en-GB',
    { year: 'numeric', month: 'long', day: 'numeric' },
  );
}

function labelText(label: LocalizedText | null | undefined, locale: string): string | null {
  if (!label) return null;
  return label[locale] || label.pt || null;
}

async function loadBlogTagLabels(
  supabase: NonNullable<ReturnType<typeof createAnonClient>>,
  postId: string,
  locale: string,
): Promise<string[]> {
  const { data, error } = await supabase
    .from('blog_post_tags')
    .select('blog_tags ( label )')
    .eq('post_id', postId);

  if (error || !data) {
    if (error) console.error('[blog/slug] failed to load tags', error.code);
    return [];
  }

  return data.flatMap((row) => {
    const tags = row.blog_tags;
    const label = Array.isArray(tags) ? tags[0]?.label : tags?.label;
    const text = labelText(label, locale);
    return text ? [text] : [];
  });
}

function BlogFeaturedMedia({
  title,
  coverImage,
  mediaType,
  videoUrl,
}: {
  title: string;
  coverImage: string | null;
  mediaType: string | null;
  videoUrl: string | null;
}) {
  const showVideo = mediaType === 'video' && Boolean(videoUrl);
  if (!showVideo && !coverImage) return null;

  if (showVideo && videoUrl) {
    const youtubeId = youtubeVideoId(videoUrl);
    const drivePreview = !youtubeId && /drive\.google\.com/.test(videoUrl)
      ? getGoogleDrivePreviewUrl(getGoogleDriveFileId(videoUrl))
      : null;
    const frameSrc = youtubeId ? `https://www.youtube.com/embed/${youtubeId}` : drivePreview;

    if (frameSrc) {
      return (
        <div className="mx-auto mt-8 max-w-4xl px-4">
          <div className={blogVideoFrameClass}>
            <iframe
              src={frameSrc}
              title={title}
              className="absolute inset-0 h-full w-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      );
    }

    return (
      <div className="mx-auto mt-8 max-w-4xl px-4">
        <div className={blogVideoFrameClass}>
          <video
            src={videoUrl}
            controls
            playsInline
            preload="metadata"
            poster={coverImage ?? undefined}
            className="absolute inset-0 h-full w-full object-contain"
          />
        </div>
      </div>
    );
  }

  if (!coverImage) return null;

  return (
    <div className="mx-auto mt-8 max-w-4xl px-4">
      <div className={blogImageFrameClass}>
        <Image
          src={coverImage}
          alt={title}
          fill
          sizes="(max-width: 896px) 100vw, 896px"
          className={blogCoverImageClass(coverImage)}
          style={{ objectPosition: blogCoverObjectPosition(coverImage) }}
          priority
        />
      </div>
    </div>
  );
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'blog' });
  const tNav = await getTranslations({ locale, namespace: 'nav' });
  const tAuthority = await getTranslations({ locale, namespace: 'authority' });
  const post = requireBlogPost(await getPublishedBlogPost(locale, slug));
  const supabase = requireAnonClient('[blog/slug]');
  const tagLabels = await loadBlogTagLabels(supabase, post.id, locale);

  const { data: relatedRows, error: relatedError } = await supabase
    .from('blog_posts')
    .select('id, slug, title, featured_image_path, cms_id')
    .eq('status', 'published')
    .order('published_at', { ascending: false })
    .limit(20);
  if (relatedError) throwSupabaseError('[blog/slug] failed to load related posts', relatedError);

  const allPosts = await Promise.all(
    (relatedRows ?? []).map(async (related) => ({
      ...related,
      coverImage: await resolveBlogCoverImage(related),
    })),
  );

  const title = post.title?.[locale] || post.title?.pt || '';
  const excerpt = post.excerpt?.[locale] || post.excerpt?.pt || '';
  const contentRaw = post.content?.[locale] || post.content?.pt || '';
  const rendered = contentRaw && !contentRaw.trimStart().startsWith('<')
    ? await marked(contentRaw, { gfm: true, breaks: true })
    : contentRaw;
  const content = sanitizeBlogHtml(rendered);
  const coverImage = await resolveBlogCoverImage(post);
  const seoImage = coverImage || getDefaultOgImageUrl();
  const author = resolveBlogAuthor(post, locale);
  const memberSlug = author?.name ? teamMemberSlugForAuthor(author.name) : null;
  const authorUrl = memberSlug ? `${SITE_URL}/${locale}/team/${memberSlug}` : undefined;
  const relatedServices = relatedServicesForArticle(locale, `${title}\n${excerpt}\n${contentRaw}`);

  const currentIndex = allPosts.findIndex((p) =>
    isUuid(slug) ? p.id === slug : (p.slug?.[locale] === slug || p.slug?.pt === slug)
  );
  const nextPost = allPosts[(currentIndex + 1) % allPosts.length] || null;
  const alsoLike = allPosts.filter((_, i) => i !== currentIndex).slice(0, 2);

  const canonicalSlug = post.slug?.[locale] || post.slug?.pt || post.slug?.en || post.slug?.fr || slug;

  const articleSchema = articleJsonLd({
    title,
    description: excerpt,
    url: `${SITE_URL}/${locale}/blog/${canonicalSlug}`,
    image: seoImage,
    datePublished: post.published_at || undefined,
    dateModified: post.updated_at || undefined,
    authorName: author?.name || undefined,
    authorUrl,
    authorId: memberSlug ? personId(memberSlug) : undefined,
  });

  const breadcrumbSchema = breadcrumbJsonLd([
    { name: 'Flow Productions', url: `${SITE_URL}/${locale}` },
    { name: 'Blog', url: `${SITE_URL}/${locale}/blog` },
    { name: title, url: `${SITE_URL}/${locale}/blog/${canonicalSlug}` },
  ]);

  return (
    <div className="bg-white min-h-screen">
      <RegisterSlugMap slugMap={post.slug ?? {}} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript([articleSchema, breadcrumbSchema]) }} />

      <header className="mx-auto max-w-4xl px-4 pb-2 pt-8 md:pt-12">
        <Breadcrumb
          items={[
            { name: tNav('home'), href: '/' },
            { name: tNav('blog'), href: '/blog' },
            { name: title, href: `/blog/${canonicalSlug}` },
          ]}
        />

        {tagLabels.length > 0 ? (
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#5b54a0]">
            {tagLabels.join(' · ')}
          </p>
        ) : null}
        <h1 className="mb-6 break-words text-2xl font-bold leading-tight text-black sm:text-3xl md:text-4xl lg:text-5xl">
          {title}
        </h1>
        {excerpt ? (
          <p className="mb-6 text-lg leading-relaxed text-gray-600">{excerpt}</p>
        ) : null}
        {post.published_at || author?.name ? (
          <p className="text-sm text-gray-600">
            {post.published_at ? <time dateTime={post.published_at}>{formatDate(post.published_at, locale)}</time> : null}
            {post.published_at && author?.name ? ' · ' : null}
            {author?.name ? (
              memberSlug ? (
                <Link href={`/team/${memberSlug}`} className="font-semibold text-black hover:text-[#5b54a0]">
                  {author.name}
                </Link>
              ) : (
                <span className="font-semibold text-black">{author.name}</span>
              )
            ) : null}
          </p>
        ) : null}
      </header>

      <BlogFeaturedMedia
        title={title}
        coverImage={coverImage}
        mediaType={post.media_type}
        videoUrl={post.video_url}
      />

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 pt-10 md:pt-12 pb-14">
        {locale !== 'pt' && !post.content?.[locale] && post.content?.pt && (
          <p className="text-sm text-gray-600 italic mb-6 border-l-2 border-gray-200 pl-3">
            {t('contentLanguageNotice')}
          </p>
        )}
        {content ? (
          <div
            className="blog-content prose prose-base max-w-none text-gray-700 leading-relaxed
              prose-headings:font-bold prose-headings:text-black
              prose-p:mb-4 prose-strong:text-black"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        ) : !excerpt ? (
          <p className="text-gray-600">{t('contentComingSoon')}</p>
        ) : null}

        {author?.name && (
          <div className="mt-10 pt-8 border-t border-gray-100">
            <h2 className="text-lg font-bold text-black mb-4">{t('aboutAuthor')}</h2>
            <div className="flex gap-4 items-start">
              {author.avatarUrl ? (
                <Image
                  src={author.avatarUrl}
                  alt={author.name}
                  width={64}
                  height={64}
                  className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                />
              ) : (
                <div
                  className="w-16 h-16 rounded-full flex-shrink-0 flex items-center justify-center text-xl font-semibold bg-gray-100 text-gray-600"
                  aria-hidden
                >
                  {author.name.charAt(0).toUpperCase()}
                </div>
              )}
              <div className="min-w-0">
                {memberSlug ? (
                  <Link href={`/team/${memberSlug}`} className="font-semibold text-black hover:text-[#5b54a0]">
                    {author.name}
                  </Link>
                ) : (
                  <p className="font-semibold text-black">{author.name}</p>
                )}
                {author.jobTitle && (
                  <p className="text-sm text-gray-500 mt-0.5">{author.jobTitle}</p>
                )}
                {author.bio && (
                  <p className="text-sm text-gray-600 mt-2 leading-relaxed">{author.bio}</p>
                )}
              </div>
            </div>
          </div>
        )}

        <ServiceLinks title={tAuthority('servicesTitle')} links={relatedServices} />
      </div>

      {/* Post navigation */}
      {nextPost && (() => {
        const nextSlug = nextPost.slug?.[locale] || nextPost.slug?.pt || nextPost.slug?.en || nextPost.slug?.fr;
        return nextSlug ? (
          <div className="border-t border-gray-100 py-8 px-4">
            <div className="max-w-3xl mx-auto flex justify-end">
              <Link
                href={`/blog/${nextSlug}`}
                className="group flex flex-col items-end gap-1"
              >
              <span className="text-xs uppercase tracking-widest text-gray-600 flex items-center gap-1">
                {t('next')} <span className="text-gray-600">›</span>
              </span>
              <span className="text-sm font-bold text-black group-hover:text-gray-500 transition-colors text-right max-w-xs leading-snug">
                {nextPost.title?.[locale] || nextPost.title?.pt}
              </span>
            </Link>
          </div>
        </div>
        ) : null;
      })()}

      {/* You May Also Like */}
      {alsoLike.length > 0 && (
        <div className="border-t border-gray-100 py-14 px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-black mb-8 text-center">{t('youMayAlsoLike')}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {alsoLike.map((p) => {
                const pSlug = p.slug?.[locale] || p.slug?.pt || p.slug?.en || p.slug?.fr;
                const pTitle = p.title?.[locale] || p.title?.pt;
                return pSlug ? (
                  <Link key={p.id} href={`/blog/${pSlug}`} className="group block">
                    <div className="aspect-[16/10] overflow-hidden mb-3 bg-gray-100 relative">
                      {p.coverImage && (
                        <Image
                          src={p.coverImage}
                          alt={pTitle}
                          fill
                          sizes="(max-width: 640px) 100vw, 50vw"
                          className={blogCoverImageClass(p.coverImage, 'group-hover:scale-105 transition-transform duration-500')}
                          style={{ objectPosition: blogCoverObjectPosition(p.coverImage) }}
                        />
                      )}
                    </div>
                    <h4 className="text-sm font-bold text-black group-hover:text-gray-500 transition-colors leading-snug">
                      {pTitle}
                    </h4>
                  </Link>
                ) : (
                  <div key={p.id} className="group block opacity-90">
                    <div className="aspect-[16/10] overflow-hidden mb-3 bg-gray-100 relative">
                      {p.coverImage && (
                        <Image
                          src={p.coverImage}
                          alt={pTitle}
                          fill
                          sizes="(max-width: 640px) 100vw, 50vw"
                          className={blogCoverImageClass(p.coverImage)}
                          style={{ objectPosition: blogCoverObjectPosition(p.coverImage) }}
                        />
                      )}
                    </div>
                    <h4 className="text-sm font-bold text-black leading-snug">{pTitle}</h4>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
