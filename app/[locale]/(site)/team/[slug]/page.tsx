import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { articlesByAuthor } from '@/lib/internalLinks';
import { breadcrumbJsonLd, getPageMetadata, getSiteUrl, jsonLdScript, personJsonLd } from '@/lib/seo';

export const revalidate = 300;
export const dynamicParams = false;

const teamMembers = [
  {
    slug: 'ricardo-pedro',
    name: 'Ricardo Pedro',
    role: 'CEO | 2D Animator',
    image: '/images/team/member-1.jpg',
    description: {
      pt: `Fundador da Flow Productions e verdadeiro motor do nosso movimento, o Ricardo é quem orienta a equipa com visão, cuidado e foco no crescimento da marca e das pessoas que a fazem acontecer.

A sua grande paixão é a animação 2D e motion graphics, área onde começou a dar forma ao sonho que hoje é a Flow.

O nosso boss é movido a cafeína e nunca recusa um docinho. Sempre em busca de novas formas de evoluir, acredita no self-improvement constante e em manter a criatividade em fluxo.

Com o Ricardo, a Flow nunca fica parada: há sempre uma nova ideia, um novo caminho e muita energia em movimento.`,
      en: `Founder of Flow Productions and the true driving force behind our movement, Ricardo guides the team with vision, care, and a focus on brand growth and the people who make it happen.

His greatest passion is 2D animation and motion graphics — the area where he first began shaping the dream that is now Flow.

Our boss runs on caffeine and never turns down a sweet treat. Always searching for new ways to grow, he believes in constant self-improvement and keeping creativity flowing.

With Ricardo, Flow never stands still: there's always a new idea, a new path, and plenty of energy in motion.`,
      fr: `Fondateur de Flow Productions et véritable moteur de notre mouvement, Ricardo guide l'équipe avec vision, bienveillance et focus sur la croissance de la marque et des personnes qui la font exister.

Sa grande passion est l'animation 2D et le motion graphics — le domaine dans lequel il a commencé à donner forme au rêve qui est aujourd'hui Flow.

Notre boss fonctionne à la caféine et ne refuse jamais une douceur. Toujours en quête de nouvelles façons de progresser, il croit en l'amélioration constante et en la créativité en mouvement.

Avec Ricardo, Flow ne s'arrête jamais : il y a toujours une nouvelle idée, un nouveau chemin et beaucoup d'énergie en mouvement.`,
    },
  },
  {
    slug: 'veronica-guerreiro',
    name: 'Verónica Guerreiro',
    role: 'Design Thinker | Project Manager',
    image: '/images/team/member-2.jpg',
    description: {
      pt: `Na Flow, a Verónica é quem transforma criatividade em forma e método. Especialista em design gráfico, domina o universo das gráficas e garante que todos os detalhes fluem com qualidade.

Mas o seu papel vai muito além do design. É quem organiza o caos criativo com método e empatia, assegurando que tudo corre bem para a equipa, para o cliente e para o utilizador.

No dia a dia, é conhecida como a "mãe do escritório". Entre um café com aroma inconfundível, o amor assumido pela cor rosa e uma paixão por comédias românticas, traz sempre um toque de cuidado e proximidade a cada projeto.

Com a Verónica, não é só o design que ganha consistência; é a equipa inteira que encontra alguém pronto a ouvir, organizar e manter o fluxo no caminho certo.`,
      en: `At Flow, Verónica is the one who transforms creativity into form and method. A graphic design specialist, she masters the world of visual production and ensures every detail flows with quality.

But her role goes far beyond design. She organises the creative chaos with method and empathy, making sure everything runs smoothly for the team, the client, and the end user.

In day-to-day life, she's known as the "office mum". Between her unmistakable coffee aroma, her openly declared love for the colour pink, and a passion for romantic comedies, she always brings a touch of care and warmth to every project.

With Verónica, it's not just the design that gains consistency — it's the whole team that finds someone ready to listen, organise, and keep the flow on the right track.`,
      fr: `Chez Flow, Verónica est celle qui transforme la créativité en forme et en méthode. Spécialiste en design graphique, elle maîtrise l'univers de la production visuelle et veille à ce que chaque détail coule avec qualité.

Mais son rôle va bien au-delà du design. C'est elle qui organise le chaos créatif avec méthode et empathie, en s'assurant que tout se passe bien pour l'équipe, le client et l'utilisateur.

Au quotidien, elle est connue comme la "maman du bureau". Entre son café au parfum inimitable, son amour affiché pour la couleur rose et sa passion pour les comédies romantiques, elle apporte toujours une touche de soin et de proximité à chaque projet.

Avec Verónica, ce n'est pas seulement le design qui gagne en cohérence — c'est toute l'équipe qui trouve quelqu'un prêt à écouter, organiser et maintenir le flux sur la bonne voie.`,
    },
  },
  {
    slug: 'jose-carvalho',
    name: 'José Carvalho',
    role: 'CXO & UI Designer | AI Specialist',
    image: '/images/team/member-3.jpg',
    description: {
      pt: `O José é quem garante que a experiência do utilizador flui sempre no caminho certo. Com um olhar criativo e estratégico, idealiza designs cativantes e interfaces intuitivas que comunicam com impacto e tornam cada interação simples e memorável.

Motard assumido da Flow, fã de música rock e orgulhoso dono do melhor cabelo do escritório, traz sempre uma energia única à equipa. Entre layouts e batalhas de Pokémon, encontra o equilíbrio perfeito entre detalhe e imaginação.

Com o José, os projetos digitais ganham atitude e ritmo, fluindo de dentro para fora dos ecrãs.`,
      en: `José is the one who ensures the user experience always flows in the right direction. With a creative and strategic eye, he conceives captivating designs and intuitive interfaces that communicate with impact and make every interaction simple and memorable.

Flow's self-confessed motorcycle enthusiast, rock music fan, and proud owner of the best hair in the office, he always brings a unique energy to the team. Between layouts and Pokémon battles, he finds the perfect balance between detail and imagination.

With José, digital projects gain attitude and rhythm, flowing from inside the screens outward.`,
      fr: `José est celui qui s'assure que l'expérience utilisateur coule toujours dans la bonne direction. Avec un regard créatif et stratégique, il conçoit des designs captivants et des interfaces intuitives qui communiquent avec impact et rendent chaque interaction simple et mémorable.

Le motard assumé de Flow, fan de musique rock et fier propriétaire de la meilleure chevelure du bureau, il apporte toujours une énergie unique à l'équipe. Entre les mises en page et les batailles Pokémon, il trouve l'équilibre parfait entre détail et imagination.

Avec José, les projets digitaux gagnent en attitude et en rythme, coulant de l'intérieur des écrans vers l'extérieur.`,
    },
  },
  {
    slug: 'mariana-rocha',
    name: 'Mariana Rocha',
    role: 'CMO | Social Media Manager',
    image: '/images/team/member-4.jpg',
    description: {
      pt: `A Mariana é a voz criativa da Flow. Especialista em copy e content writing, estratégia de conteúdo e storytelling, pega em ideias e transforma-as em palavras que fluem sempre com intenção.

Quando não está a escrever, está a viver histórias: devora todos os filmes e séries à face da terra, acompanha as trends e fofocas da pop culture como ninguém e tem sempre um meme ou uma resposta na ponta da língua.

Com a Mariana, cada palavra encontra o seu fluxo.`,
      en: `Mariana is Flow's creative voice. A specialist in copywriting, content writing, content strategy, and storytelling, she takes ideas and turns them into words that always flow with intention.

When she's not writing, she's living stories: she devours every film and series on the planet, follows pop culture trends and gossip like no one else, and always has a meme or a comeback ready on the tip of her tongue.

With Mariana, every word finds its flow.`,
      fr: `Mariana est la voix créative de Flow. Spécialiste en copywriting, rédaction de contenu, stratégie de contenu et storytelling, elle prend des idées et les transforme en mots qui coulent toujours avec intention.

Quand elle n'écrit pas, elle vit des histoires : elle dévore tous les films et séries du monde, suit les tendances et les potins de la pop culture comme personne et a toujours un mème ou une réponse sur le bout de la langue.

Avec Mariana, chaque mot trouve son flux.`,
    },
  },
  {
    slug: 'antonio-fernandes',
    name: 'António Fernandes',
    role: 'Design & Branding',
    image: '/images/team/member-6.jpg',
    description: {
      pt: `O António é quem dá identidade às ideias na Flow. Mestre do design editorial e do detalhe tipográfico, cria visuais com alma, consistência e aquele toque que faz a diferença.

Natural de Tavira (e com muito orgulho), fala fluentemente a língua da ironia, sendo o design a sua segunda língua oficial. Fã assumido do Lidl, não dispensa uma boa fofoca e tem o riso (e os espirros) mais reconhecíveis da equipa.

Com o António, cada projeto ganha personalidade e uma identidade visual que flui de forma única.`,
      en: `António is the one who gives identity to ideas at Flow. A master of editorial design and typographic detail, he creates visuals with soul, consistency, and that touch that makes all the difference.

Originally from Tavira (and proud of it), he speaks fluent irony, with design being his official second language. A self-confessed Lidl fan, he never passes up good gossip and has the most recognisable laugh (and sneezes) in the team.

With António, every project gains personality and a visual identity that flows in a unique way.`,
      fr: `António est celui qui donne une identité aux idées chez Flow. Maître du design éditorial et du détail typographique, il crée des visuels avec âme, cohérence et cette touche qui fait toute la différence.

Originaire de Tavira (et fier de l'être), il parle couramment l'ironie, le design étant sa deuxième langue officielle. Fan assumé du Lidl, il ne rate jamais un bon potins et a le rire (et les éternuements) les plus reconnaissables de l'équipe.

Avec António, chaque projet gagne en personnalité et une identité visuelle qui coule de façon unique.`,
    },
  },
  {
    slug: 'maeva-ferrand',
    name: 'Maeva Ferrand',
    role: 'Branding & Design',
    image: '/images/team/member-7.jpg',
    description: {
      pt: `A Maeva é quem mistura cor, equilíbrio e propósito em cada uma das suas criações. Com um olhar afinado para branding e social media design, aplica as suas ideias em peças que comunicam com clareza, harmonia e impacto. Pensa e prepara os seus projetos ao detalhe, sempre com a missão de alinhar estética e estratégia.

Fora do ecrã, é especialista em journaling e scrapbooking, tem um conhecimento infindável sobre geografia e partilha o dia a dia com o seu companheiro de quatro patas, o Teo. É fã de saladinhas e comida saudável, além de leitora ávida, sempre em busca de inspiração nas páginas que percorre.

Com a Maeva, o design respira frescura, equilíbrio e detalhes que fazem a diferença tanto no feed como fora dele.`,
      en: `Maeva is the one who blends colour, balance, and purpose into each of her creations. With a refined eye for branding and social media design, she brings her ideas to life in pieces that communicate with clarity, harmony, and impact. She thinks through and prepares every project down to the last detail, always with the mission of aligning aesthetics and strategy.

Off-screen, she's an expert in journaling and scrapbooking, has an endless knowledge of geography, and shares her daily life with her four-legged companion, Teo. She's a fan of salads and healthy food, as well as an avid reader, always searching for inspiration in the pages she turns.

With Maeva, design breathes freshness, balance, and details that make a difference both in the feed and beyond it.`,
      fr: `Maeva est celle qui mélange couleur, équilibre et intention dans chacune de ses créations. Avec un œil aiguisé pour le branding et le social media design, elle concrétise ses idées dans des pièces qui communiquent avec clarté, harmonie et impact. Elle pense et prépare chaque projet dans les moindres détails, toujours avec la mission d'aligner esthétique et stratégie.

Hors écran, elle est experte en journaling et scrapbooking, possède une connaissance infinie de la géographie et partage son quotidien avec son compagnon à quatre pattes, Teo. Elle est fan de salades et de nourriture saine, et lectrice avide, toujours en quête d'inspiration dans les pages qu'elle parcourt.

Avec Maeva, le design respire fraîcheur, équilibre et des détails qui font la différence aussi bien dans le feed qu'en dehors.`,
    },
  },
  {
    slug: 'guilherme-bordoni',
    name: 'Guilherme Bordoni',
    role: 'Video Producer',
    image: '/images/team/member-9.jpg',
    description: {
      pt: `O Guilherme é o tipo de pessoa que vê o mundo em frames. Movido por vídeo, música e cor, torna cada desafio audiovisual numa peça que se faz sentir. Do motion design à realização, passa os dias a traduzir emoções em imagem e a dar vida ao que antes existia só em ideia.

Apaixonado por música, toca saxofone e tem o dom de reconhecer uma canção logo nos primeiros acordes (não é mito, é mesmo talento). Fora das câmaras, troca o tripé pelos desportos de equipa: futebol, voleibol, natação ou dodgeball, vale tudo menos ginásio.

Com o Guilherme, as ideias ganham vida e uma boa dose de criatividade.`,
      en: `Guilherme is the kind of person who sees the world in frames. Driven by video, music, and colour, he turns every audiovisual challenge into a piece that makes itself felt. From motion design to directing, he spends his days translating emotions into images and bringing to life what once existed only as an idea.

Passionate about music, he plays the saxophone and has the gift of recognising a song from the very first notes (it's not a myth — it's genuine talent). Off-camera, he swaps the tripod for team sports: football, volleyball, swimming or dodgeball — anything but the gym.

With Guilherme, ideas come to life with a healthy dose of creativity.`,
      fr: `Guilherme est le genre de personne qui voit le monde en frames. Animé par la vidéo, la musique et la couleur, il transforme chaque défi audiovisuel en une pièce qui se fait ressentir. Du motion design à la réalisation, il passe ses journées à traduire des émotions en images et à donner vie à ce qui n'existait auparavant qu'en idée.

Passionné de musique, il joue du saxophone et a le don de reconnaître une chanson dès les premières notes (ce n'est pas un mythe — c'est un vrai talent). Hors caméra, il échange le trépied pour les sports collectifs : football, volleyball, natation ou dodgeball — tout sauf la salle de sport.

Avec Guilherme, les idées prennent vie avec une bonne dose de créativité.`,
    },
  },
  {
    slug: 'carlos-mar-tech',
    name: 'Carlos Justino',
    role: 'Innovation Lead | AI & MarTech',
    image: '/images/team/member-10.jpeg',
    description: {
      pt: `O Carlos Justino lidera a vertente de inovação da Flow, com foco em Inteligência Artificial e MarTech. Trabalha na interseção entre estratégia e execução, desenvolvendo soluções práticas: desde automação e agentes de IA até ferramentas que ajudam marcas e equipas a ganhar mais velocidade, consistência e escala.

Com um percurso entre Portugal, Inglaterra e Brasil, traz uma visão prática e global ao que faz. Gosta de transformar ideias em soluções reais, desafiar-se (dentro e fora do trabalho) e manter disciplina através de rotinas que incluem leitura, reflexão e prática de defesa pessoal.`,
      en: `Carlos Justino leads Flow's innovation strand, with a focus on Artificial Intelligence and MarTech. He works at the intersection of strategy and execution, developing practical solutions — from automation and AI agents to tools that help brands and teams gain more speed, consistency, and scale.

With experience across Portugal, England, and Brazil, he brings a practical, global outlook to his work. He enjoys turning ideas into real solutions, challenging himself in and out of work, and staying disciplined through routines that include reading, reflection, and personal defence practice.`,
      fr: `Carlos Justino dirige le volet innovation de Flow, avec un focus sur l'intelligence artificielle et le MarTech. Il travaille à l'intersection de la stratégie et de l'exécution, en développant des solutions concrètes : de l'automatisation et des agents IA aux outils qui aident les marques et les équipes à gagner en vélocité, cohérence et ampleur.

Avec un parcours entre le Portugal, l'Angleterre et le Brésil, il apporte une vision pratique et globale à son travail. Il aime transformer les idées en solutions réelles, se challenger au travail comme ailleurs, et cultiver la discipline grâce à des routines qui incluent lecture, réflexion et pratique d'autodéfense.`,
    },
  },
  {
    slug: 'leandro-justino',
    name: 'Leandro Justino',
    role: 'AI Product Engineer',
    image: '/images/team/member-11.jpg',
    description: {
      pt: `O Leandro é AI Product Engineer na Flow, focado no desenvolvimento de websites, aplicações e ferramentas com recurso a Inteligência Artificial. Trabalha na criação de soluções práticas e escaláveis, transformando ideias em produtos funcionais através de uma abordagem orientada à execução.

Fora do código, tem um percurso sólido em defesa pessoal, com mais de 8 anos de treino e cinturão castanho. Divide o tempo entre jogos, séries, anime e música (com preferência por rock) e mantém um gosto especial pelo Japão, o seu país de eleição.

Com o Leandro, as ideias ganham vida rápida e passam do conceito ao produto com muito flow.`,
      en: `Leandro is AI Product Engineer at Flow, focused on developing websites, applications and tools powered by Artificial Intelligence. He works on building practical, scalable solutions, turning ideas into functional products through an execution-driven approach.

Outside of code, he has a strong background in personal defence, with over eight years of training and a brown belt. He splits his time between games, series, anime and music (with a soft spot for rock), and has a special love for Japan — his country of choice.

With Leandro, ideas come to life quickly and move from concept to product with real flow.`,
      fr: `Leandro est AI Product Engineer chez Flow, axé sur le développement de sites web, d'applications et d'outils s'appuyant sur l'intelligence artificielle. Il conçoit des solutions concrètes et évolutives, transformant les idées en produits fonctionnels avec une approche tournée vers l'exécution.

Hors du code, il a un solide parcours en autodéfense, avec plus de huit ans de pratique et une ceinture marron. Il partage son temps entre jeux, séries, anime et musique (avec une préférence pour le rock), et garde un attachement particulier pour le Japon, son pays de cœur.

Avec Leandro, les idées prennent vie vite et passent du concept au produit avec beaucoup de flow.`,
    },
  },
  {
    slug: 'diogo',
    name: 'Diogo',
    role: 'Motion Designer & VFX',
    image: '/images/team/member-12.webp',
    imageAlt:
      'Diogo, Motion Designer & VFX at Flow Productions, seated at a table with cards and a Poké Ball mug',
    description: {
      pt: `O Diogo é o Motion Designer & VFX da Flow. Acrescenta aquele detalhe a mais nos projetos de vídeo e animação, transforma ideias e dá ritmo ao que vemos. Há coisas que só precisam de um pequeno efeito, ou de mais cinco segundos de trabalho, para ficarem bem mais interessantes.

Não descansa enquanto não chega ao resultado que tem na cabeça. Pode passar horas nos mesmos cinco segundos de animação, porque se ainda não está lá, ainda não está terminado.

Fora do trabalho, divide-se entre projetos na cave e jogos de cartas. Pokémon, filosofia ou paleontologia dão conversa para horas, e a imitação do Donald merece ser ouvida. Com o Diogo, cada projeto ganha essa mistura de exigência, criatividade e personalidade.`,
      en: `Diogo is Flow's Motion Designer & VFX. He adds that extra detail to video and animation projects, turns ideas into pictures, and gives rhythm to what we see. Some things only need a small effect, or five more seconds of work, to become much more interesting.

He doesn't rest until he reaches the result he has in his head. He can spend hours on the same five seconds of animation, because if it isn't there yet, it isn't finished.

Outside of work, he splits his time between projects in his basement and card games. Pokémon, philosophy or palaeontology can keep a conversation going for hours, and his Donald impression is worth hearing. With Diogo, every project gains that mix of rigour, creativity and personality.`,
      fr: `Diogo est le Motion Designer & VFX de Flow. Il ajoute ce détail en plus aux projets de vidéo et d'animation, transforme les idées et donne du rythme à ce que l'on voit. Certaines choses n'ont besoin que d'un petit effet, ou de cinq secondes de travail en plus, pour devenir bien plus intéressantes.

Il ne lâche pas tant qu'il n'atteint pas le résultat qu'il a en tête. Il peut passer des heures sur les mêmes cinq secondes d'animation, parce que si ce n'est pas encore là, ce n'est pas terminé.

En dehors du travail, il se partage entre les projets dans sa cave et les jeux de cartes. Pokémon, philosophie ou paléontologie nourrissent des heures de conversation, et son imitation de Donald mérite d'être entendue. Avec Diogo, chaque projet gagne ce mélange d'exigence, de créativité et de personnalité.`,
    },
  },
];

