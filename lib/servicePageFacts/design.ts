import { defineService, type ServiceFact } from '@/lib/servicePageFacts/shared';
import type { ServicePageSlug } from '@/lib/serviceItemRoutes';

export const DESIGN_FACTS: Pick<
  Record<ServicePageSlug, ServiceFact>,
  | 'branding'
  | 'web-design'
  | 'packaging-design'
  | 'ilustracao'
  | 'design-editorial'
  | 'ux-ui-design'
  | 'social-media-design'
  | 'space-branding'
> = {
  branding: defineService({
    specific: {
      pt: 'Branding é o nome, o símbolo, a cor, a tipografia e as regras de uso que tornam uma empresa reconhecível. A Flow Productions constrói esse sistema a partir do posicionamento e testa-o em ecrã e em impressão.',
      en: 'Branding is the name, mark, colour, type and usage rules that make a company recognizable. Flow Productions builds that system from the positioning and tests it on screen and in print.',
      fr: 'Le branding est le nom, le signe, la couleur, la typographie et les règles d’usage qui rendent une entreprise reconnaissable. Flow Productions construit ce système à partir du positionnement et le teste à l’écran et à l’impression.',
    },
    deliverables: {
      pt: [
        'Logótipo em SVG, PDF e PNG, nas versões principal, secundária e monocromática.',
        'Paleta de cor com códigos HEX, RGB e CMYK.',
        'Sistema tipográfico com hierarquia para ecrã e impressão.',
        'Manual de normas com grelha, margens de proteção e usos incorretos.',
        'Aplicações de exemplo em cartão, assinatura de email e rede social.',
      ],
      en: [
        'Logo files in SVG, PDF and PNG, in primary, secondary and one-colour versions.',
        'Colour palette with HEX, RGB and CMYK values.',
        'Type system with a hierarchy for screen and print.',
        'Brand guidelines covering clear space, minimum size and incorrect uses.',
        'Sample applications for a card, an email signature and a social post.',
      ],
      fr: [
        'Logo en SVG, PDF et PNG, en versions principale, secondaire et monochrome.',
        'Palette avec codes HEX, RGB et CMYK.',
        'Système typographique avec hiérarchie écran et impression.',
        'Charte graphique : zone de protection, taille minimale et usages incorrects.',
        'Applications types pour carte, signature email et publication sociale.',
      ],
    },
    whenToChoose: {
      pt: 'Escolhe Branding quando a marca ainda não tem um sistema, ou quando o símbolo existe mas cada peça é desenhada de novo. Se a identidade já está estável e o problema é a mensagem, começa por Brand Strategy. Um rebranding completo cabe aqui quando o nome, o símbolo ou as regras deixaram de servir o negócio.',
      en: 'Choose Branding when the company has no system yet, or the mark exists but every piece is redrawn. If the identity is stable and the problem is the message, start with Brand Strategy. A full rebrand belongs here when the name, the mark or the rules no longer fit the business.',
      fr: 'Choisissez le Branding quand l’entreprise n’a pas encore de système, ou quand le signe existe mais chaque support est redessiné. Si l’identité est stable et le problème est le message, commencez par la stratégie de marque. Un rebranding complet se fait ici quand le nom, le signe ou les règles ne servent plus l’activité.',
    },
    timeline: {
      pt: 'O prazo habitual é de 4 a 8 semanas, conforme o número de aplicações e rondas de revisão.',
      en: 'A typical engagement runs for 4 to 8 weeks, depending on the number of applications and review rounds.',
      fr: 'Le délai habituel est de 4 à 8 semaines, selon le nombre d’applications et de tours de révision.',
    },
  }),
  'web-design': defineService({
    specific: {
      pt: 'Web design é a estrutura, o layout e a interface de um site para que as pessoas encontrem, percebam e ajam. A Flow Productions desenha páginas responsivas, do wireframe ao handoff em Figma.',
      en: 'Web design is the structure, layout and interface of a site so people can find, understand and act. Flow Productions designs responsive pages, from the wireframe to a Figma handoff.',
      fr: 'Le web design est la structure, la mise en page et l’interface d’un site pour que les gens trouvent, comprennent et agissent. Flow Productions dessine des pages responsives, du wireframe à la passation Figma.',
    },
    deliverables: {
      pt: [
        'Mapa de páginas e wireframes dos ecrãs principais.',
        'UI kit em Figma com grelha, tipo, cor e componentes.',
        'Protótipo responsivo de desktop e telemóvel.',
        'Ficheiro de handoff com espaçamentos, estados e notas para desenvolvimento.',
        'Especificação de imagens, ícones e conteúdo de cada bloco.',
      ],
      en: [
        'Page map and wireframes of the main screens.',
        'Figma UI kit with grid, type, colour and components.',
        'Responsive prototype for desktop and mobile.',
        'Handoff file with spacing, states and notes for development.',
        'Specification of images, icons and content for each block.',
      ],
      fr: [
        'Plan de pages et wireframes des écrans principaux.',
        'UI kit Figma avec grille, typo, couleur et composants.',
        'Prototype responsive desktop et mobile.',
        'Fichier de passation avec espacements, états et notes de développement.',
        'Spécification des images, icônes et contenus de chaque bloc.',
      ],
    },
    whenToChoose: {
      pt: 'Escolhe Web Design quando o problema é a página: hierarquia, navegação e aspeto. Se o produto ainda não tem fluxos testados, começa por UX/UI. Se o site já está desenhado e falta texto, o serviço certo é Copywriting. Este serviço entrega o desenho, não a gestão de anúncios.',
      en: 'Choose Web Design when the problem is the page: hierarchy, navigation and appearance. If the product still needs tested flows, start with UX/UI. If the site is designed and only the wording is missing, choose Copywriting. This service delivers the design, not ad management.',
      fr: 'Choisissez le Web design quand le problème est la page : hiérarchie, navigation et apparence. Si le produit n’a pas encore de parcours testés, commencez par l’UX/UI. Si le site est dessiné et qu’il manque le texte, prenez le Copywriting. Ce service livre le design, pas la gestion des annonces.',
    },
    timeline: {
      pt: 'Um site institucional típico fica pronto em 4 a 8 semanas, depois do mapa de páginas fechado.',
      en: 'A typical company site takes 4 to 8 weeks once the page map is agreed.',
      fr: 'Un site institutionnel typique prend 4 à 8 semaines une fois le plan de pages validé.',
    },
  }),
  'packaging-design': defineService({
    specific: {
      pt: 'Packaging design é a embalagem física ou impressa que tem de ser lida em segundos na prateleira ou na foto. A Flow Productions desenha a frente, as variantes e os ficheiros prontos para impressão.',
      en: 'Packaging design is the physical or printed pack that must be read in seconds on a shelf or in a photo. Flow Productions designs the front, the variants and the print-ready files.',
      fr: 'Le design packaging est l’emballage physique ou imprimé qui doit se lire en quelques secondes en linéaire ou en photo. Flow Productions dessine la face, les variantes et les fichiers prêts à imprimer.',
    },
    deliverables: {
      pt: [
        'Dieline anotada com cortes, vincos e margens de segurança.',
        'Arte da frente, do verso e dos painéis laterais.',
        'Sistema de variantes para sabor, tamanho ou gama.',
        'PDF de impressão com bleed, CMYK e marcas de corte.',
        'Mockup para apresentação e para o site.',
      ],
      en: [
        'Annotated dieline with cuts, folds and safety margins.',
        'Artwork for the front, back and side panels.',
        'Variant system for flavour, size or range.',
        'Print PDF with bleed, CMYK and crop marks.',
        'Mockup for the presentation and the website.',
      ],
      fr: [
        'Dieline annotée avec découpes, plis et marges de sécurité.',
        'Artwork de la face, du dos et des côtés.',
        'Système de variantes pour goût, format ou gamme.',
        'PDF d’impression avec fond perdu, CMYK et traits de coupe.',
        'Mockup pour la présentation et le site.',
      ],
    },
    whenToChoose: {
      pt: 'Escolhe Packaging quando o objeto que se vende é a embalagem, não só o logótipo. Branding define o sistema da marca. Este serviço aplica-o a uma forma física, com restrições de impressão e de prateleira. Se ainda não há identidade, faz sentido fechar o branding primeiro.',
      en: 'Choose Packaging when the object being sold is the pack, not only the logo. Branding defines the brand system. This service applies it to a physical form, with print and shelf constraints. If there is no identity yet, close the branding first.',
      fr: 'Choisissez le Packaging quand l’objet vendu est l’emballage, pas seulement le logo. Le Branding définit le système de marque. Ce service l’applique à une forme physique, avec les contraintes d’impression et de linéaire. Sans identité, mieux vaut fermer le branding d’abord.',
    },
    timeline: {
      pt: 'Uma referência, com variantes simples, leva habitualmente 3 a 6 semanas até ao PDF de impressão.',
      en: 'One reference, with simple variants, usually takes 3 to 6 weeks through to the print PDF.',
      fr: 'Une référence, avec des variantes simples, prend en général 3 à 6 semaines jusqu’au PDF d’impression.',
    },
  }),
  ilustracao: defineService({
    specific: {
      pt: 'Ilustração é desenho original para uma marca, uma história ou uma campanha, feito para ser reutilizado. A Flow Productions define o traço, a paleta e as regras das personagens, e entrega cenas e ícones.',
      en: 'Illustration is original artwork for a brand, a story or a campaign, made to be reused. Flow Productions sets the line, the palette and the character rules, then delivers scenes and icons.',
      fr: 'L’illustration est un dessin original pour une marque, un récit ou une campagne, conçu pour être réutilisé. Flow Productions fixe le trait, la palette et les règles des personnages, puis livre scènes et icônes.',
    },
    deliverables: {
      pt: [
        'Estilo visual com amostras de traço, cor e personagem.',
        'Ilustrações finais em SVG, PNG e ficheiro editável.',
        'Conjunto de ícones no mesmo sistema.',
        'Cenas para campanha, editorial ou site.',
        'Notas de uso para quem for aplicar as peças.',
      ],
      en: [
        'Visual style with samples of line, colour and character.',
        'Final illustrations in SVG, PNG and an editable file.',
        'An icon set in the same system.',
        'Scenes for a campaign, an editorial piece or the site.',
        'Usage notes for whoever will place the artwork.',
      ],
      fr: [
        'Style visuel avec échantillons de trait, couleur et personnage.',
        'Illustrations finales en SVG, PNG et fichier éditable.',
        'Jeu d’icônes dans le même système.',
        'Scènes pour campagne, éditorial ou site.',
        'Notes d’usage pour qui placera les visuels.',
      ],
    },
    whenToChoose: {
      pt: 'Escolhe Ilustração quando a imagem tem de ser desenhada, não fotografada. Fotografia serve para pessoas e produtos reais. Motion Graphics anima formas e tipo. Se a ilustração depois ganha movimento, esse passo é Animação, não este serviço.',
      en: 'Choose Illustration when the image must be drawn, not photographed. Photography is for real people and products. Motion Graphics animates shapes and type. If the drawing later needs to move, that step is Animation, not this service.',
      fr: 'Choisissez l’Illustration quand l’image doit être dessinée, pas photographiée. La photographie sert aux personnes et produits réels. Le motion design anime formes et typo. Si le dessin doit ensuite bouger, cette étape est l’animation, pas ce service.',
    },
    timeline: {
      pt: 'Um conjunto curto de ilustrações fica habitualmente pronto em 2 a 4 semanas depois do estilo aprovado.',
      en: 'A short set of illustrations is usually ready in 2 to 4 weeks after the style is approved.',
      fr: 'Un petit ensemble d’illustrations est en général prêt en 2 à 4 semaines après validation du style.',
    },
  }),
  'design-editorial': defineService({
    specific: {
      pt: 'Design editorial é a paginação de documentos longos: relatórios, livros, catálogos e propostas. A Flow Productions define a grelha, a hierarquia de tipo e os templates, e exporta PDFs para impressão e ecrã.',
      en: 'Editorial design is the layout of long documents: reports, books, catalogues and proposals. Flow Productions sets the grid, the type hierarchy and the templates, then exports print and screen PDFs.',
      fr: 'Le design éditorial est la mise en page de documents longs : rapports, livres, catalogues et propositions. Flow Productions définit la grille, la hiérarchie typographique et les gabarits, puis exporte des PDF print et écran.',
    },
    deliverables: {
      pt: [
        'Grelha e estilos de parágrafo para o documento.',
        'Capa, índice e páginas-tipo.',
        'Paginação do conteúdo fornecido.',
        'PDF de impressão com bleed e PDF otimizado para ecrã.',
        'Ficheiro editável para atualizações futuras.',
      ],
      en: [
        'Grid and paragraph styles for the document.',
        'Cover, contents and sample page types.',
        'Layout of the supplied copy.',
        'Print PDF with bleed and a screen-optimised PDF.',
        'Editable file for later updates.',
      ],
      fr: [
        'Grille et styles de paragraphe du document.',
        'Couverture, sommaire et pages types.',
        'Mise en page du texte fourni.',
        'PDF d’impression avec fond perdu et PDF optimisé écran.',
        'Fichier éditable pour les mises à jour.',
      ],
    },
    whenToChoose: {
      pt: 'Escolhe Design Editorial quando há muitas páginas e a leitura precisa de ordem. Web Design resolve um site. Branding resolve o sistema visual, mas não pagina um relatório. Se o texto ainda não existe, o Copywriting ou a redação de blog vêm antes da paginação.',
      en: 'Choose Editorial Design when there are many pages and the reading needs an order. Web Design solves a website. Branding solves the visual system, but it does not lay out a report. If the text does not exist yet, Copywriting or blog writing comes before layout.',
      fr: 'Choisissez le Design éditorial quand il y a beaucoup de pages et que la lecture a besoin d’un ordre. Le Web design règle un site. Le Branding règle le système visuel, mais ne met pas en page un rapport. Si le texte n’existe pas, le copywriting ou la rédaction de blog vient avant la mise en page.',
    },
    timeline: {
      pt: 'Um relatório ou catálogo médio leva 3 a 6 semanas depois de o texto estar fechado.',
      en: 'A mid-sized report or catalogue takes 3 to 6 weeks after the copy is locked.',
      fr: 'Un rapport ou catalogue de taille moyenne prend 3 à 6 semaines une fois le texte figé.',
    },
  }),
  'ux-ui-design': defineService({
    specific: {
      pt: 'UX/UI é a forma como um produto se organiza e como cada ecrã se comporta. A Flow Productions mapeia os fluxos, desenha os componentes e prototipa os caminhos principais em Figma antes do código.',
      en: 'UX/UI is how a product is organised and how each screen behaves. Flow Productions maps the flows, designs the components and prototypes the main paths in Figma before code.',
      fr: 'L’UX/UI est la façon dont un produit s’organise et dont chaque écran se comporte. Flow Productions cartographie les parcours, dessine les composants et prototype les chemins clés dans Figma avant le code.',
    },
    deliverables: {
      pt: [
        'Mapa de fluxos e estados dos ecrãs principais.',
        'Wireframes dos caminhos críticos.',
        'UI kit com componentes, variantes e estados.',
        'Protótipo clicável em Figma para teste.',
        'Notas de handoff para a equipa de desenvolvimento.',
      ],
      en: [
        'Flow map and states of the main screens.',
        'Wireframes of the critical paths.',
        'UI kit with components, variants and states.',
        'Clickable Figma prototype for testing.',
        'Handoff notes for the development team.',
      ],
      fr: [
        'Carte des parcours et états des écrans principaux.',
        'Wireframes des chemins critiques.',
        'UI kit avec composants, variantes et états.',
        'Prototype cliquable Figma pour test.',
        'Notes de passation pour l’équipe de développement.',
      ],
    },
    whenToChoose: {
      pt: 'Escolhe UX/UI quando há um produto, uma app ou um fluxo com vários passos, não apenas uma página institucional. Web Design trata do site de apresentação. UX/UI trata de tarefas: criar conta, comprar, configurar. Se só falta identidade visual, o serviço é Branding.',
      en: 'Choose UX/UI when there is a product, an app or a multi-step flow, not only a company page. Web Design covers the marketing site. UX/UI covers tasks: create an account, buy, configure. If only the visual identity is missing, the service is Branding.',
      fr: 'Choisissez l’UX/UI quand il y a un produit, une app ou un parcours en plusieurs étapes, pas seulement une page institutionnelle. Le Web design couvre le site vitrine. L’UX/UI couvre des tâches : créer un compte, acheter, configurer. S’il manque seulement l’identité, le service est le Branding.',
    },
    timeline: {
      pt: 'Um fluxo principal, com protótipo, leva habitualmente 4 a 8 semanas.',
      en: 'One core flow, with a prototype, usually takes 4 to 8 weeks.',
      fr: 'Un parcours principal, avec prototype, prend en général 4 à 8 semaines.',
    },
  }),
  'social-media-design': defineService({
    specific: {
      pt: 'Social media design é o sistema visual para feed, stories e anúncios, não um conjunto de posts isolados. A Flow Productions cria templates, capas e formatos que mantêm a marca reconhecível.',
      en: 'Social media design is the visual system for feeds, stories and ads, not a pile of one-off posts. Flow Productions builds templates, covers and sizes that keep the brand recognizable.',
      fr: 'Le design social media est le système visuel pour le feed, les stories et les annonces, pas une pile de posts isolés. Flow Productions crée gabarits, couvertures et formats qui gardent la marque reconnaissable.',
    },
    deliverables: {
      pt: [
        'Templates editáveis de feed, story e capa.',
        'Grelha de formatos para 1:1, 4:5, 9:16 e anúncio.',
        'Conjunto inicial de peças prontas a publicar.',
        'Biblioteca de elementos: molduras, ícones e fundos.',
        'Guia curto de como preencher cada template.',
      ],
      en: [
        'Editable templates for feed, story and cover.',
        'Size grid for 1:1, 4:5, 9:16 and ads.',
        'A first set of publish-ready pieces.',
        'Element library: frames, icons and backgrounds.',
        'A short guide for filling each template.',
      ],
      fr: [
        'Gabarits éditables de feed, story et couverture.',
        'Grille de formats 1:1, 4:5, 9:16 et annonce.',
        'Premier jeu de visuels prêts à publier.',
        'Bibliothèque d’éléments : cadres, icônes et fonds.',
        'Court guide pour remplir chaque gabarit.',
      ],
    },
    whenToChoose: {
      pt: 'Escolhe este serviço quando a identidade existe e o que falta é o aspeto dos posts. Social Media Content escreve o calendário e as legendas. Digital Advertising trata da mensagem e dos testes de anúncios. Aqui o entregável é o sistema visual e as peças desenhadas.',
      en: 'Choose this service when the identity exists and what is missing is how posts look. Social Media Content writes the calendar and the captions. Digital Advertising handles ad messages and tests. Here the deliverable is the visual system and the designed pieces.',
      fr: 'Choisissez ce service quand l’identité existe et qu’il manque l’aspect des posts. Le contenu social media écrit le calendrier et les légendes. La publicité digitale traite le message et les tests d’annonces. Ici, le livrable est le système visuel et les pièces dessinées.',
    },
    timeline: {
      pt: 'Um kit de templates e um primeiro lote de peças ficam prontos em 2 a 4 semanas.',
      en: 'A template kit and a first batch of pieces are ready in 2 to 4 weeks.',
      fr: 'Un kit de gabarits et un premier lot de visuels sont prêts en 2 à 4 semaines.',
    },
  }),
  'space-branding': defineService({
    specific: {
      pt: 'Space branding é a marca aplicada a um lugar físico: sinais, paredes, montras e orientação. A Flow Productions desenha o sistema de sinalética e a arte de cada superfície, com medidas para produção.',
      en: 'Space branding is the brand applied to a physical place: signs, walls, windows and wayfinding. Flow Productions designs the signage system and the artwork for each surface, with production measurements.',
      fr: 'Le space branding est la marque appliquée à un lieu physique : enseignes, murs, vitrines et orientation. Flow Productions dessine le système de signalétique et l’artwork de chaque surface, avec les cotes de production.',
    },
    deliverables: {
      pt: [
        'Planta de sinalética com a função de cada ponto.',
        'Desenhos de fachada, montra, parede e sinal interno.',
        'Ficheiros de produção com medidas, materiais e cores.',
        'Mockups do espaço para aprovação.',
        'Caderno de especificações para o fornecedor que fabrica.',
      ],
      en: [
        'Signage plan with the role of each point.',
        'Drawings for facade, window, wall and interior signs.',
        'Production files with measurements, materials and colours.',
        'Space mockups for approval.',
        'Specification booklet for the fabricator.',
      ],
      fr: [
        'Plan de signalétique avec le rôle de chaque point.',
        'Dessins de façade, vitrine, mur et signal intérieur.',
        'Fichiers de production avec cotes, matières et couleurs.',
        'Mockups de l’espace pour validation.',
        'Cahier de spécifications pour le fabricant.',
      ],
    },
    whenToChoose: {
      pt: 'Escolhe Space Branding quando a marca tem de funcionar numa loja, num escritório ou num evento físico. Branding entrega o sistema. Este serviço traduz esse sistema para superfícies reais e para quem produz. Não substitui a obra nem a instalação.',
      en: 'Choose Space Branding when the brand has to work in a shop, an office or a physical event. Branding delivers the system. This service translates that system onto real surfaces and for the people who produce them. It does not replace construction or installation.',
      fr: 'Choisissez le Space branding quand la marque doit fonctionner dans un magasin, un bureau ou un événement physique. Le Branding livre le système. Ce service le traduit sur des surfaces réelles et pour ceux qui produisent. Il ne remplace ni les travaux ni la pose.',
    },
    timeline: {
      pt: 'Um espaço com sinalética e algumas superfícies de marca leva 4 a 8 semanas até aos ficheiros de produção.',
      en: 'A space with signage and a few branded surfaces takes 4 to 8 weeks through to production files.',
      fr: 'Un lieu avec signalétique et quelques surfaces de marque prend 4 à 8 semaines jusqu’aux fichiers de production.',
    },
  }),
};
