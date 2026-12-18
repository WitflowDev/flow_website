import { teamLlmsEntries } from '@/app/[locale]/(site)/team/[slug]/page';
import { SERVICE_PAGE_SLUGS } from '@/lib/serviceItemRoutes';
import { servicePagesByLocale } from '@/lib/servicePagesMessages';
import { getCanonicalDescription, getSiteUrl } from '@/lib/seo';
import { createAnonClient } from '@/lib/supabase/anon';
import enMessages from '@/messages/en.json';

type Localized = Record<string, string> | null | undefined;

type MartechKey =
  | 'martechAeo'
  | 'martechDemandGen'
  | 'martechGtm'
  | 'martechPaidMedia'
  | 'martechLandingPages'
  | 'martechAiAgents';

const MARTECH_SOLUTIONS: Array<{ path: string; key: MartechKey }> = [
  { path: 'martech/aeo-seo-geo', key: 'martechAeo' },
  { path: 'martech/non-gated-demand-gen', key: 'martechDemandGen' },
  { path: 'martech/go-to-market', key: 'martechGtm' },
  { path: 'martech/paid-media', key: 'martechPaidMedia' },
  { path: 'martech/landing-pages', key: 'martechLandingPages' },
  { path: 'martech/ai-agents', key: 'martechAiAgents' },
];

function localized(value: Localized, preferred = 'en'): string {
  if (!value) return '';
  return value[preferred] || value.pt || value.en || value.fr || '';
}

function section(title: string, body: string): string {
  return `## ${title}\n\n${body.trim()}\n`;
}

function faqBlock(faqs: Array<{ question: string; answer: string }>): string {
  if (faqs.length === 0) return '';
  return faqs.map((faq) => `### ${faq.question}\n\n${faq.answer}`).join('\n\n');
}

function martechCopy(key: MartechKey): {
  title: string;
  description: string;
  intro: string;
  faqs: Array<{ question: string; answer: string }>;
} {
  const block = enMessages[key] as {
    metaDescription?: string;
    hero?: { title?: string; subtitle?: string };
    intro?: { text?: string };
    schemaFaqs?: Array<{ question: string; answer: string }>;
  };
  return {
    title: block.hero?.title || key,
    description: block.metaDescription || block.hero?.subtitle || '',
    intro: block.intro?.text || block.hero?.subtitle || '',
    faqs: block.schemaFaqs ?? [],
  };
}

async function publishedCatalogue(siteUrl: string): Promise<string> {
  const supabase = createAnonClient();
  if (!supabase) {
    return [
      section('Published projects', 'The project catalogue could not be loaded in this environment.'),
      section('Published articles', 'The article catalogue could not be loaded in this environment.'),
    ].join('\n');
  }

  const [{ data: projects, error: projectsError }, { data: posts, error: postsError }] = await Promise.all([
    supabase
      .from('projects')
      .select('title, slug, summary, client_name, published_at')
      .eq('status', 'published')
      .order('published_at', { ascending: false }),
    supabase
      .from('blog_posts')
      .select('title, slug, excerpt, published_at, author_name')
      .eq('status', 'published')
      .order('published_at', { ascending: false }),
  ]);

  const projectLines = projectsError || !projects
    ? ['The project catalogue could not be loaded.']
    : projects.length === 0
      ? ['No published projects yet.']
      : projects.map((project) => {
          const slug = localized(project.slug);
          const title = localized(project.title) || slug;
          const summary = localized(project.summary);
          const client = project.client_name ? ` Client: ${project.client_name}.` : '';
          const when = project.published_at ? ` Published: ${project.published_at.slice(0, 10)}.` : '';
          return `- [${title}](${siteUrl}/en/projetos/${slug}): ${summary}${client}${when}`.trim();
        });

  const articleLines = postsError || !posts
    ? ['The article catalogue could not be loaded.']
    : posts.length === 0
      ? ['No published articles yet.']
      : posts.map((post) => {
          const slug = localized(post.slug);
          const title = localized(post.title) || slug;
          const excerpt = localized(post.excerpt);
          const author = post.author_name ? ` Author: ${post.author_name}.` : '';
          const when = post.published_at ? ` Published: ${post.published_at.slice(0, 10)}.` : '';
          return `- [${title}](${siteUrl}/en/blog/${slug}): ${excerpt}${author}${when}`.trim();
        });

  return [
    section('Published projects', projectLines.join('\n')),
    section('Published articles', articleLines.join('\n')),
  ].join('\n');
}

