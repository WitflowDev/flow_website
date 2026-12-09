import { createAnonClient } from '@/lib/supabase/anon';
import type { BlogAuthorJson, LocalizedText } from '@/lib/supabase/database';
import { SERVICE_ITEM_HREF, SERVICE_PAGE_SLUGS, isServicePageSlug, type ServicePageSlug } from '@/lib/serviceItemRoutes';
import { servicePagesByLocale } from '@/lib/servicePagesMessages';
import {
  PROJECT_CATEGORY_SLUG_ORDER,
  type ProjectNavigationCategory,
} from '@/lib/projectCategoryNavigation';

export type InternalLink = {
  href: string;
  title: string;
  description?: string;
};

type Lang = 'pt' | 'en' | 'fr';
type Area = 'design' | 'marketing' | 'audiovisual' | 'animacao' | 'martech' | 'social';

type TopicProfile = {
  area: Area;
  projectTags: string[];
  projectCategories: ProjectNavigationCategory[];
  keywords: string[];
};

type ProjectRow = {
  title: LocalizedText;
  slug: LocalizedText;
  summary: LocalizedText | null;
  published_at: string | null;
  project_project_tags: Array<{ project_tags: { key: string } | null }> | null;
};

type PostRow = {
  title: LocalizedText;
  slug: LocalizedText;
  excerpt: LocalizedText | null;
  published_at: string | null;
  author: BlogAuthorJson | null;
  author_name: string | null;
  blog_post_tags?: Array<{ blog_tags: { key: string } | null }> | null;
};

type Candidate = {
  href: string;
  title: string;
  description: string;
  score: number;
  areaMatch: boolean;
  publishedAt: string | null;
};

const SHORT_TERMS = new Set(['seo', 'aeo', 'geo', 'ux', 'ui', '2d', '3d']);

const AREA_KEYWORDS: Record<Area, string[]> = {
  design: ['design', 'branding', 'identidade visual', 'identity', 'logo', 'packaging', 'ux', 'ui'],
  marketing: ['marketing', 'conteudo', 'content', 'copywriting', 'redes sociais', 'social media'],
  audiovisual: ['audiovisual', 'video', 'fotografia', 'photography', 'realizacao', 'filme'],
  animacao: ['animacao', 'animation', 'motion graphics', 'motion design', '2d', '3d'],
  martech: ['martech', 'seo', 'aeo', 'geo', 'automacao', 'automation', 'landing page', 'paid media', 'inteligencia artificial'],
  social: ['projeto social', 'causa', 'associacao', 'nonprofit', 'ong'],
};

const EXTRA_KEYWORDS: Record<string, string[]> = {
  branding: ['marca', 'rebranding', 'logotipo'],
  'web-design': ['website', 'site'],
  'ux-ui-design': ['usabilidade', 'interface'],
  'packaging-design': ['embalagem', 'packaging'],
  ilustracao: ['ilustracao', 'illustration'],
  'design-editorial': ['editorial', 'publicacao'],
  'social-media-design': ['instagram', 'social'],
  'space-branding': ['espaco', 'sinaletica'],
  'content-strategy': ['estrategia de conteudo', 'content strategy'],
  copywriting: ['copy', 'texto'],
  'blog-content-writing': ['artigo', 'blog'],
  storytelling: ['narrativa', 'storytelling'],
  'brand-strategy': ['posicionamento', 'brand strategy'],
  'social-media-content': ['instagram', 'community'],
  'digital-advertising': ['anuncios', 'ads', 'media paga'],
  consultoria: ['consultoria', 'consulting'],
  'content-day': ['content day', 'producao de conteudo'],
  'storytelling-audiovisual': ['documentario', 'narrativa'],
  fotografia: ['foto', 'sessao fotografica'],
  video: ['spot', 'filme institucional'],
  'cobertura-eventos': ['evento', 'cobertura'],
  'motion-graphics': ['motion', 'explainer'],
  'animacao-produto': ['produto', 'product animation'],
  'animacao-corporativa-educativa': ['formacao', 'explicador', 'e-learning'],
  'animacao-publicitaria-social': ['anuncio animado', 'campanha'],
  'efeitos-especiais': ['vfx', 'efeitos visuais'],
  'aeo-seo-geo': ['answer engine', 'generative engine', 'pesquisa', 'chatgpt'],
  'non-gated-demand-gen': ['demand gen', 'lead', 'conteudo aberto'],
  'go-to-market': ['go to market', 'lancamento'],
  'paid-media': ['google ads', 'meta ads', 'campanha paga'],
  'landing-pages': ['landing page', 'conversao'],
  'ai-agents': ['agente de ia', 'ai agent', 'chatbot'],
  martech: ['dados', 'crm', 'automacao de marketing'],
};

