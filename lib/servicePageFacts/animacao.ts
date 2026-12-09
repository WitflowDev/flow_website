import { defineService, type ServiceFact } from '@/lib/servicePageFacts/shared';
import type { ServicePageSlug } from '@/lib/serviceItemRoutes';

export const ANIMACAO_FACTS: Pick<
  Record<ServicePageSlug, ServiceFact>,
  | 'motion-graphics'
  | 'animacao-corporativa-educativa'
  | 'efeitos-especiais'
  | 'animacao-produto'
  | 'animacao-publicitaria-social'
> = {
  'motion-graphics': defineService({
    specific: {
      pt: 'Motion graphics é animação gráfica: tipo, formas, ícones e interface em movimento para explicar ou anunciar. A Flow Productions faz o storyboard, anima a sequência e exporta as durações e os rácios.',
      en: 'Motion graphics is graphic animation: type, shapes, icons and interface moving to explain or announce. Flow Productions storyboards the sequence, animates it and exports the lengths and ratios.',
      fr: 'Le motion design est l’animation graphique : typo, formes, icônes et interface en mouvement pour expliquer ou annoncer. Flow Productions fait le storyboard, anime la séquence et exporte durées et ratios.',
    },
    deliverables: {
      pt: [
        'Storyboard ou animatic da sequência.',
        'Animação do master no formato principal.',
        'Exportações em 16:9, 1:1 e 9:16 quando o uso o pede.',
        'Versão com e sem legendas ou locução.',
        'Ficheiro de projeto para alterações futuras acordadas.',
      ],
      en: [
        'Storyboard or animatic of the sequence.',
        'Animation of the master in the primary format.',
        'Exports in 16:9, 1:1 and 9:16 when the use requires them.',
        'Versions with and without subtitles or voice-over.',
        'Project file for agreed later changes.',
      ],
      fr: [
        'Storyboard ou animatique de la séquence.',
        'Animation du master au format principal.',
        'Exports en 16:9, 1:1 et 9:16 quand l’usage le demande.',
        'Versions avec et sans sous-titres ou voix off.',
        'Fichier de projet pour les changements ultérieurs convenus.',
      ],
    },
    whenToChoose: {
      pt: 'Escolhe Motion Graphics quando o que se move é grafismo, não uma personagem ilustrada nem um objeto 3D. Animação de Produto mostra um produto em volume. Animação Publicitária e Social é o corte curto para o feed. Vídeo filma pessoas e lugares reais.',
      en: 'Choose Motion Graphics when what moves is graphics, not an illustrated character or a 3D object. Product Animation shows a product in volume. Advertising and Social Animation is the short cut for the feed. Video films real people and places.',
      fr: 'Choisissez le motion design quand ce qui bouge est du graphisme, pas un personnage illustré ni un objet 3D. L’animation produit montre un produit en volume. L’animation publicitaire et social est la coupe courte pour le feed. La vidéo filme des personnes et des lieux réels.',
    },
    timeline: {
      pt: 'Uma sequência curta fica pronta em 2 a 5 semanas depois do storyboard aprovado.',
      en: 'A short sequence is ready in 2 to 5 weeks after the storyboard is approved.',
      fr: 'Une séquence courte est prête en 2 à 5 semaines après validation du storyboard.',
    },
  }),
  'animacao-corporativa-educativa': defineService({
    specific: {
      pt: 'Animação corporativa e educativa explica um processo, um produto ou uma lição com imagens em movimento. A Flow Productions escreve o guião, desenha os frames e anima um filme para formação ou vendas.',
      en: 'Corporate and educational animation explains a process, a product or a lesson with moving pictures. Flow Productions writes the script, designs the frames and animates a film for training or sales.',
      fr: 'L’animation corporate et pédagogique explique un process, un produit ou une leçon avec des images en mouvement. Flow Productions écrit le script, dessine les frames et anime un film pour la formation ou la vente.',
    },
    deliverables: {
      pt: [
        'Guião com objetivos de aprendizagem ou de venda.',
        'Style frames e storyboard.',
        'Animação 2D do filme completo.',
        'Versão com locução e versão só com texto, se pedidas.',
        'Ficheiros para LMS, apresentação ou página interna.',
      ],
      en: [
        'Script with the learning or sales objectives.',
        'Style frames and storyboard.',
        '2D animation of the full film.',
        'A version with voice-over and a text-only version, if requested.',
        'Files for an LMS, a presentation or an internal page.',
      ],
      fr: [
        'Script avec les objectifs d’apprentissage ou de vente.',
        'Style frames et storyboard.',
        'Animation 2D du film complet.',
        'Version avec voix off et version texte seul, si demandées.',
        'Fichiers pour LMS, présentation ou page interne.',
      ],
    },
    whenToChoose: {
      pt: 'Escolhe este serviço quando o filme ensina ou explica um processo interno, não quando vende em 15 segundos no feed. Motion Graphics pode ser um grafismo mais curto. Animação Publicitária e Social é feita para campanha. Aqui a duração e o guião servem formação ou uma explicação de negócio.',
      en: 'Choose this service when the film teaches or explains an internal process, not when it sells in 15 seconds on a feed. Motion Graphics can be a shorter graphic piece. Advertising and Social Animation is made for a campaign. Here the length and the script serve training or a business explanation.',
      fr: 'Choisissez ce service quand le film enseigne ou explique un process interne, pas quand il vend en 15 secondes dans le feed. Le motion design peut être une pièce graphique plus courte. L’animation publicitaire et social est faite pour une campagne. Ici, la durée et le script servent la formation ou une explication métier.',
    },
    timeline: {
      pt: 'Um explicador de poucos minutos leva 4 a 8 semanas, do guião ao ficheiro final.',
      en: 'A short explainer takes 4 to 8 weeks, from script to final file.',
      fr: 'Un explicatif de quelques minutes prend 4 à 8 semaines, du script au fichier final.',
    },
  }),
  'efeitos-especiais': defineService({
    specific: {
      pt: 'Efeitos especiais acrescentam ou alteram elementos num plano filmado: limpeza, compositing ou uma cena construída. A Flow Productions planeia os plates, compõe as camadas e entrega os planos acabados.',
      en: 'Visual effects add or change elements in a filmed shot: cleanup, compositing or a built scene. Flow Productions plans the plates, composites the layers and delivers the finished shots.',
      fr: 'Les effets spéciaux ajoutent ou modifient des éléments dans un plan filmé : nettoyage, compositing ou scène construite. Flow Productions planifie les plates, compose les calques et livre les plans finis.',
    },
    deliverables: {
      pt: [
        'Lista de planos com o efeito pedido em cada um.',
        'Plates preparados ou indicação do que filmar.',
        'Compositing das camadas aprovadas.',
        'Planos finais integrados na edição, ou ficheiros isolados.',
        'Versões de revisão com o antes e o depois.',
      ],
      en: [
        'Shot list with the effect requested on each one.',
        'Prepared plates, or a note on what to film.',
        'Compositing of the approved layers.',
        'Finished shots cut into the edit, or isolated files.',
        'Review versions with before and after.',
      ],
      fr: [
        'Liste de plans avec l’effet demandé sur chacun.',
        'Plates préparées, ou une note sur ce qu’il faut filmer.',
        'Compositing des calques validés.',
        'Plans finis intégrés au montage, ou fichiers isolés.',
        'Versions de révision avec avant et après.',
      ],
    },
    whenToChoose: {
      pt: 'Escolhe Efeitos Especiais quando já existe, ou vai existir, um plano filmado que precisa de ser alterado. Motion Graphics cria animação gráfica de raiz. Animação de Produto constrói um objeto em 3D. VFX trabalha sobre imagem real.',
      en: 'Choose Visual Effects when a filmed shot already exists, or will exist, and needs to be changed. Motion Graphics creates graphic animation from scratch. Product Animation builds an object in 3D. VFX works on real footage.',
      fr: 'Choisissez les effets spéciaux quand un plan filmé existe déjà, ou va exister, et doit être modifié. Le motion design crée une animation graphique de zéro. L’animation produit construit un objet en 3D. Le VFX travaille sur une image réelle.',
    },
    timeline: {
      pt: 'O prazo depende do número de planos. Um conjunto curto leva 2 a 6 semanas.',
      en: 'The timeline depends on the number of shots. A short set takes 2 to 6 weeks.',
      fr: 'Le délai dépend du nombre de plans. Un petit ensemble prend 2 à 6 semaines.',
    },
  }),
  'animacao-produto': defineService({
    specific: {
      pt: 'Animação de produto mostra um objeto em movimento, muitas vezes em 3D, incluindo detalhes que a câmara não alcança. A Flow Productions prepara o modelo, anima a revelação e faz o render.',
      en: 'Product animation shows an object in motion, often in 3D, including details a camera cannot reach. Flow Productions prepares the model, animates the reveal and renders the frames.',
      fr: 'L’animation produit montre un objet en mouvement, souvent en 3D, y compris des détails qu’une caméra n’atteint pas. Flow Productions prépare le modèle, anime la révélation et fait le rendu.',
    },
    deliverables: {
      pt: [
        'Modelo 3D ou preparação do ficheiro CAD recebido.',
        'Style frames do produto e do ambiente.',
        'Animação da revelação, do corte ou do funcionamento.',
        'Renders finais para web, retalho ou apresentação.',
        'Stills extraídos da animação para catálogo.',
      ],
      en: [
        '3D model, or preparation of the CAD file received.',
        'Style frames of the product and the setting.',
        'Animation of the reveal, the cutaway or the function.',
        'Final renders for web, retail or a presentation.',
        'Stills pulled from the animation for a catalogue.',
      ],
      fr: [
        'Modèle 3D, ou préparation du fichier CAO reçu.',
        'Style frames du produit et de l’environnement.',
        'Animation de la révélation, de la coupe ou du fonctionnement.',
        'Rendus finaux pour le web, le retail ou une présentation.',
        'Stills extraits de l’animation pour un catalogue.',
      ],
    },
    whenToChoose: {
      pt: 'Escolhe Animação de Produto quando o objeto precisa de ser visto por dentro, a rodar ou em contexto, e a foto não chega. Motion Graphics anima grafismo à volta de uma ideia. Fotografia regista o objeto real. Este serviço é 3D ou render de produto.',
      en: 'Choose Product Animation when the object needs to be seen inside, turning or in context, and a photo is not enough. Motion Graphics animates graphics around an idea. Photography records the real object. This service is 3D or product rendering.',
      fr: 'Choisissez l’animation produit quand l’objet doit être vu de l’intérieur, en rotation ou en contexte, et que la photo ne suffit pas. Le motion design anime du graphisme autour d’une idée. La photographie enregistre l’objet réel. Ce service est de la 3D ou du rendu produit.',
    },
    timeline: {
      pt: 'Com modelo disponível, uma animação de produto leva 4 a 8 semanas até aos renders finais.',
      en: 'With a model available, a product animation takes 4 to 8 weeks through to the final renders.',
      fr: 'Avec un modèle disponible, une animation produit prend 4 à 8 semaines jusqu’aux rendus finaux.',
    },
  }),
  'animacao-publicitaria-social': defineService({
    specific: {
      pt: 'Animação publicitária e social é motion curto para feeds e campanhas: bumps, stingers e cortes. A Flow Productions desenha o movimento, anima as durações de cada placement e exporta ficheiros prontos.',
      en: 'Advertising and social animation is short motion for feeds and campaigns: bumps, stingers and cutdowns. Flow Productions designs the move, animates the length of each placement and exports ready files.',
      fr: 'L’animation publicitaire et social est du motion court pour les feeds et les campagnes : bumps, stingers et coupes. Flow Productions dessine le mouvement, anime la durée de chaque placement et exporte des fichiers prêts.',
    },
    deliverables: {
      pt: [
        'Conceito de movimento e style frame.',
        'Master na duração principal.',
        'Cortes em 1:1, 4:5 e 9:16.',
        'Versão de 6 segundos e versão de 15 segundos, quando pedidas.',
        'Ficheiros exportados para orgânico e para anúncio.',
      ],
      en: [
        'Motion concept and style frame.',
        'Master at the primary length.',
        'Cuts in 1:1, 4:5 and 9:16.',
        'A 6-second version and a 15-second version, when requested.',
        'Exported files for organic posts and ads.',
      ],
      fr: [
        'Concept de mouvement et style frame.',
        'Master à la durée principale.',
        'Coupes en 1:1, 4:5 et 9:16.',
        'Version de 6 secondes et version de 15 secondes, si demandées.',
        'Fichiers exportés pour l’organique et l’annonce.',
      ],
    },
    whenToChoose: {
      pt: 'Escolhe este serviço quando a peça é curta, animada e feita para uma campanha ou para o feed. Animação Corporativa e Educativa explica um processo mais longo. Motion Graphics pode ser um grafismo de marca sem objetivo de anúncio. Vídeo filma imagem real.',
      en: 'Choose this service when the piece is short, animated and made for a campaign or a feed. Corporate and Educational Animation explains a longer process. Motion Graphics can be brand graphics without an ad goal. Video films real footage.',
      fr: 'Choisissez ce service quand la pièce est courte, animée et faite pour une campagne ou le feed. L’animation corporate et pédagogique explique un process plus long. Le motion design peut être un graphisme de marque sans objectif d’annonce. La vidéo filme une image réelle.',
    },
    timeline: {
      pt: 'Um pack de cortes curtos fica pronto em 2 a 4 semanas depois do conceito aprovado.',
      en: 'A pack of short cuts is ready in 2 to 4 weeks after the concept is approved.',
      fr: 'Un pack de coupes courtes est prêt en 2 à 4 semaines après validation du concept.',
    },
  }),
};