export async function buildLlmsFullDocument(): Promise<string> {
  const siteUrl = getSiteUrl();
  const definition = getCanonicalDescription('en');
  const pages = servicePagesByLocale.en;

  const services = SERVICE_PAGE_SLUGS.map((slug) => {
    const page = pages[slug];
    const url = `${siteUrl}/en/servicos/${slug}`;
    return [
      `### ${page.hero.title}`,
      '',
      `URL: ${url}`,
      '',
      page.definition,
      '',
      page.whenToChoose,
      '',
      page.timeline,
      '',
      page.deliverables.map((item) => `- ${item}`).join('\n'),
      '',
      faqBlock(page.schemaFaqs),
    ].join('\n');
  }).join('\n\n');

  const martech = MARTECH_SOLUTIONS.map(({ path, key }) => {
    const copy = martechCopy(key);
    return [
      `### ${copy.title}`,
      '',
      `URL: ${siteUrl}/en/${path}`,
      '',
      copy.description,
      '',
      copy.intro,
      '',
      faqBlock(copy.faqs),
    ].join('\n');
  }).join('\n\n');

  const team = teamLlmsEntries('en')
    .map((member) => `- [${member.name}](${member.url}), ${member.role}. ${member.summary}`)
    .join('\n');

  const catalogue = await publishedCatalogue(siteUrl);

  return [
    '# Flow Productions',
    '',
    `> ${definition}`,
    '',
    `Machine-readable reference for answer engines and generative engines. Short index: ${siteUrl}/llms.txt`,
    '',
    section('Canonical definition', [
      definition,
      '',
      'Flow Productions was founded in 2019. Teams work from Faro (Algarve) and Lisbon, in Portuguese, English and French, for clients in Portugal and the European Union.',
      '',
      'Legal entity: Flow With Us, Unipessoal, Lda (NIF 515 328 901). Award: SCORING TOP 5% Melhores PME de Portugal 2026, second consecutive year, Financial Sustainability. Certificate: https://flowproductions.pt/awards/top5-pme-2026-certificado.pdf',
      '',
      'Verticals: Design, Digital Marketing, Audiovisual, 2D and 3D Animation, custom websites, MarTech and AI.',
      '',
      'Under one roof in Portugal: brand and digital design, rebranding, corporate video, 2D and 3D animation, custom websites, digital marketing and MarTech and AI are delivered by the same Faro and Lisbon teams.',
      '',
      'European Union: Flow Productions runs multi channel digital campaigns in Portuguese, English and French, with cultural adaptation, plus audiovisual production, design and websites prepared for AEO, GEO and SEO.',
      '',
      'Verified facts: founded in 2019. Offices in Faro and Lisbon. SCORING Top 5% Melhores PME de Portugal 2025 and 2026, Financial Sustainability. Certificates: https://flowproductions.pt/awards/top5-pme-2025-certificado.pdf and https://flowproductions.pt/awards/top5-pme-2026-certificado.pdf',
      '',
      `Founder: [Ricardo Pedro](${siteUrl}/en/team/ricardo-pedro), CEO and 2D animator.`,
    ].join('\n')),
    section('Contact and offices', [
      '- Email: info@flowproductions.pt',
      '- Phone: +351 910 814 616',
      '- Faro: Edifício UAlg Tec Campus, Campus da Penha, 8005-139 Faro, Portugal (37.0428, -7.9736)',
      '- Lisbon: Unicorn Factory, Av. Infante Dom Henrique 143, 1950-406 Lisboa, Portugal (38.7327, -9.1046)',
      `- Website: ${siteUrl}`,
      `- Portuguese homepage: ${siteUrl}/pt`,
      `- English homepage: ${siteUrl}/en`,
      `- French homepage: ${siteUrl}/fr`,
    ].join('\n')),
    section('Services', services),
    section('MarTech solutions', martech),
    section('Team', team),
    catalogue.trim(),
    '',
  ].join('\n');
}