type TeamLocale = 'pt' | 'en' | 'fr';

const TEAM_EXPERTISE: Record<string, Record<TeamLocale, string[]>> = {
  'ricardo-pedro': {
    pt: ['Animação 2D', 'Motion graphics', 'Direção criativa'],
    en: ['2D animation', 'Motion graphics', 'Creative direction'],
    fr: ['Animation 2D', 'Motion design', 'Direction créative'],
  },
  'veronica-guerreiro': {
    pt: ['Design gráfico', 'Gestão de projeto', 'Produção impressa'],
    en: ['Graphic design', 'Project management', 'Print production'],
    fr: ['Design graphique', 'Gestion de projet', 'Production imprimée'],
  },
  'jose-carvalho': {
    pt: ['UX/UI', 'Experiência de utilizador', 'Inteligência artificial'],
    en: ['UX/UI', 'User experience', 'Artificial intelligence'],
    fr: ['UX/UI', 'Expérience utilisateur', 'Intelligence artificielle'],
  },
  'mariana-rocha': {
    pt: ['Estratégia de conteúdo', 'Redes sociais', 'Copywriting'],
    en: ['Content strategy', 'Social media', 'Copywriting'],
    fr: ['Stratégie de contenu', 'Réseaux sociaux', 'Copywriting'],
  },
  'antonio-fernandes': {
    pt: ['Branding', 'Design editorial', 'Tipografia'],
    en: ['Branding', 'Editorial design', 'Typography'],
    fr: ['Branding', 'Design éditorial', 'Typographie'],
  },
  'maeva-ferrand': {
    pt: ['Branding', 'Design para redes sociais', 'Identidade visual'],
    en: ['Branding', 'Social media design', 'Visual identity'],
    fr: ['Branding', 'Design pour les réseaux sociaux', 'Identité visuelle'],
  },
  'guilherme-bordoni': {
    pt: ['Produção de vídeo', 'Realização', 'Motion design'],
    en: ['Video production', 'Directing', 'Motion design'],
    fr: ['Production vidéo', 'Réalisation', 'Motion design'],
  },
  'carlos-mar-tech': {
    pt: ['MarTech', 'Inteligência artificial', 'Automação', 'Agentes de IA'],
    en: ['MarTech', 'Artificial intelligence', 'Automation', 'AI agents'],
    fr: ['MarTech', 'Intelligence artificielle', 'Automatisation', 'Agents IA'],
  },
  'leandro-justino': {
    pt: ['Desenvolvimento web', 'Produtos com IA', 'Aplicações'],
    en: ['Web development', 'AI products', 'Applications'],
    fr: ['Développement web', 'Produits IA', 'Applications'],
  },
  diogo: {
    pt: ['Motion design', 'VFX', 'Efeitos visuais', 'Animação 2D e 3D', 'Pós-produção de vídeo'],
    en: ['Motion Design', 'VFX', 'Visual Effects', '2D & 3D Animation', 'Video Post-Production'],
    fr: ['Motion design', 'VFX', 'Effets visuels', 'Animation 2D et 3D', 'Post-production vidéo'],
  },
};

