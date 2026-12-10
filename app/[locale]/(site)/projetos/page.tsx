import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import Image from 'next/image';
import { createAnonClient } from '@/lib/supabase/anon';
import { throwSupabaseError } from '@/lib/supabase/errors';
import { AnimateIn } from '@/components/ui/AnimateIn';
import { Link } from '@/i18n/routing';
import ClientLogosCarousel from '@/components/sections/ClientLogosCarousel';
import { getPageMetadata, breadcrumbJsonLd, jsonLdScript, getSiteUrl } from '@/lib/seo';

const SITE_URL = getSiteUrl();

export const revalidate = 300;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'projects' });

  return getPageMetadata(locale, {
    title: t('metaTitle'),
    description: t('metaDescription'),
    path: 'projetos',
    keywords: ['portfólio projetos', 'design gráfico', 'marketing audiovisual', 'animação', 'casos de estudo', 'flow productions projetos'],
  });
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'projects' });
  const supabase = createAnonClient();

  if (!supabase) {
    console.error('[projetos] supabase client unavailable');
    throw new Error('Supabase client is not configured');
  }

  const { data, error } = await supabase
    .from('projects')
    .select(`
      id, title, slug, featured_image_path,
      project_project_tags (
        project_tags ( key, label )
      )
    `)
    .eq('status', 'published')
    .order('display_order', { ascending: true, nullsFirst: false });

  if (error) throwSupabaseError('[projetos] failed to load published projects', error);

  const projects = data ?? [];

  const breadcrumbSchema = breadcrumbJsonLd([
    { name: 'Flow Productions', url: `${SITE_URL}/${locale}` },
    { name: t('metaTitle'), url: `${SITE_URL}/${locale}/projetos` },
  ]);

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbSchema) }} />

      {/* Hero Image Section - Hidden on mobile */}
      <section className="relative hidden w-full overflow-hidden bg-gray-100 md:block md:h-[clamp(380px,calc(48svh+120px),600px)]">
        <Image
          src="/images/hero/project.png"
          alt={t('imageAlt')}
          fill
          sizes="100vw"
          className="object-cover md:object-[50%_40%]"
          priority
        />
      </section>

      {/* Text Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <AnimateIn>
            <p className="text-xs uppercase tracking-widest text-gray-600 mb-4">
              {t('pageLabel')}
            </p>
            <h1 className="text-4xl md:text-6xl font-bold mb-8">
              {t('title')} <span className="text-gray-500">{t('titleHighlight')}</span>
            </h1>
            <p className="text-lg text-gray-700 leading-relaxed">
              {t('description')}
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Projects Grid Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          {projects.length === 0 ? (
            <p className="text-center text-gray-500 py-12">—</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {projects.map((project) => {
                const title = project.title?.[locale] || project.title?.['pt'] || '';
                const slug  = project.slug?.[locale]  || project.slug?.['pt']  || '';
                const tags = project.project_project_tags
                  .map((row) => row.project_tags)
                  .filter((tag) => tag !== null);
                const tagLabel = tags
                  .map((tag) => tag.label?.[locale] || tag.label?.['pt'] || tag.key)
                  .join(', ');

                return (
                  <Link
                    key={project.id}
                    href={`/projetos/${slug}`}
                    className="group block relative overflow-hidden"
                  >
                    <div className="aspect-[4/3] bg-gray-900 overflow-hidden relative">
                      {project.featured_image_path ? (
                        <Image
                          src={project.featured_image_path}
                          alt={title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                          <span className="text-gray-500 text-sm">{title}</span>
                        </div>
                      )}
                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center text-center px-8">
                        <h3 className="text-white text-xl font-bold mb-2">{title}</h3>
                        <p className="text-gray-300 text-sm uppercase tracking-widest">
                          {tagLabel ? `—, ${tagLabel}` : '—'}
                        </p>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <ClientLogosCarousel />
    </div>
  );
}
