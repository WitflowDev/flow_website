import { SERVICE_PAGE_SLUGS, type ServicePageSlug } from '@/lib/serviceItemRoutes';
import { getServicePageSeo } from '@/lib/servicePageSeo';
import { SERVICE_PAGE_FACTS, SERVICE_SECTION_LABELS } from '@/lib/servicePageFacts';

type Lang = 'pt' | 'en' | 'fr';
type L3 = Record<Lang, string>;
export type ServicePageCategory = 'design' | 'marketing' | 'audiovisual' | 'animacao';
type Cat = ServicePageCategory;

export interface ServicePageMessage {
  metaTitle: string;
  metaDescription: string;
  /** Page-specific terms for `<meta name="keywords">` (SEO + topical relevance). */
  seoKeywords: string[];
  hero: { label: string; title: string; subtitle: string };
  /** Answer-first definition, also used by llms-full.txt. */
  intro: { text: string };
  definitionTitle: string;
  definition: string;
  deliverablesTitle: string;
  deliverables: string[];
  whenToChooseTitle: string;
  whenToChoose: string;
  timelineTitle: string;
  timeline: string;
  diagnostic: { title: string; description: string; cta: string };
  faqSectionTitle: string;
  schemaFaqs: Array<{ question: string; answer: string }>;
}

const CATEGORY_LABEL: Record<Cat, L3> = {
  design: { pt: 'Design', en: 'Design', fr: 'Design' },
  marketing: { pt: 'Marketing', en: 'Marketing', fr: 'Marketing' },
  audiovisual: { pt: 'Audiovisual', en: 'Audiovisual', fr: 'Audiovisual' },
  animacao: { pt: 'Animação', en: 'Animation', fr: 'Animation' },
};

interface Def {
  slug: ServicePageSlug;
  cat: Cat;
  title: L3;
  tagline: L3;
}