const TEAM_SAME_AS: Partial<Record<string, readonly string[]>> = {};

function expertiseFor(slug: string, locale: string): string[] {
  const entry = TEAM_EXPERTISE[slug];
  if (!entry) return [];
  if (locale === 'en' || locale === 'fr') return entry[locale];
  return entry.pt;
}

export const TEAM_MEMBER_SLUGS = teamMembers.map((member) => member.slug);

function normalizePersonName(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

export function teamMemberSlugForAuthor(name: string): string | null {
  const target = normalizePersonName(name);
  if (!target) return null;
  return teamMembers.find((item) => normalizePersonName(item.name) === target)?.slug ?? null;
}

export function teamProfileUrlForAuthor(name: string, locale: string): string | null {
  const slug = teamMemberSlugForAuthor(name);
  if (!slug) return null;
  return `${getSiteUrl()}/${locale}/team/${slug}`;
}

export function teamLlmsEntries(locale: string) {
  const siteUrl = getSiteUrl();
  return teamMembers.map((member) => ({
    name: member.name,
    role: member.role,
    url: `${siteUrl}/${locale}/team/${member.slug}`,
    summary: (member.description.en.split('\n\n')[0] ?? '').replace(/\s+/g, ' ').trim(),
  }));
}

export function generateStaticParams() {
  const locales = ['pt', 'en', 'fr'];
  return locales.flatMap((locale) =>
    TEAM_MEMBER_SLUGS.map((slug) => ({ locale, slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const member = teamMembers.find((m) => m.slug === slug);

  if (!member) {
    notFound();
  }

  const description = member.description[locale as keyof typeof member.description] || member.description.pt;
  const metaDescription = `${member.name}, ${member.role} at Flow Productions. ${description.slice(0, 100).replace(/\s+/g, ' ')}…`;

  return getPageMetadata(locale, {
    title: `${member.name}`,
    description: metaDescription,
    path: `team/${slug}`,
  });
}

export default async function TeamMemberPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const member = teamMembers.find((m) => m.slug === slug);

  if (!member) {
    notFound();
  }

  const description = member.description[locale as keyof typeof member.description] || member.description.pt;
  const t = await getTranslations({ locale, namespace: 'authority' });
  const tNav = await getTranslations({ locale, namespace: 'nav' });
  const expertise = expertiseFor(member.slug, locale);
  const sameAs = TEAM_SAME_AS[member.slug] ?? [];
  const articles = await articlesByAuthor(member.name, locale);
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/${locale}/team/${member.slug}`;
  const profileDescription = (description.split('\n\n').find(Boolean) ?? description).replace(/\s+/g, ' ').trim();
  const personSchema = personJsonLd({
    slug: member.slug,
    name: member.name,
    jobTitle: member.role,
    description: profileDescription,
    image: `${siteUrl}${member.image}`,
    url: pageUrl,
    knowsAbout: expertise,
    sameAs: [...sameAs],
  });
  const breadcrumbSchema = breadcrumbJsonLd([
    { name: 'Flow Productions', url: `${siteUrl}/${locale}` },
    { name: t('team'), url: `${siteUrl}/${locale}/sobre-nos` },
    { name: member.name, url: pageUrl },
  ]);

  return (
    <div className="pt-20 min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript([personSchema, breadcrumbSchema]) }} />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <Breadcrumb
          items={[
            { name: tNav('home'), href: '/' },
            { name: t('team'), href: '/sobre-nos' },
            { name: member.name, href: `/team/${member.slug}` },
          ]}
        />

        {/* Title block */}
        <div className="mb-8 lg:mb-10 text-center lg:text-left">
          <p className="text-[11px] font-semibold tracking-[0.25em] uppercase text-gray-500 mb-2">
            {member.role}
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-black leading-tight">
            {member.name}
          </h1>
        </div>

        {/* Photo + overlapping grey bio box */}
        {/* On mobile: stacked. On desktop: photo left, grey box overlaps from mid-photo */}
        <div className="flex flex-col lg:block lg:relative lg:pb-16 lg:min-h-[600px]">

          {/* Photo */}
          <div className="lg:w-[48%] lg:relative lg:z-0">
            <div className="aspect-[3/4] sm:aspect-[4/5] lg:aspect-[3/4] bg-gray-100 overflow-hidden relative">
              <Image
                src={member.image}
                alt={'imageAlt' in member && member.imageAlt ? member.imageAlt : `${member.name}, ${member.role} at Flow Productions`}
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover object-top"
              />
            </div>
          </div>

          {/* Grey bio box — on desktop: absolutely positioned, overlaps photo bottom-right */}
          <div className="mt-6 lg:mt-0 lg:absolute lg:top-[28%] lg:right-0 lg:w-[58%] xl:w-[62%] lg:z-10">
            <div className="bg-[#ebebeb] p-6 sm:p-8 lg:p-10">
              <div className="space-y-5 text-[#3d3d3d] leading-relaxed text-base sm:text-[1.05rem]">
                {description
                  .split('\n\n')
                  .filter(Boolean)
                  .map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
              </div>
            </div>
          </div>
        </div>

        <section className="mt-10 border-t border-gray-100 pt-8">
          {expertise.length > 0 ? (
            <div>
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-gray-500">{t('specialties')}</h2>
              <ul className="flex flex-wrap gap-2">
                {expertise.map((item) => (
                  <li key={item} className="rounded-full border border-gray-200 px-3 py-1 text-sm text-gray-700">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {sameAs.length > 0 ? (
            <p className="mt-6">
              {sameAs.map((url) => (
                <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-[#5b54a0] hover:underline">
                  {t('linkedin')}
                </a>
              ))}
            </p>
          ) : null}
          {articles.length > 0 ? (
            <div className="mt-8">
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-gray-500">{t('articles')}</h2>
              <ul className="space-y-2">
                {articles.map((article) => (
                  <li key={article.href}>
                    <Link href={article.href} className="font-medium text-black hover:text-[#5b54a0]">
                      {article.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
}
