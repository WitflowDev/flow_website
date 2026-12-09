type Faq = { question: string; answer: string };
type Lang = 'pt' | 'en' | 'fr';

export type CategorySchemaKey =
  | 'design'
  | 'marketing'
  | 'audiovisual'
  | 'animacao'
  | 'projetos-sociais';

const SERVICE_TYPES: Record<CategorySchemaKey, string> = {
  design: 'Graphic Design',
  marketing: 'Digital Marketing',
  audiovisual: 'Audiovisual Production',
  animacao: 'Animation Production',
  'projetos-sociais': 'Social Impact Communication',
};

const FAQS: Record<CategorySchemaKey, Record<Lang, Faq[]>> = {
  design: {
    pt: [
      {
        question: 'O que inclui um projeto de identidade visual?',
        answer:
          'Um projeto de identidade visual inclui a criação do logótipo, definição da paleta de cores, tipografia, padrões gráficos e manual de marca. O objetivo é garantir consistência em todos os pontos de contacto da marca.',
      },
      {
        question: 'A Flow Productions cria websites?',
        answer:
          'Sim. Desenvolvemos websites modernos e responsivos para empresas e marcas, com foco em experiência do utilizador, performance e identidade visual.',
      },
      {
        question: 'Quanto custa criar um logótipo com a Flow Productions?',
        answer:
          'O custo varia consoante o âmbito do projeto. Contacte-nos para um orçamento personalizado em info@flowproductions.pt.',
      },
    ],
    en: [
      {
        question: 'What does a visual identity project include?',
        answer:
          'A visual identity project includes the logo, colour palette, typography, graphic patterns and a brand guide. The goal is consistency across every brand touchpoint.',
      },
      {
        question: 'Does Flow Productions build websites?',
        answer:
          'Yes. We design modern, responsive websites for companies and brands, with a focus on user experience, performance and visual identity.',
      },
      {
        question: 'How much does a logo cost at Flow Productions?',
        answer:
          'The cost depends on the scope of the project. Contact us for a tailored quote at info@flowproductions.pt.',
      },
    ],
    fr: [
      {
        question: 'Que comprend un projet d\'identité visuelle ?',
        answer:
          'Un projet d\'identité visuelle comprend le logotype, la palette de couleurs, la typographie, les motifs graphiques et un guide de marque. L\'objectif est la cohérence sur tous les points de contact.',
      },
      {
        question: 'Flow Productions crée-t-elle des sites web ?',
        answer:
          'Oui. Nous concevons des sites modernes et responsives pour les entreprises et les marques, axés sur l\'expérience utilisateur, la performance et l\'identité visuelle.',
      },
      {
        question: 'Combien coûte un logotype chez Flow Productions ?',
        answer:
          'Le coût dépend du périmètre du projet. Contactez-nous pour un devis personnalisé à info@flowproductions.pt.',
      },
    ],
  },
  marketing: {
    pt: [
      {
        question: 'O que inclui a gestão de redes sociais?',
        answer:
          'Inclui a criação de conteúdos (textos, imagens e vídeos), planeamento editorial, publicação e monitorização de resultados nas principais plataformas como Instagram, Facebook e LinkedIn.',
      },
      {
        question: 'A Flow Productions faz campanhas de publicidade paga?',
        answer:
          'Sim. Gerimos campanhas de Meta Ads (Facebook e Instagram) e Google Ads, com segmentação de audiências e otimização contínua para maximizar o retorno do investimento.',
      },
      {
        question: 'O que é content writing e como ajuda a minha marca?',
        answer:
          'Content writing é a criação de textos estratégicos para o seu website, blog, redes sociais ou newsletters. Conteúdo bem escrito melhora o SEO, aumenta a credibilidade da marca e aproxima clientes.',
      },
    ],
    en: [
      {
        question: 'What does social media management include?',
        answer:
          'It includes content creation (copy, images and video), an editorial plan, publishing and performance monitoring on platforms such as Instagram, Facebook and LinkedIn.',
      },
      {
        question: 'Does Flow Productions run paid advertising campaigns?',
        answer:
          'Yes. We manage Meta Ads (Facebook and Instagram) and Google Ads, with audience targeting and ongoing optimisation to improve return on investment.',
      },
      {
        question: 'What is content writing and how does it help a brand?',
        answer:
          'Content writing is strategic copy for a website, blog, social channels or newsletters. Clear writing improves SEO, strengthens credibility and brings clients closer to the brand.',
      },
    ],
    fr: [
      {
        question: 'Que comprend la gestion des réseaux sociaux ?',
        answer:
          'Elle comprend la création de contenus (textes, images et vidéos), le planning éditorial, la publication et le suivi des résultats sur Instagram, Facebook et LinkedIn.',
      },
      {
        question: 'Flow Productions gère-t-elle des campagnes publicitaires payantes ?',
        answer:
          'Oui. Nous gérons des campagnes Meta Ads (Facebook et Instagram) et Google Ads, avec ciblage d\'audience et optimisation continue pour améliorer le retour sur investissement.',
      },
      {
        question: 'Qu\'est-ce que le content writing et comment aide-t-il une marque ?',
        answer:
          'Le content writing est la rédaction stratégique pour un site, un blog, les réseaux sociaux ou des newsletters. Un texte clair améliore le SEO, renforce la crédibilité et rapproche les clients.',
      },
    ],
  },
  audiovisual: {
    pt: [
      {
        question: 'Que tipos de vídeo a Flow Productions produz?',
        answer:
          'Produzimos vídeos publicitários, institucionais, promocionais, de eventos, entrevistas e conteúdos para redes sociais. Tratamos de toda a produção: pré-produção, filmagem e edição final.',
      },
      {
        question: 'A Flow Productions também faz fotografia profissional?',
        answer:
          'Sim. Realizamos sessões de fotografia de produto, fotografia corporativa, fotografia de eventos e fotografia de arquitetura e espaços.',
      },
      {
        question: 'Trabalham em todo o Portugal ou apenas no Algarve?',
        answer:
          'A base está em Faro, no Algarve, e há equipa em Lisboa. Realizamos produções em todo o território nacional e no estrangeiro.',
      },
    ],
    en: [
      {
        question: 'What kinds of video does Flow Productions produce?',
        answer:
          'We produce advertising, corporate, promotional and event films, interviews and social content. We handle the full production: pre-production, filming and final edit.',
      },
      {
        question: 'Does Flow Productions also do professional photography?',
        answer:
          'Yes. We shoot product, corporate, event, architecture and space photography.',
      },
      {
        question: 'Do you work across Portugal or only in the Algarve?',
        answer:
          'The studio is based in Faro, in the Algarve, with a team in Lisbon. We produce work across Portugal and abroad.',
      },
    ],
    fr: [
      {
        question: 'Quels types de vidéo Flow Productions produit-elle ?',
        answer:
          'Nous produisons des vidéos publicitaires, institutionnelles, promotionnelles, d\'événements, des interviews et des contenus pour les réseaux sociaux. Nous couvrons toute la production : pré-production, tournage et montage.',
      },
      {
        question: 'Flow Productions fait-elle aussi de la photographie professionnelle ?',
        answer:
          'Oui. Nous réalisons de la photo produit, corporate, d\'événements, d\'architecture et d\'espaces.',
      },
      {
        question: 'Travaillez-vous dans tout le Portugal ou seulement en Algarve ?',
        answer:
          'Le studio est à Faro, en Algarve, avec une équipe à Lisbonne. Nous produisons dans tout le Portugal et à l\'étranger.',
      },
    ],
  },
  animacao: {
    pt: [
      {
        question: 'O que é animação 2D e motion graphics?',
        answer:
          'Animação 2D é a criação de personagens e cenários em duas dimensões. Motion graphics é a animação de elementos gráficos como texto, logótipos e formas para comunicar mensagens de forma dinâmica e apelativa.',
      },
      {
        question: 'Quanto tempo demora a produção de uma animação?',
        answer:
          'O tempo de produção varia consoante a complexidade do projeto. Um vídeo animado de 60 segundos pode demorar entre 2 a 4 semanas, incluindo conceito, storyboard, animação e revisões.',
      },
      {
        question: 'A Flow Productions faz animações para redes sociais?',
        answer:
          'Sim. Criamos animações otimizadas para Instagram, TikTok, YouTube e outras plataformas digitais, com formatos adaptados a cada canal.',
      },
    ],
    en: [
      {
        question: 'What are 2D animation and motion graphics?',
        answer:
          '2D animation creates characters and scenes in two dimensions. Motion graphics animates graphic elements such as type, logos and shapes so a message lands quickly.',
      },
      {
        question: 'How long does an animation take to produce?',
        answer:
          'Timing depends on complexity. A 60-second animated film often takes 2 to 4 weeks, including concept, storyboard, animation and revisions.',
      },
      {
        question: 'Does Flow Productions animate for social media?',
        answer:
          'Yes. We create animation sized for Instagram, TikTok, YouTube and other digital platforms, with formats adapted to each channel.',
      },
    ],
    fr: [
      {
        question: 'Qu\'est-ce que l\'animation 2D et le motion graphics ?',
        answer:
          'L\'animation 2D crée des personnages et des décors en deux dimensions. Le motion graphics anime des éléments graphiques — texte, logos, formes — pour faire passer un message de façon dynamique.',
      },
      {
        question: 'Combien de temps faut-il pour produire une animation ?',
        answer:
          'Le délai dépend de la complexité. Une vidéo animée de 60 secondes prend souvent 2 à 4 semaines, concept, storyboard, animation et révisions compris.',
      },
      {
        question: 'Flow Productions crée-t-elle des animations pour les réseaux sociaux ?',
        answer:
          'Oui. Nous créons des animations adaptées à Instagram, TikTok, YouTube et à d\'autres plateformes, avec des formats propres à chaque canal.',
      },
    ],
  },
  'projetos-sociais': {
    pt: [
      {
        question: 'A Flow Productions trabalha com associações sem fins lucrativos?',
        answer:
          'Sim. Através do Flow Social, apoiamos associações e iniciativas com impacto social, disponibilizando serviços de design, vídeo e comunicação a preços especiais ou pro-bono, consoante o caso.',
      },
      {
        question: 'Que tipo de projetos sociais já apoiaram?',
        answer:
          'Apoiámos projetos como a Liga Portuguesa Contra o Cancro, a ReFood, Hackathons de sustentabilidade e iniciativas de inclusão social. Cada projeto é abordado com o mesmo rigor criativo dos projetos comerciais.',
      },
    ],
    en: [
      {
        question: 'Does Flow Productions work with non-profits?',
        answer:
          'Yes. Through Flow Social we support associations and social-impact initiatives with design, video and communication, at special rates or pro bono depending on the case.',
      },
      {
        question: 'What social projects have you supported?',
        answer:
          'We have supported the Portuguese Cancer League, ReFood, sustainability hackathons and social inclusion initiatives. Each project gets the same creative standard as commercial work.',
      },
    ],
    fr: [
      {
        question: 'Flow Productions travaille-t-elle avec des associations à but non lucratif ?',
        answer:
          'Oui. Avec Flow Social, nous soutenons des associations et des initiatives à impact social en design, vidéo et communication, à tarif adapté ou pro bono selon le cas.',
      },
      {
        question: 'Quels projets sociaux avez-vous déjà soutenus ?',
        answer:
          'Nous avons soutenu la Ligue portugaise contre le cancer, ReFood, des hackathons de durabilité et des initiatives d\'inclusion sociale. Chaque projet reçoit la même exigence créative que les projets commerciaux.',
      },
    ],
  },
};

function schemaLang(locale: string): Lang {
  if (locale === 'en' || locale === 'fr') return locale;
  return 'pt';
}

export function getCategoryServiceType(key: CategorySchemaKey): string {
  return SERVICE_TYPES[key];
}

export function getCategorySchemaFaqs(key: CategorySchemaKey, locale: string): Faq[] {
  return FAQS[key][schemaLang(locale)];
}