const DEFS: Def[] = [
  {
    slug: 'branding',
    cat: 'design',
    title: { pt: 'Branding', en: 'Branding', fr: 'Branding' },
    tagline: {
      pt: 'Identidade, voz e sistema visual que tornam a tua marca reconhecível e consistente.',
      en: 'Identity, voice and a visual system that make your brand recognizable and consistent.',
      fr: 'Identité, voix et système visuel pour une marque reconnaissable et cohérente.',
    },
  },
  {
    slug: 'web-design',
    cat: 'design',
    title: { pt: 'Web Design', en: 'Web Design', fr: 'Web design' },
    tagline: {
      pt: 'Websites rápidos, acessíveis e alinhados com conversão e SEO técnico.',
      en: 'Fast, accessible websites aligned with conversion and technical SEO.',
      fr: 'Sites rapides et accessibles, orientés conversion et SEO technique.',
    },
  },
  {
    slug: 'packaging-design',
    cat: 'design',
    title: { pt: 'Packaging Design', en: 'Packaging Design', fr: 'Design packaging' },
    tagline: {
      pt: 'Embalagens que destacam na prateleira e comunicam valor em segundos.',
      en: 'Packaging that wins shelf attention and communicates value in seconds.',
      fr: 'Packaging qui se démarque en linéaire et communique la valeur en quelques secondes.',
    },
  },
  {
    slug: 'ilustracao',
    cat: 'design',
    title: { pt: 'Ilustração', en: 'Illustration', fr: 'Illustration' },
    tagline: {
      pt: 'Ilustração editorial e de marca com estilo próprio e aplicação multicanal.',
      en: 'Editorial and brand illustration with a distinct style across channels.',
      fr: 'Illustration éditoriale et de marque, avec un style distinct sur tous les canaux.',
    },
  },
  {
    slug: 'design-editorial',
    cat: 'design',
    title: { pt: 'Design Editorial', en: 'Editorial Design', fr: 'Design éditorial' },
    tagline: {
      pt: 'Publicações, relatórios e livros com hierarquia clara e acabamentos cuidados.',
      en: 'Reports, books and publications with clear hierarchy and refined finishing.',
      fr: 'Rapports, livres et éditions avec hiérarchie claire et finitions soignées.',
    },
  },
  {
    slug: 'ux-ui-design',
    cat: 'design',
    title: { pt: 'UX / UI Design', en: 'UX / UI Design', fr: 'UX / UI Design' },
    tagline: {
      pt: 'Fluxos intuitivos, componentes reutilizáveis e protótipos testáveis.',
      en: 'Intuitive flows, reusable components and testable prototypes.',
      fr: 'Parcours intuitifs, composants réutilisables et prototypes testables.',
    },
  },
  {
    slug: 'social-media-design',
    cat: 'design',
    title: { pt: 'Social Media Design', en: 'Social Media Design', fr: 'Design social media' },
    tagline: {
      pt: 'Templates e criativos que mantêm identidade em feeds, stories e anúncios.',
      en: 'Templates and creatives that keep identity consistent across feeds, stories and ads.',
      fr: 'Templates et créas qui gardent l’identité sur feeds, stories et ads.',
    },
  },
  {
    slug: 'space-branding',
    cat: 'design',
    title: { pt: 'Space Branding', en: 'Space Branding', fr: 'Space branding' },
    tagline: {
      pt: 'Espaços físicos que contam a história da marca — sinalética, ambientes e experiência.',
      en: 'Physical spaces that tell the brand story—signage, environments and experience.',
      fr: 'Espaces physiques qui racontent la marque — signalétique, ambiance et expérience.',
    },
  },
  {
    slug: 'content-strategy',
    cat: 'marketing',
    title: { pt: 'Content Strategy', en: 'Content Strategy', fr: 'Stratégie de contenu' },
    tagline: {
      pt: 'Pilares, calendários e métricas para conteúdo que suporta negócio, não ruído.',
      en: 'Pillars, calendars and metrics for content that supports the business, not noise.',
      fr: 'Piliers, calendriers et métriques pour un contenu utile au business, pas du bruit.',
    },
  },
  {
    slug: 'copywriting',
    cat: 'marketing',
    title: { pt: 'Copywriting', en: 'Copywriting', fr: 'Copywriting' },
    tagline: {
      pt: 'Textos que convertem: landing pages, anúncios, emails e narrativas de marca.',
      en: 'Copy that converts—landing pages, ads, emails and brand narratives.',
      fr: 'Textes qui convertissent — landing pages, ads, emails et récits de marque.',
    },
  },
  {
    slug: 'blog-content-writing',
    cat: 'marketing',
    title: { pt: 'Blog Content Writing', en: 'Blog Content Writing', fr: 'Rédaction de blog' },
    tagline: {
      pt: 'Artigos pesquisados, SEO-aware e alinhados com autoridade de marca.',
      en: 'Researched, SEO-aware articles aligned with brand authority.',
      fr: 'Articles documentés, SEO-friendly, alignés sur l’autorité de marque.',
    },
  },
  {
    slug: 'storytelling',
    cat: 'marketing',
    title: { pt: 'Storytelling', en: 'Storytelling', fr: 'Storytelling' },
    tagline: {
      pt: 'Arcos narrativos e mensagens que tornam produtos e causas memoráveis.',
      en: 'Narrative arcs and messaging that make products and causes memorable.',
      fr: 'Arcs narratifs et messages qui rendent produits et causes mémorables.',
    },
  },
  {
    slug: 'brand-strategy',
    cat: 'marketing',
    title: { pt: 'Brand Strategy', en: 'Brand Strategy', fr: 'Stratégie de marque' },
    tagline: {
      pt: 'Posicionamento, proposta de valor e plano para decisões de marca coerentes.',
      en: 'Positioning, value proposition and a plan for coherent brand decisions.',
      fr: 'Positionnement, proposition de valeur et plan pour des décisions de marque cohérentes.',
    },
  },
  {
    slug: 'social-media-content',
    cat: 'marketing',
    title: { pt: 'Social Media Content', en: 'Social Media Content', fr: 'Contenu social media' },
    tagline: {
      pt: 'Calendários, roteiros e formatos que equilibram criatividade e consistência.',
      en: 'Calendars, scripts and formats balancing creativity and consistency.',
      fr: 'Calendriers, scripts et formats entre créativité et cohérence.',
    },
  },
  {
    slug: 'digital-advertising',
    cat: 'marketing',
    title: { pt: 'Digital Advertising', en: 'Digital Advertising', fr: 'Publicité digitale' },
    tagline: {
      pt: 'Criativos e mensagens para campanhas paid com testes e otimização contínua.',
      en: 'Creatives and messaging for paid campaigns with testing and continuous optimization.',
      fr: 'Créas et messages pour campagnes paid avec tests et optimisation continue.',
    },
  },
  {
    slug: 'consultoria',
    cat: 'marketing',
    title: { pt: 'Consultoria', en: 'Consulting', fr: 'Conseil' },
    tagline: {
      pt: 'Sessões estratégicas para priorizar marketing, criativo e canais com clareza.',
      en: 'Strategic sessions to prioritize marketing, creative and channels with clarity.',
      fr: 'Sessions stratégiques pour prioriser marketing, créatif et canaux avec clarté.',
    },
  },
  {
    slug: 'content-day',
    cat: 'marketing',
    title: { pt: 'Content Day', en: 'Content Day', fr: 'Content Day' },
    tagline: {
      pt: 'Um dia de produção concentrada para captar foto, vídeo e peças prontas a publicar.',
      en: 'A concentrated production day to capture photo, video and publish-ready pieces.',
      fr: 'Une journée de production concentrée pour capturer photo, vidéo et contenus prêts à publier.',
    },
  },
  {
    slug: 'storytelling-audiovisual',
    cat: 'audiovisual',
    title: { pt: 'Storytelling Audiovisual', en: 'Audiovisual Storytelling', fr: 'Storytelling audiovisuel' },
    tagline: {
      pt: 'Documentários, branded content e vídeos que constroem narrativa de longo prazo.',
      en: 'Documentaries, branded content and films that build long-term narrative.',
      fr: 'Documentaires, branded content et films qui construisent une narration durable.',
    },
  },
  {
    slug: 'fotografia',
    cat: 'audiovisual',
    title: { pt: 'Fotografia', en: 'Photography', fr: 'Photographie' },
    tagline: {
      pt: 'Ensaios de produto, retrato e lifestyle com direção de arte integrada.',
      en: 'Product, portrait and lifestyle shoots with integrated art direction.',
      fr: 'Shootings produit, portrait et lifestyle avec direction artistique intégrée.',
    },
  },
  {
    slug: 'video',
    cat: 'audiovisual',
    title: { pt: 'Vídeo', en: 'Video', fr: 'Vidéo' },
    tagline: {
      pt: 'Spots, institucionais e conteúdo social com produção fim a fim.',
      en: 'Spots, corporate films and social content with end-to-end production.',
      fr: 'Spots, films institutionnels et contenus social avec production de bout en bout.',
    },
  },
  {
    slug: 'cobertura-eventos',
    cat: 'audiovisual',
    title: { pt: 'Cobertura de Eventos', en: 'Event Coverage', fr: 'Couverture d’événements' },
    tagline: {
      pt: 'Vídeo e foto ao vivo ou editado para amplificar conferências e lançamentos.',
      en: 'Live or edited video and photo to amplify conferences and launches.',
      fr: 'Vidéo et photo live ou montée pour amplifier conférences et lancements.',
    },
  },
  {
    slug: 'motion-graphics',
    cat: 'animacao',
    title: { pt: 'Motion Graphics', en: 'Motion Graphics', fr: 'Motion design' },
    tagline: {
      pt: 'Animação gráfica para logos, UI, explicadores e campanhas.',
      en: 'Graphic animation for logos, UI, explainers and campaigns.',
      fr: 'Animation graphique pour logos, UI, explainers et campagnes.',
    },
  },
  {
    slug: 'animacao-corporativa-educativa',
    cat: 'animacao',
    title: { pt: 'Animação Corporativa e Educativa', en: 'Corporate & Educational Animation', fr: 'Animation corporate et pédagogique' },
    tagline: {
      pt: 'Vídeos que formam equipas e explicam processos com clareza.',
      en: 'Films that train teams and explain processes with clarity.',
      fr: 'Films qui forment les équipes et expliquent les process avec clarté.',
    },
  },
  {
    slug: 'efeitos-especiais',
    cat: 'animacao',
    title: { pt: 'Efeitos Especiais', en: 'Visual Effects', fr: 'Effets spéciaux' },
    tagline: {
      pt: 'VFX e compositing para reforçar realismo ou fantasia em vídeo.',
      en: 'VFX and compositing to heighten realism or fantasy in video.',
      fr: 'VFX et compositing pour renforcer réalisme ou fantaisie en vidéo.',
    },
  },
  {
    slug: 'animacao-produto',
    cat: 'animacao',
    title: { pt: 'Animação de Produto', en: 'Product Animation', fr: 'Animation produit' },
    tagline: {
      pt: 'Renders 3D e animações que mostram detalhes impossíveis em foto.',
      en: '3D renders and animations that show details hard to capture in photo.',
      fr: 'Rendus 3D et animations qui montrent des détails difficiles en photo.',
    },
  },
  {
    slug: 'animacao-publicitaria-social',
    cat: 'animacao',
    title: { pt: 'Animação Publicitária e Social', en: 'Advertising & Social Animation', fr: 'Animation publicitaire et social' },
    tagline: {
      pt: 'Bumps, stingers e criativos motion para feeds e media.',
      en: 'Bumps, stingers and motion creatives for feeds and media.',
      fr: 'Bumps, stingers et créas motion pour feeds et media.',
    },
  },
];