const MARTECH_LABELS: Record<string, Record<Lang, string>> = {
  '/martech': { pt: 'MarTech', en: 'MarTech', fr: 'MarTech' },
  '/martech/aeo-seo-geo': { pt: 'AEO, SEO e GEO', en: 'AEO, SEO and GEO', fr: 'AEO, SEO et GEO' },
  '/martech/non-gated-demand-gen': {
    pt: 'Demand generation sem formulários',
    en: 'Non-gated demand generation',
    fr: 'Demand generation sans formulaires',
  },
  '/martech/go-to-market': { pt: 'Go-to-market', en: 'Go-to-market', fr: 'Go-to-market' },
  '/martech/paid-media': { pt: 'Paid media', en: 'Paid media', fr: 'Paid media' },
  '/martech/landing-pages': { pt: 'Landing pages', en: 'Landing pages', fr: 'Landing pages' },
  '/martech/ai-agents': { pt: 'Agentes de IA', en: 'AI agents', fr: 'Agents IA' },
};

const VERTICAL_LABELS: Record<string, Record<Lang, string>> = {
  '/design': { pt: 'Design gráfico e identidade', en: 'Graphic design and identity', fr: 'Design graphique et identité' },
  '/marketing': { pt: 'Marketing digital', en: 'Digital marketing', fr: 'Marketing digital' },
  '/audiovisual': { pt: 'Produção audiovisual', en: 'Audiovisual production', fr: 'Production audiovisuelle' },
  '/animacao': { pt: 'Animação 2D e 3D', en: '2D and 3D animation', fr: 'Animation 2D et 3D' },
  '/projetos-sociais': { pt: 'Projetos sociais', en: 'Social projects', fr: 'Projets sociaux' },
  '/servicos': { pt: 'Serviços', en: 'Services', fr: 'Services' },
};

const FALLBACK_SERVICES = ['/design', '/marketing', '/martech/aeo-seo-geo'];

const MARTECH_TOPICS = new Set([
  'martech',
  'aeo-seo-geo',
  'non-gated-demand-gen',
  'go-to-market',
  'paid-media',
  'landing-pages',
  'ai-agents',
]);

let projectsCache: Promise<ProjectRow[]> | null = null;
let postsCache: Promise<PostRow[]> | null = null;

function langOf(locale: string): Lang {
  if (locale === 'en' || locale === 'fr') return locale;
  return 'pt';
}

