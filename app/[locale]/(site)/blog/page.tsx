import type { Metadata } from 'next';
import { Link } from '@/i18n/routing';
import Image from 'next/image';
import { getPageMetadata, breadcrumbJsonLd, jsonLdScript, getSiteUrl } from '@/lib/seo';
import { createAnonClient } from '@/lib/supabase/anon';
import { throwSupabaseError } from '@/lib/supabase/errors';
import { blogCoverImageClass, blogCoverObjectPosition, resolveBlogCoverImage } from '@/lib/blogCoverImage';
import { getTranslations, setRequestLocale } from 'next-intl/server';

export const revalidate = 300;

const SITE_URL = getSiteUrl();

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const titles: Record<string, string> = {
    pt: 'Blog — Artigos sobre Design, Marketing e Criatividade',
    en: 'Blog — Articles on Design, Marketing & Creativity',
    fr: 'Blog — Articles sur le Design, Marketing et Créativité',
  };
  const descs: Record<string, string> = {
    pt: 'Lê os artigos da Flow Productions sobre design, marketing digital, audiovisual, animação e criatividade. Insights e tendências do setor criativo.',
    en: 'Read Flow Productions articles on design, digital marketing, audiovisual, animation and creativity. Insights and trends from the creative industry.',
    fr: 'Lisez les articles de Flow Productions sur le design, marketing digital, audiovisuel, animation et créativité.',
  };
  return getPageMetadata(locale, {
    title: titles[locale] || titles.pt,
    description: descs[locale] || descs.pt,
    path: 'blog',
    keywords: ['blog criatividade', 'artigos design', 'marketing digital', 'tendências criativas', 'flow productions blog'],
  });
}

function formatDate(dateStr: string, locale: string): string {
  return new Date(dateStr).toLocaleDateString(
    locale === 'pt' ? 'pt-PT' : locale === 'fr' ? 'fr-FR' : 'en-GB',
    { year: 'numeric', month: 'long', day: 'numeric' },
  );
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'blog' });
  const supabase = createAnonClient();

  if (!supabase) {
    console.error('[blog] supabase client unavailable');
    throw new Error('Supabase client is not configured');
  }

  const { data, error } = await supabase
    .from('blog_posts')
    .select('id, title, slug, featured_image_path, cms_id, published_at')
    .eq('status', 'published')
    .not('title', 'is', null)
    .not('slug', 'is', null)
    .order('published_at', { ascending: false });

  if (error) throwSupabaseError('[blog] failed to load published posts', error);

  const filtered = (data ?? []).filter((post) => {
    const hasTitle = post.title?.pt || post.title?.en || post.title?.fr;
    const hasSlug = post.slug?.pt || post.slug?.en || post.slug?.fr;
    return hasTitle && hasSlug;
  });
  const posts = await Promise.all(
    filtered.map(async (post) => ({
      ...post,
      coverImage: await resolveBlogCoverImage(post),
    })),
  );

  const breadcrumbSchema = breadcrumbJsonLd([
    { name: 'Flow Productions', url: `${SITE_URL}/${locale}` },
    { name: 'Blog', url: `${SITE_URL}/${locale}/blog` },
  ]);

  return (
    <div className="pt-20 md:pt-24 pb-16 md:pb-20 px-4 bg-white min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbSchema) }} />
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6 md:mb-16 text-center">Blog Flow</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-x-8 md:gap-y-12">
          {posts.map((post) => {
            /* Pick best available locale — requested first, then any fallback */
            const title =
              post.title?.[locale] ||
              post.title?.pt ||
              post.title?.en ||
              post.title?.fr ||
              '';
            const slug =
              post.slug?.[locale] ||
              post.slug?.pt ||
              post.slug?.en ||
              post.slug?.fr ||
              null;
            const href = slug ? `/blog/${slug}` : null;

            const card = (
              <>
                <div className="aspect-video overflow-hidden mb-4 bg-gray-100 relative">
                  {post.coverImage ? (
                    <Image
                      src={post.coverImage}
                      alt={title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className={blogCoverImageClass(post.coverImage, 'group-hover:scale-105 transition-transform duration-500')}
                      style={{ objectPosition: blogCoverObjectPosition(post.coverImage) }}
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-200" />
                  )}
                </div>

                <div className="flex items-center gap-3 mb-2 justify-center md:justify-start">
                  {post.published_at && (
                    <p className="text-xs text-gray-600">{formatDate(post.published_at, locale)}</p>
                  )}
                </div>

                <h3 className="text-lg font-bold text-black group-hover:text-gray-500 transition-colors leading-snug text-center md:text-left">
                  {title}
                </h3>
              </>
            );

            return href ? (
              <Link key={post.id} href={href} className="group block">
                {card}
              </Link>
            ) : (
              <div key={post.id} className="group block opacity-90 cursor-not-allowed" title={t('noSlugTitle')}>
                {card}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