function buildPage(def: Def, lang: Lang): ServicePageMessage {
  const facts = SERVICE_PAGE_FACTS[def.slug];
  const labels = SERVICE_SECTION_LABELS[lang];
  const seo = getServicePageSeo(def.slug, lang);
  const title = def.title[lang];
  return {
    metaTitle: seo.metaTitle,
    metaDescription: seo.metaDescription,
    seoKeywords: seo.keywords,
    schemaFaqs: seo.schemaFaqs,
    hero: {
      label: CATEGORY_LABEL[def.cat][lang],
      title,
      subtitle: def.tagline[lang],
    },
    intro: { text: facts.definition[lang] },
    definitionTitle: labels.definition,
    definition: facts.definition[lang],
    deliverablesTitle: labels.deliverables,
    deliverables: [...facts.deliverables[lang]],
    whenToChooseTitle: labels.whenToChoose,
    whenToChoose: facts.whenToChoose[lang],
    timelineTitle: labels.timeline,
    timeline: facts.timeline[lang],
    diagnostic: {
      title: labels.diagnosticTitle,
      description: labels.diagnosticDescription,
      cta: labels.diagnosticCta,
    },
    faqSectionTitle: labels.faq,
  };
}

export const servicePagesByLocale: Record<Lang, Record<ServicePageSlug, ServicePageMessage>> = {
  pt: Object.fromEntries(DEFS.map((d) => [d.slug, buildPage(d, 'pt')])) as Record<ServicePageSlug, ServicePageMessage>,
  en: Object.fromEntries(DEFS.map((d) => [d.slug, buildPage(d, 'en')])) as Record<ServicePageSlug, ServicePageMessage>,
  fr: Object.fromEntries(DEFS.map((d) => [d.slug, buildPage(d, 'fr')])) as Record<ServicePageSlug, ServicePageMessage>,
};

const slugSet = new Set(DEFS.map((d) => d.slug));
for (const s of SERVICE_PAGE_SLUGS) {
  if (!slugSet.has(s)) {
    throw new Error(`Missing service page definition for slug: ${s}`);
  }
}

export const SERVICE_SLUG_CATEGORY = Object.fromEntries(DEFS.map((d) => [d.slug, d.cat])) as Record<ServicePageSlug, ServicePageCategory>;

export function getServicePageCategory(slug: ServicePageSlug): ServicePageCategory {
  return SERVICE_SLUG_CATEGORY[slug];
}

/** Anchor id for the per-slug AI diagnostic (one section per service page). */
export function getServicosAiSectionIdForSlug(slug: ServicePageSlug): string {
  return `servicos-ai-${slug}`;
}