function fold(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function cleanText(value: string): string {
  return value.replace(/<[^>]+>/g, ' ').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
}

function localized(locale: string, value: LocalizedText | null | undefined): string {
  if (!value) return '';
  return value[locale] || value.pt || value.en || value.fr || '';
}

function includesTerm(haystack: string, term: string): boolean {
  const needle = fold(term).trim();
  if (needle.length < 3 && !SHORT_TERMS.has(needle)) return false;
  if (needle.length <= 3) {
    return new RegExp(`(^|[^a-z0-9])${needle}([^a-z0-9]|$)`).test(haystack);
  }
  return haystack.includes(needle);
}

function keywordScore(text: string, keywords: string[]): number {
  const haystack = fold(text);
  let score = 0;
  for (const keyword of keywords) {
    if (!includesTerm(haystack, keyword)) continue;
    score += fold(keyword).length > 8 ? 2 : 1;
  }
  return score;
}

function tagsForArea(area: Area): string[] {
  switch (area) {
    case 'design':
      return ['design'];
    case 'marketing':
      return ['marketing'];
    case 'audiovisual':
      return ['video', 'audiovisual'];
    case 'animacao':
      return ['animacao', 'animation'];
    case 'martech':
      return ['martech'];
    case 'social':
      return ['projetos-sociais', 'social'];
    default: {
      const exhaustive: never = area;
      return exhaustive;
    }
  }
}

function categoriesForArea(area: Area): ProjectNavigationCategory[] {
  switch (area) {
    case 'design':
      return ['design'];
    case 'marketing':
      return ['marketing-social', 'marketing-content'];
    case 'audiovisual':
      return ['audiovisual'];
    case 'animacao':
      return ['animacao'];
    case 'martech':
      return ['marketing-social', 'marketing-content'];
    case 'social':
      return ['projetos-sociais'];
    default: {
      const exhaustive: never = area;
      return exhaustive;
    }
  }
}

function areaFromNavigation(category: ProjectNavigationCategory): Area {
  switch (category) {
    case 'design':
      return 'design';
    case 'marketing-social':
    case 'marketing-content':
      return 'marketing';
    case 'audiovisual':
      return 'audiovisual';
    case 'animacao':
      return 'animacao';
    case 'projetos-sociais':
      return 'social';
    default: {
      const exhaustive: never = category;
      return exhaustive;
    }
  }
}

function areaFromTag(key: string): Area | null {
  switch (key) {
    case 'design':
      return 'design';
    case 'marketing':
      return 'marketing';
    case 'video':
    case 'audiovisual':
      return 'audiovisual';
    case 'animacao':
    case 'animation':
      return 'animacao';
    case 'martech':
      return 'martech';
    case 'projetos-sociais':
    case 'social':
      return 'social';
    default:
      return null;
  }
}

function areaForServiceSlug(slug: ServicePageSlug): Area {
  for (const [group, orders] of Object.entries(SERVICE_ITEM_HREF)) {
    const match = Object.values(orders).some((href) => href === `/servicos/${slug}`);
    if (!match) continue;
    if (group === 'design' || group === 'marketing' || group === 'audiovisual' || group === 'animacao' || group === 'martech') {
      return group;
    }
  }
  return 'marketing';
}

function keywordsForTopic(topic: string, area: Area): string[] {
  const langTitles = (['pt', 'en', 'fr'] as const).flatMap((lang) => {
    if (!isServicePageSlug(topic)) return [];
    return [servicePagesByLocale[lang][topic].hero.title];
  });
  return [...AREA_KEYWORDS[area], ...topic.split('-'), ...(EXTRA_KEYWORDS[topic] ?? []), ...langTitles];
}

function profileForTopic(topic: string): TopicProfile {
  if (isServicePageSlug(topic)) {
    const area = areaForServiceSlug(topic);
    return {
      area,
      projectTags: tagsForArea(area),
      projectCategories: categoriesForArea(area),
      keywords: keywordsForTopic(topic, area),
    };
  }

  if (MARTECH_TOPICS.has(topic)) {
    const area: Area = 'martech';
    return {
      area,
      projectTags: tagsForArea(area),
      projectCategories: categoriesForArea(area),
      keywords: keywordsForTopic(topic, area),
    };
  }

  const area: Area =
    topic === 'design' || topic === 'marketing' || topic === 'audiovisual' || topic === 'animacao' || topic === 'martech' || topic === 'social'
      ? topic
      : 'marketing';

  return {
    area,
    projectTags: tagsForArea(area),
    projectCategories: categoriesForArea(area),
    keywords: keywordsForTopic(topic, area),
  };
}

function hrefsForArea(area: Area): string[] {
  switch (area) {
    case 'design':
      return ['/design', '/servicos/branding', '/servicos/web-design'];
    case 'marketing':
      return ['/marketing', '/servicos/content-strategy', '/servicos/social-media-content'];
    case 'audiovisual':
      return ['/audiovisual', '/servicos/video', '/servicos/fotografia'];
    case 'animacao':
      return ['/animacao', '/servicos/motion-graphics', '/servicos/animacao-produto'];
    case 'martech':
      return ['/martech', '/martech/aeo-seo-geo', '/martech/ai-agents'];
    case 'social':
      return ['/projetos-sociais', '/servicos/storytelling'];
    default: {
      const exhaustive: never = area;
      return exhaustive;
    }
  }
}

export function serviceLinkLabel(locale: string, href: string): string {
  const lang = langOf(locale);
  const serviceMatch = href.match(/^\/servicos\/([^/]+)$/);
  if (serviceMatch && isServicePageSlug(serviceMatch[1])) {
    return servicePagesByLocale[lang][serviceMatch[1]].hero.title;
  }
  return MARTECH_LABELS[href]?.[lang] || VERTICAL_LABELS[href]?.[lang] || href;
}

function toLink(locale: string, href: string, description?: string): InternalLink {
  return {
    href,
    title: serviceLinkLabel(locale, href),
    ...(description ? { description } : {}),
  };
}

export function appliedServicesForProject(
  locale: string,
  category: ProjectNavigationCategory | null,
  tagKeys: string[],
): InternalLink[] {
  const areas = new Set<Area>();
  if (category) areas.add(areaFromNavigation(category));
  for (const key of tagKeys) {
    const area = areaFromTag(key);
    if (area) areas.add(area);
  }

  const hrefs: string[] = [];
  for (const area of areas) hrefs.push(...hrefsForArea(area));

  const seen = new Set<string>();
  const links: InternalLink[] = [];
  for (const href of hrefs) {
    if (seen.has(href)) continue;
    seen.add(href);
    links.push(toLink(locale, href));
    if (links.length >= 4) break;
  }
  return links;
}

function spokes(): Array<{ href: string; keywords: string[]; weight: number }> {
  const services = SERVICE_PAGE_SLUGS.map((slug) => ({
    href: `/servicos/${slug}`,
    keywords: keywordsForTopic(slug, areaForServiceSlug(slug)),
    weight: 2,
  }));
  const martech = Object.keys(MARTECH_LABELS)
    .filter((href) => href !== '/martech')
    .map((href) => {
      const topic = href.split('/').pop() ?? href;
      return { href, keywords: keywordsForTopic(topic, 'martech'), weight: 2 };
    });
  const verticals = (Object.keys(VERTICAL_LABELS) as Array<keyof typeof VERTICAL_LABELS>).map((href) => {
    const topic = href.replace(/^\//, '');
    const area: Area =
      topic === 'design' || topic === 'marketing' || topic === 'audiovisual' || topic === 'animacao'
        ? topic
        : topic === 'projetos-sociais'
          ? 'social'
          : 'marketing';
    return { href, keywords: AREA_KEYWORDS[area], weight: 1 };
  });
  return [...services, ...martech, ...verticals];
}

export function relatedServicesForArticle(locale: string, text: string): InternalLink[] {
  const plain = cleanText(text).slice(0, 4000);
  const ranked = spokes()
    .map((spoke) => ({ href: spoke.href, score: keywordScore(plain, spoke.keywords) * spoke.weight }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  const seen = new Set<string>();
  const links: InternalLink[] = [];
  for (const item of ranked) {
    if (seen.has(item.href)) continue;
    seen.add(item.href);
    links.push(toLink(locale, item.href));
    if (links.length >= 3) return links;
  }

  if (links.length > 0) return links;
  return FALLBACK_SERVICES.map((href) => toLink(locale, href));
}

function rank(items: Candidate[], limit = 3): InternalLink[] {
  const sorted = [...items].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return (b.publishedAt ?? '').localeCompare(a.publishedAt ?? '');
  });
  const picked: Candidate[] = [];
  const seen = new Set<string>();
  const take = (predicate: (item: Candidate) => boolean) => {
    for (const item of sorted) {
      if (picked.length >= limit || seen.has(item.href) || !predicate(item)) continue;
      seen.add(item.href);
      picked.push(item);
    }
  };
  take((item) => item.score > 0);
  take((item) => item.areaMatch);
  take(() => true);
  return picked.slice(0, limit).map((item) => ({
    href: item.href,
    title: item.title,
    ...(item.description ? { description: item.description } : {}),
  }));
}

function projectTagKeys(row: ProjectRow): string[] {
  return (row.project_project_tags ?? []).flatMap((link) => (link.project_tags?.key ? [link.project_tags.key] : []));
}

function postTagKeys(row: PostRow): string[] {
  return (row.blog_post_tags ?? []).flatMap((link) => (link.blog_tags?.key ? [link.blog_tags.key] : []));
}

function slugInCategories(slug: string, categories: ProjectNavigationCategory[]): boolean {
  return categories.some((category) => PROJECT_CATEGORY_SLUG_ORDER[category].includes(slug));
}

async function fetchProjects(): Promise<ProjectRow[]> {
  const supabase = createAnonClient();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('projects')
    .select('title, slug, summary, published_at, project_project_tags ( project_tags ( key ) )')
    .eq('status', 'published')
    .order('published_at', { ascending: false })
    .limit(80);
  if (error) throw error;
  return (data ?? []) as unknown as ProjectRow[];
}

async function fetchPosts(): Promise<PostRow[]> {
  const supabase = createAnonClient();
  if (!supabase) return [];
  const withTags = await supabase
    .from('blog_posts')
    .select('title, slug, excerpt, published_at, author, author_name, blog_post_tags ( blog_tags ( key ) )')
    .eq('status', 'published')
    .order('published_at', { ascending: false })
    .limit(80);
  if (!withTags.error) return (withTags.data ?? []) as unknown as PostRow[];

  const plain = await supabase
    .from('blog_posts')
    .select('title, slug, excerpt, published_at, author, author_name')
    .eq('status', 'published')
    .order('published_at', { ascending: false })
    .limit(80);
  if (plain.error) throw plain.error;
  return (plain.data ?? []) as unknown as PostRow[];
}

function loadProjects(): Promise<ProjectRow[]> {
  if (!projectsCache) {
    projectsCache = fetchProjects().catch((error: unknown) => {
      projectsCache = null;
      console.error('[internalLinks] projects', error);
      return [];
    });
  }
  return projectsCache;
}

function loadPosts(): Promise<PostRow[]> {
  if (!postsCache) {
    postsCache = fetchPosts().catch((error: unknown) => {
      postsCache = null;
      console.error('[internalLinks] posts', error);
      return [];
    });
  }
  return postsCache;
}

function authorNames(post: PostRow): string[] {
  const names: string[] = [];
  if (post.author_name) names.push(post.author_name);
  if (post.author) {
    for (const value of Object.values(post.author)) {
      if (value?.name) names.push(value.name);
    }
  }
  return names;
}

export async function getRelatedContent(locale: string, topic: string): Promise<{ projects: InternalLink[]; articles: InternalLink[] }> {
  const profile = profileForTopic(topic);
  const [projects, posts] = await Promise.all([loadProjects(), loadPosts()]);

  const projectCandidates: Candidate[] = [];
  for (const project of projects) {
    const title = cleanText(localized(locale, project.title));
    const slug = project.slug?.[locale] || project.slug?.pt || project.slug?.en || project.slug?.fr || '';
    if (!title || !slug) continue;
    const summary = cleanText(localized(locale, project.summary));
    const tags = projectTagKeys(project);
    const ptSlug = project.slug?.pt || slug;
    const textScore = keywordScore(`${title} ${summary}`, profile.keywords);
    const tagHit = tags.some((key) => profile.projectTags.includes(key));
    const slugHit = slugInCategories(ptSlug, profile.projectCategories);
    const adjacent = profile.area === 'martech' && (tags.includes('marketing') || slugInCategories(ptSlug, categoriesForArea('marketing')));
    projectCandidates.push({
      href: `/projetos/${slug}`,
      title,
      description: summary,
      score: (tagHit ? 5 : 0) + (slugHit ? 4 : 0) + textScore,
      areaMatch: tagHit || slugHit || adjacent || textScore > 0,
      publishedAt: project.published_at,
    });
  }

  const articleCandidates: Candidate[] = [];
  for (const post of posts) {
    const title = cleanText(localized(locale, post.title));
    const slug = post.slug?.[locale] || post.slug?.pt || post.slug?.en || post.slug?.fr || '';
    if (!title || !slug) continue;
    const excerpt = cleanText(localized(locale, post.excerpt));
    const tags = postTagKeys(post);
    const textScore = keywordScore(`${title} ${excerpt}`, profile.keywords);
    const tagHit = tags.some((key) => profile.projectTags.includes(key) || key === profile.area);
    articleCandidates.push({
      href: `/blog/${slug}`,
      title,
      description: excerpt,
      score: (tagHit ? 5 : 0) + textScore,
      areaMatch: tagHit || textScore > 0,
      publishedAt: post.published_at,
    });
  }

  return {
    projects: rank(projectCandidates),
    articles: rank(articleCandidates),
  };
}

export async function articlesByAuthor(name: string, locale: string): Promise<InternalLink[]> {
  const target = fold(name).replace(/\s+/g, ' ').trim();
  if (!target) return [];
  const posts = await loadPosts();
  const links: InternalLink[] = [];
  for (const post of posts) {
    const matches = authorNames(post).some((value) => fold(value).replace(/\s+/g, ' ').trim() === target);
    if (!matches) continue;
    const title = cleanText(localized(locale, post.title));
    const slug = post.slug?.[locale] || post.slug?.pt || post.slug?.en || post.slug?.fr || '';
    if (!title || !slug) continue;
    const description = cleanText(localized(locale, post.excerpt));
    links.push({
      href: `/blog/${slug}`,
      title,
      ...(description ? { description } : {}),
    });
    if (links.length >= 6) break;
  }
  return links;
}
