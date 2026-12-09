import { defineService, type ServiceFact } from '@/lib/servicePageFacts/shared';
import type { ServicePageSlug } from '@/lib/serviceItemRoutes';

export const MARKETING_FACTS: Pick<
  Record<ServicePageSlug, ServiceFact>,
  | 'content-strategy'
  | 'copywriting'
  | 'blog-content-writing'
  | 'storytelling'
  | 'brand-strategy'
  | 'social-media-content'
  | 'digital-advertising'
  | 'consultoria'
  | 'content-day'
> = {
  'content-strategy': defineService({
    specific: {
      pt: 'Content strategy decide o que uma marca publica, para quem e como se mede o resultado. A Flow Productions define pilares, formatos e um calendário ligados a cada canal.',
      en: 'Content strategy decides what a brand publishes, for whom, and how the result is judged. Flow Productions defines pillars, formats and a calendar tied to each channel.',
      fr: 'La stratégie de contenu décide ce qu’une marque publie, pour qui, et comment le résultat se juge. Flow Productions définit piliers, formats et un calendrier liés à chaque canal.',
    },
    deliverables: {
      pt: [
        'Pilares de conteúdo com público e objetivo de cada um.',
        'Mapa de formatos por canal.',
        'Calendário editorial do primeiro ciclo.',
        'Critérios de prioridade para aceitar ou recusar temas.',
        'Indicadores simples para rever o que funcionou.',
      ],
      en: [
        'Content pillars with the audience and goal of each one.',
        'Format map by channel.',
        'Editorial calendar for the first cycle.',
        'Priority rules for accepting or refusing topics.',
        'Simple indicators to review what worked.',
      ],
      fr: [
        'Piliers de contenu avec public et objectif de chacun.',
        'Carte des formats par canal.',
        'Calendrier éditorial du premier cycle.',
        'Règles de priorité pour accepter ou refuser un sujet.',
        'Indicateurs simples pour revoir ce qui a fonctionné.',
      ],
    },
    whenToChoose: {
      pt: 'Escolhe Content Strategy quando a equipa publica sem critério, ou quando há canais a mais e mensagem a menos. Social Media Content executa o mês. Blog Content Writing escreve os artigos. Este serviço decide o plano antes da produção.',
      en: 'Choose Content Strategy when the team publishes without a rule, or there are too many channels and too little message. Social Media Content executes the month. Blog Content Writing writes the articles. This service decides the plan before production.',
      fr: 'Choisissez la stratégie de contenu quand l’équipe publie sans règle, ou qu’il y a trop de canaux et trop peu de message. Le contenu social media exécute le mois. La rédaction de blog écrit les articles. Ce service décide le plan avant la production.',
    },
    timeline: {
      pt: 'Um plano para o primeiro ciclo fica habitualmente pronto em 3 a 5 semanas.',
      en: 'A plan for the first cycle is usually ready in 3 to 5 weeks.',
      fr: 'Un plan pour le premier cycle est en général prêt en 3 à 5 semaines.',
    },
  }),
  copywriting: defineService({
    specific: {
      pt: 'Copywriting é o texto que explica uma oferta e pede um passo seguinte. A Flow Productions escreve páginas, anúncios, emails e fichas de produto a partir da objeção do leitor.',
      en: 'Copywriting is the wording that explains an offer and asks for a next step. Flow Productions writes pages, ads, emails and product copy from the reader’s objection.',
      fr: 'Le copywriting est le texte qui explique une offre et demande l’étape suivante. Flow Productions écrit pages, annonces, emails et fiches produit à partir de l’objection du lecteur.',
    },
    deliverables: {
      pt: [
        'Texto de landing page com título, secções e chamada.',
        'Variações de anúncio para teste.',
        'Sequência curta de emails ou mensagens.',
        'Fichas de produto ou serviço com a mesma promessa.',
        'Documento de voz com expressões a usar e a evitar.',
      ],
      en: [
        'Landing-page copy with headline, sections and call to action.',
        'Ad variants for testing.',
        'A short email or message sequence.',
        'Product or service sheets that keep the same claim.',
        'A voice note with phrases to use and to avoid.',
      ],
      fr: [
        'Texte de landing page avec titre, sections et appel à l’action.',
        'Variantes d’annonce pour test.',
        'Courte séquence d’emails ou de messages.',
        'Fiches produit ou service avec la même promesse.',
        'Note de voix avec formulations à utiliser et à éviter.',
      ],
    },
    whenToChoose: {
      pt: 'Escolhe Copywriting quando a página ou o anúncio já têm sítio e falta a frase certa. Blog Content Writing é um artigo longo e pesquisado. Storytelling constrói o arco da marca. Copywriting resolve peças que têm de converter.',
      en: 'Choose Copywriting when the page or the ad already has a place and the right sentence is missing. Blog Content Writing is a long, researched article. Storytelling builds the brand arc. Copywriting solves pieces that have to convert.',
      fr: 'Choisissez le Copywriting quand la page ou l’annonce a déjà sa place et qu’il manque la phrase juste. La rédaction de blog est un article long et documenté. Le storytelling construit l’arc de marque. Le copywriting règle les pièces qui doivent convertir.',
    },
    timeline: {
      pt: 'Um lote de páginas e anúncios fica habitualmente pronto em 1 a 3 semanas.',
      en: 'A batch of pages and ads is usually ready in 1 to 3 weeks.',
      fr: 'Un lot de pages et d’annonces est en général prêt en 1 à 3 semaines.',
    },
  }),
  'blog-content-writing': defineService({
    specific: {
      pt: 'Blog content writing é um artigo que responde a uma pergunta concreta e sustenta a autoridade da marca. A Flow Productions define o ângulo, apoia os pontos e entrega o texto pronto a publicar.',
      en: 'Blog content writing is an article that answers a concrete question and supports the brand’s authority. Flow Productions sets the angle, sources the points and delivers copy ready to publish.',
      fr: 'La rédaction de blog est un article qui répond à une question précise et soutient l’autorité de la marque. Flow Productions fixe l’angle, documente les points et livre un texte prêt à publier.',
    },
    deliverables: {
      pt: [
        'Brief do artigo com pergunta, leitor e ângulo.',
        'Texto com títulos, subtítulos e parágrafos publicáveis.',
        'Meta title e meta description.',
        'Sugestões de ligações internas para serviços ou artigos.',
        'Lista de fontes usadas na pesquisa.',
      ],
      en: [
        'Article brief with the question, reader and angle.',
        'Copy with headings, subheadings and publishable paragraphs.',
        'Meta title and meta description.',
        'Internal-link suggestions to services or articles.',
        'List of sources used in the research.',
      ],
      fr: [
        'Brief d’article avec question, lecteur et angle.',
        'Texte avec titres, intertitres et paragraphes publiables.',
        'Meta title et meta description.',
        'Suggestions de liens internes vers services ou articles.',
        'Liste des sources utilisées.',
      ],
    },
    whenToChoose: {
      pt: 'Escolhe este serviço quando precisas de artigos, não de legendas nem de anúncios. Copywriting trata de páginas e peças curtas de conversão. Content Strategy decide o plano. Aqui escreve-se o artigo em si, com pesquisa e estrutura.',
      en: 'Choose this service when you need articles, not captions or ads. Copywriting covers pages and short conversion pieces. Content Strategy decides the plan. Here the article itself is written, with research and structure.',
      fr: 'Choisissez ce service quand il vous faut des articles, pas des légendes ni des annonces. Le copywriting couvre les pages et les pièces courtes de conversion. La stratégie de contenu décide le plan. Ici, on écrit l’article, avec recherche et structure.',
    },
    timeline: {
      pt: 'Um conjunto de artigos pesquisados leva 2 a 4 semanas, conforme o número de peças.',
      en: 'A set of researched articles takes 2 to 4 weeks, depending on how many pieces.',
      fr: 'Un ensemble d’articles documentés prend 2 à 4 semaines, selon le nombre de pièces.',
    },
  }),
  storytelling: defineService({
    specific: {
      pt: 'Storytelling é o arco que torna um produto, um fundador ou uma causa memoráveis. A Flow Productions define o público, a tensão e a mensagem, e escreve a estrutura que outras equipas podem produzir.',
      en: 'Storytelling is the arc that makes a product, a founder or a cause memorable. Flow Productions defines the audience, the tension and the message, and writes the structure other teams can produce.',
      fr: 'Le storytelling est l’arc qui rend un produit, un fondateur ou une cause mémorables. Flow Productions définit le public, la tension et le message, et écrit la structure que d’autres équipes peuvent produire.',
    },
    deliverables: {
      pt: [
        'Definição do público, do conflito e da mensagem.',
        'Arco narrativo em atos ou beats.',
        'Mensagens-chave e provas que sustentam a história.',
        'Guião curto ou outline para página, filme ou campanha.',
        'Notas de tom para quem for escrever ou filmar a seguir.',
      ],
      en: [
        'Definition of the audience, the conflict and the message.',
        'Narrative arc in acts or beats.',
        'Key messages and the proof that supports the story.',
        'A short script or outline for a page, a film or a campaign.',
        'Tone notes for whoever writes or films next.',
      ],
      fr: [
        'Définition du public, du conflit et du message.',
        'Arc narratif en actes ou en beats.',
        'Messages clés et preuves qui soutiennent l’histoire.',
        'Court script ou outline pour une page, un film ou une campagne.',
        'Notes de ton pour qui écrira ou filmera ensuite.',
      ],
    },
    whenToChoose: {
      pt: 'Escolhe Storytelling quando a marca tem factos mas não tem uma história que se possa repetir. Brand Strategy decide o posicionamento. Copywriting escreve a peça de conversão. Storytelling Audiovisual já inclui captação e filme. Este serviço entrega a narrativa, não a rodagem.',
      en: 'Choose Storytelling when the brand has facts but no story it can repeat. Brand Strategy decides the positioning. Copywriting writes the conversion piece. Audiovisual Storytelling already includes the shoot and the film. This service delivers the narrative, not the shoot.',
      fr: 'Choisissez le Storytelling quand la marque a des faits mais pas d’histoire qu’elle peut répéter. La stratégie de marque décide le positionnement. Le copywriting écrit la pièce de conversion. Le storytelling audiovisuel inclut déjà le tournage et le film. Ce service livre le récit, pas le tournage.',
    },
    timeline: {
      pt: 'A estrutura narrativa e o outline ficam prontos em 2 a 4 semanas.',
      en: 'The narrative structure and the outline are ready in 2 to 4 weeks.',
      fr: 'La structure narrative et l’outline sont prêts en 2 à 4 semaines.',
    },
  }),
  'brand-strategy': defineService({
    specific: {
      pt: 'Brand strategy é o conjunto de escolhas sobre para quem a marca existe, contra o que se posiciona e porque é escolhida. A Flow Productions escreve o posicionamento e as regras de decisão antes do desenho.',
      en: 'Brand strategy is the set of choices about who the brand is for, what it stands against and why it is chosen. Flow Productions writes the positioning and the decision rules before any design.',
      fr: 'La stratégie de marque est l’ensemble des choix sur qui la marque sert, contre quoi elle se place et pourquoi on la choisit. Flow Productions écrit le positionnement et les règles de décision avant tout dessin.',
    },
    deliverables: {
      pt: [
        'Público prioritário e alternativas que esse público compara.',
        'Posicionamento e proposta de valor numa página.',
        'Território de mensagem e provas permitidas.',
        'Regras de decisão para nome, oferta e tom.',
        'Brief para a equipa que for desenhar a identidade.',
      ],
      en: [
        'Priority audience and the alternatives that audience compares.',
        'Positioning and value proposition on one page.',
        'Message territory and the proof that is allowed.',
        'Decision rules for name, offer and tone.',
        'Brief for the team that will design the identity.',
      ],
      fr: [
        'Public prioritaire et alternatives que ce public compare.',
        'Positionnement et proposition de valeur sur une page.',
        'Territoire de message et preuves autorisées.',
        'Règles de décision pour le nom, l’offre et le ton.',
        'Brief pour l’équipe qui dessinera l’identité.',
      ],
    },
    whenToChoose: {
      pt: 'Escolhe Brand Strategy quando ainda não está claro para quem a marca fala ou porque é diferente. Branding desenha o sistema visual depois dessas escolhas. Consultoria é uma sessão mais curta para priorizar canais. Se a identidade já está certa e só falha a aplicação, o serviço é Branding.',
      en: 'Choose Brand Strategy when it is still unclear who the brand speaks to or why it is different. Branding designs the visual system after those choices. Consulting is a shorter session to prioritise channels. If the identity is already right and only the application fails, the service is Branding.',
      fr: 'Choisissez la stratégie de marque quand on ne sait pas encore à qui la marque parle ni pourquoi elle est différente. Le Branding dessine le système visuel après ces choix. Le conseil est une session plus courte pour prioriser les canaux. Si l’identité est déjà juste et que seule l’application échoue, le service est le Branding.',
    },
    timeline: {
      pt: 'O documento de posicionamento e o brief ficam prontos em 3 a 6 semanas.',
      en: 'The positioning document and the brief are ready in 3 to 6 weeks.',
      fr: 'Le document de positionnement et le brief sont prêts en 3 à 6 semaines.',
    },
  }),
  'social-media-content': defineService({
    specific: {
      pt: 'Social media content é o plano e as peças de um período de publicação: ideias, legendas e guiões. A Flow Productions monta o calendário e escreve o que design e vídeo têm de produzir.',
      en: 'Social media content is the plan and the pieces for a publishing period: ideas, captions and scripts. Flow Productions builds the calendar and writes what design and video need to produce.',
      fr: 'Le contenu social media est le plan et les pièces d’une période de publication : idées, légendes et scripts. Flow Productions monte le calendrier et écrit ce que le design et la vidéo doivent produire.',
    },
    deliverables: {
      pt: [
        'Calendário do período com data, canal e formato.',
        'Legendas e chamadas de cada publicação.',
        'Guiões curtos para vídeo ou story.',
        'Brief visual para quem desenha ou filma.',
        'Lista do que aprovar antes de publicar.',
      ],
      en: [
        'Calendar for the period with date, channel and format.',
        'Captions and calls to action for each post.',
        'Short scripts for video or stories.',
        'Visual brief for whoever designs or films.',
        'A list of what to approve before publishing.',
      ],
      fr: [
        'Calendrier de la période avec date, canal et format.',
        'Légendes et appels à l’action de chaque publication.',
        'Courts scripts pour vidéo ou story.',
        'Brief visuel pour qui dessine ou filme.',
        'Liste de ce qu’il faut valider avant publication.',
      ],
    },
    whenToChoose: {
      pt: 'Escolhe Social Media Content quando já sabes que vais publicar e falta o que dizer em cada dia. Social Media Design faz os templates. Content Strategy define os pilares. Digital Advertising trata de anúncios pagos e testes, não do calendário orgânico.',
      en: 'Choose Social Media Content when you already know you will publish and what to say each day is missing. Social Media Design makes the templates. Content Strategy sets the pillars. Digital Advertising covers paid ads and tests, not the organic calendar.',
      fr: 'Choisissez le contenu social media quand vous savez déjà que vous allez publier et qu’il manque quoi dire chaque jour. Le design social media fait les gabarits. La stratégie de contenu fixe les piliers. La publicité digitale couvre les annonces payantes et les tests, pas le calendrier organique.',
    },
    timeline: {
      pt: 'O primeiro mês de calendário e textos fica pronto em 2 a 4 semanas.',
      en: 'The first month of calendar and copy is ready in 2 to 4 weeks.',
      fr: 'Le premier mois de calendrier et de textes est prêt en 2 à 4 semaines.',
    },
  }),
  'digital-advertising': defineService({
    specific: {
      pt: 'Digital advertising, neste serviço, é a mensagem e o criativo de campanhas pagas, mais o plano de teste. A Flow Productions escreve os ângulos, desenha as variantes e define o que comparar.',
      en: 'Digital advertising, in this service, is the message and the creative for paid campaigns, plus the test plan. Flow Productions writes the angles, designs the variants and defines what to compare.',
      fr: 'La publicité digitale, dans ce service, est le message et la création des campagnes payantes, plus le plan de test. Flow Productions écrit les angles, dessine les variantes et définit quoi comparer.',
    },
    deliverables: {
      pt: [
        'Ângulos de mensagem e hipótese de cada teste.',
        'Textos de anúncio em várias variantes.',
        'Peças estáticas ou motion nos formatos da plataforma.',
        'Matriz do que testar primeiro e do que fica fixo.',
        'Notas de leitura dos primeiros resultados criativos.',
      ],
      en: [
        'Message angles and the hypothesis of each test.',
        'Ad copy in several variants.',
        'Static or motion pieces in the platform sizes.',
        'A matrix of what to test first and what stays fixed.',
        'Notes on how to read the first creative results.',
      ],
      fr: [
        'Angles de message et hypothèse de chaque test.',
        'Textes d’annonce en plusieurs variantes.',
        'Pièces statiques ou motion aux formats de la plateforme.',
        'Matrice de ce qu’on teste d’abord et de ce qui reste fixe.',
        'Notes pour lire les premiers résultats créatifs.',
      ],
    },
    whenToChoose: {
      pt: 'Escolhe Digital Advertising quando vais pagar para distribuir uma mensagem e precisas das peças e do teste. Social Media Content é o calendário orgânico. Paid media, na oferta MarTech, organiza a conta, o gasto e a medição. Aqui o foco é o criativo e a hipótese.',
      en: 'Choose Digital Advertising when you will pay to distribute a message and you need the pieces and the test. Social Media Content is the organic calendar. Paid media, in the MarTech offer, organises the account, the spend and the measurement. Here the focus is the creative and the hypothesis.',
      fr: 'Choisissez la publicité digitale quand vous payez pour diffuser un message et qu’il vous faut les pièces et le test. Le contenu social media est le calendrier organique. Le paid media, dans l’offre MarTech, organise le compte, la dépense et la mesure. Ici, le focus est la création et l’hypothèse.',
    },
    timeline: {
      pt: 'O arranque de uma campanha, com variantes, leva 2 a 4 semanas.',
      en: 'The start of a campaign, with variants, takes 2 to 4 weeks.',
      fr: 'Le démarrage d’une campagne, avec variantes, prend 2 à 4 semaines.',
    },
  }),
  consultoria: defineService({
    specific: {
      pt: 'Consultoria é um trabalho curto e estruturado para decidir o que fazer a seguir em marketing e criação. A Flow Productions revê os canais, nomeia prioridades e deixa um plano escrito.',
      en: 'Consulting is a short, structured engagement to decide what to do next in marketing and creative work. Flow Productions reviews the channels, names the priorities and leaves a written plan.',
      fr: 'Le conseil est un travail court et structuré pour décider quoi faire ensuite en marketing et en création. Flow Productions revoit les canaux, nomme les priorités et laisse un plan écrit.',
    },
    deliverables: {
      pt: [
        'Leitura do que existe: canais, peças e lacunas.',
        'Lista de prioridades por ordem de impacto.',
        'Plano escrito do que fazer nos próximos meses.',
        'Recomendação do serviço ou da equipa que executa cada ponto.',
        'Notas da sessão para quem não esteve presente.',
      ],
      en: [
        'A reading of what exists: channels, pieces and gaps.',
        'A priority list ordered by impact.',
        'A written plan for the next months.',
        'A recommendation of the service or team that should do each point.',
        'Session notes for people who were not in the room.',
      ],
      fr: [
        'Lecture de l’existant : canaux, pièces et manques.',
        'Liste de priorités ordonnée par impact.',
        'Plan écrit pour les prochains mois.',
        'Recommandation du service ou de l’équipe qui exécute chaque point.',
        'Notes de session pour qui n’était pas présent.',
      ],
    },
    whenToChoose: {
      pt: 'Escolhe Consultoria quando precisas de decidir, não de produzir ainda. Brand Strategy aprofunda o posicionamento. Content Strategy constrói o plano editorial. Consultoria serve para escolher por onde começar e o que deixar de fazer.',
      en: 'Choose Consulting when you need to decide, not to produce yet. Brand Strategy goes deeper on positioning. Content Strategy builds the editorial plan. Consulting is for choosing where to start and what to stop doing.',
      fr: 'Choisissez le conseil quand il faut décider, pas encore produire. La stratégie de marque approfondit le positionnement. La stratégie de contenu construit le plan éditorial. Le conseil sert à choisir par où commencer et quoi arrêter.',
    },
    timeline: {
      pt: 'O formato habitual é de 1 a 3 sessões, ao longo de 2 a 4 semanas, com o plano no fim.',
      en: 'The usual format is 1 to 3 sessions, over 2 to 4 weeks, with the plan at the end.',
      fr: 'Le format habituel est de 1 à 3 sessions, sur 2 à 4 semaines, avec le plan à la fin.',
    },
  }),
  'content-day': defineService({
    specific: {
      pt: 'Content day é um dia de captação concentrada para a foto e o vídeo que a marca vai publicar durante semanas. A Flow Productions prepara a lista de planos, dirige o dia e edita a biblioteca.',
      en: 'A content day is one concentrated shoot for the photos and video a brand will publish for weeks. Flow Productions prepares the shot list, directs the day and edits the library.',
      fr: 'Un content day est une journée de captation concentrée pour les photos et la vidéo qu’une marque publiera pendant des semaines. Flow Productions prépare la liste de plans, dirige la journée et monte la bibliothèque.',
    },
    deliverables: {
      pt: [
        'Shot list com planos, pessoas e locais.',
        'Um dia de direção de foto e vídeo.',
        'Seleção de fotografias editadas.',
        'Vídeos curtos cortados para feed e site.',
        'Pasta organizada por tema, pronta a publicar.',
      ],
      en: [
        'Shot list with frames, people and locations.',
        'One day of photo and video direction.',
        'A selection of edited photographs.',
        'Short videos cut for feed and site.',
        'A folder organised by theme, ready to publish.',
      ],
      fr: [
        'Liste de plans avec cadres, personnes et lieux.',
        'Une journée de direction photo et vidéo.',
        'Sélection de photographies éditées.',
        'Vidéos courtes montées pour le feed et le site.',
        'Dossier organisé par thème, prêt à publier.',
      ],
    },
    whenToChoose: {
      pt: 'Escolhe Content Day quando precisas de muitos materiais no mesmo dia, não de um filme longo. Vídeo é uma produção com guião e várias fases. Fotografia pode ser uma sessão só de still. O content day junta foto e vídeo curtos para um período de publicação.',
      en: 'Choose a Content Day when you need a lot of material in one day, not a long film. Video is a production with a script and several stages. Photography can be a stills-only session. A content day combines photo and short video for a publishing period.',
      fr: 'Choisissez un Content Day quand il vous faut beaucoup de matière en un jour, pas un long film. La vidéo est une production avec script et plusieurs étapes. La photographie peut être une session uniquement photo. Le content day réunit photo et vidéo courte pour une période de publication.',
    },
    timeline: {
      pt: 'A preparação e a captação ocupam cerca de duas semanas, e a edição dos materiais leva mais 1 a 2 semanas.',
      en: 'Preparation and the shoot take about two weeks, and editing the material takes another 1 to 2 weeks.',
      fr: 'La préparation et la captation prennent environ deux semaines, et le montage des matériaux 1 à 2 semaines de plus.',
    },
  }),
};
