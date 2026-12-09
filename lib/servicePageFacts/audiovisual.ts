import { defineService, type ServiceFact } from '@/lib/servicePageFacts/shared';
import type { ServicePageSlug } from '@/lib/serviceItemRoutes';

export const AUDIOVISUAL_FACTS: Pick<
  Record<ServicePageSlug, ServiceFact>,
  'storytelling-audiovisual' | 'fotografia' | 'video' | 'cobertura-eventos'
> = {
  'storytelling-audiovisual': defineService({
    specific: {
      pt: 'Storytelling audiovisual é um filme feito para levar uma narrativa, como branded content ou um documentário curto. A Flow Productions escreve o tratamento, dirige as entrevistas e monta a peça.',
      en: 'Audiovisual storytelling is a film built to carry a narrative, such as branded content or a short documentary. Flow Productions writes the treatment, directs the interviews and edits the piece.',
      fr: 'Le storytelling audiovisuel est un film fait pour porter un récit, comme du branded content ou un court documentaire. Flow Productions écrit le traitement, dirige les entretiens et monte la pièce.',
    },
    deliverables: {
      pt: [
        'Tratamento com tema, personagens e estrutura.',
        'Plano de entrevistas e de rodagem.',
        'Master do filme na duração acordada.',
        'Versões curtas para site e redes.',
        'Legendas no idioma pedido.',
      ],
      en: [
        'Treatment with theme, characters and structure.',
        'Interview and shoot plan.',
        'Master of the film at the agreed length.',
        'Short versions for the site and social channels.',
        'Subtitles in the requested language.',
      ],
      fr: [
        'Traitement avec thème, personnages et structure.',
        'Plan d’entretiens et de tournage.',
        'Master du film à la durée convenue.',
        'Versions courtes pour le site et les réseaux.',
        'Sous-titres dans la langue demandée.',
      ],
    },
    whenToChoose: {
      pt: 'Escolhe este serviço quando o filme tem de contar uma história com pessoas e tempo, não só mostrar um produto. Vídeo cobre spots e institucionais mais diretos. Storytelling, sem audiovisual, entrega só a narrativa escrita. Aqui há tratamento, rodagem e montagem.',
      en: 'Choose this service when the film has to tell a story with people and time, not only show a product. Video covers more direct spots and corporate films. Storytelling, without the audiovisual, delivers only the written narrative. Here there is a treatment, a shoot and an edit.',
      fr: 'Choisissez ce service quand le film doit raconter une histoire avec des personnes et du temps, pas seulement montrer un produit. La vidéo couvre des spots et des films institutionnels plus directs. Le storytelling, sans audiovisuel, livre seulement le récit écrit. Ici, il y a traitement, tournage et montage.',
    },
    timeline: {
      pt: 'Do tratamento ao master, o prazo habitual é de 4 a 8 semanas.',
      en: 'From treatment to master, the typical timeline is 4 to 8 weeks.',
      fr: 'Du traitement au master, le délai habituel est de 4 à 8 semaines.',
    },
  }),
  fotografia: defineService({
    specific: {
      pt: 'Fotografia é imagem fixa dirigida de pessoas, lugares ou produtos para os canais da marca. A Flow Productions planeia os planos, dirige a sessão e entrega ficheiros editados e com cor.',
      en: 'Photography is directed still images of people, places or products for a brand’s channels. Flow Productions plans the shots, directs the session and delivers edited, colour-graded files.',
      fr: 'La photographie est l’image fixe dirigée de personnes, de lieux ou de produits pour les canaux de la marque. Flow Productions planifie les plans, dirige la session et livre des fichiers édités et étalonnés.',
    },
    deliverables: {
      pt: [
        'Shot list da sessão.',
        'Direção de fotografia no dia.',
        'Seleção editada em alta resolução.',
        'Versões recortadas para site, imprensa e redes.',
        'Pasta com nomes e direitos de uso indicados.',
      ],
      en: [
        'Shot list for the session.',
        'Art direction on the day.',
        'Edited selection in high resolution.',
        'Crops for site, press and social channels.',
        'A folder with file names and stated usage rights.',
      ],
      fr: [
        'Liste de plans de la session.',
        'Direction artistique le jour J.',
        'Sélection éditée en haute résolution.',
        'Recadrages pour site, presse et réseaux.',
        'Dossier avec noms de fichiers et droits d’usage indiqués.',
      ],
    },
    whenToChoose: {
      pt: 'Escolhe Fotografia quando precisas de imagens reais e paradas. Ilustração desenha o que não existe. Vídeo acrescenta tempo e som. Um Content Day junta foto e vídeo curto no mesmo dia. Se só queres stills dirigidos, este é o serviço.',
      en: 'Choose Photography when you need real, still images. Illustration draws what does not exist. Video adds time and sound. A Content Day combines photo and short video on the same day. If you only want directed stills, this is the service.',
      fr: 'Choisissez la Photographie quand il vous faut des images réelles et fixes. L’illustration dessine ce qui n’existe pas. La vidéo ajoute le temps et le son. Un Content Day réunit photo et vidéo courte le même jour. Si vous voulez seulement des stills dirigés, c’est ce service.',
    },
    timeline: {
      pt: 'Da preparação à entrega editada, uma sessão leva 1 a 3 semanas.',
      en: 'From preparation to the edited delivery, one session takes 1 to 3 weeks.',
      fr: 'De la préparation à la livraison éditée, une session prend 1 à 3 semaines.',
    },
  }),
  video: defineService({
    specific: {
      pt: 'Vídeo é um filme feito da captação à montagem: um spot, um institucional ou um corte para redes. A Flow Productions trata do guião, da rodagem e da edição, e exporta o master e as versões curtas.',
      en: 'Video is a film made from capture to edit: a spot, a corporate film or a social cut. Flow Productions handles the script, the shoot and the edit, and exports the master plus the short versions.',
      fr: 'La vidéo est un film fait de la captation au montage : un spot, un film institutionnel ou une coupe pour les réseaux. Flow Productions prend le script, le tournage et le montage, et exporte le master plus les versions courtes.',
    },
    deliverables: {
      pt: [
        'Guião ou escaleta aprovados.',
        'Plano de rodagem com locais, pessoas e equipamento.',
        'Master na duração e no formato combinados.',
        'Cortes curtos para redes e site.',
        'Legendas e versões sem texto, quando fazem falta.',
      ],
      en: [
        'Approved script or shot outline.',
        'Shoot plan with locations, people and equipment.',
        'Master at the agreed length and format.',
        'Short cuts for social channels and the site.',
        'Subtitles and textless versions when they are needed.',
      ],
      fr: [
        'Script ou conducteur validé.',
        'Plan de tournage avec lieux, personnes et matériel.',
        'Master à la durée et au format convenus.',
        'Coupes courtes pour les réseaux et le site.',
        'Sous-titres et versions sans texte quand elles sont utiles.',
      ],
    },
    whenToChoose: {
      pt: 'Escolhe Vídeo quando a peça é filmada de raiz e tem um objetivo claro de campanha ou de apresentação. Storytelling Audiovisual é mais longo e narrativo. Motion Graphics anima grafismo, sem rodagem de pessoas. Cobertura de Eventos segue um dia que já existe.',
      en: 'Choose Video when the piece is filmed from scratch and has a clear campaign or presentation goal. Audiovisual Storytelling is longer and more narrative. Motion Graphics animates graphics, without filming people. Event Coverage follows a day that already exists.',
      fr: 'Choisissez la Vidéo quand la pièce est tournée depuis zéro et a un objectif clair de campagne ou de présentation. Le storytelling audiovisuel est plus long et plus narratif. Le motion design anime du graphisme, sans tournage de personnes. La couverture d’événement suit une journée qui existe déjà.',
    },
    timeline: {
      pt: 'Um spot ou institucional curto leva 3 a 6 semanas, da escaleta ao master.',
      en: 'A short spot or corporate film takes 3 to 6 weeks, from outline to master.',
      fr: 'Un spot ou un film institutionnel court prend 3 à 6 semaines, du conducteur au master.',
    },
  }),
  'cobertura-eventos': defineService({
    specific: {
      pt: 'Cobertura de eventos regista uma conferência, um lançamento ou um momento ao vivo em foto e vídeo. A Flow Productions planeia a equipa, capta o dia e monta o recap e a seleção de stills.',
      en: 'Event coverage records a conference, a launch or a live moment in photo and video. Flow Productions plans the crew, captures the day and edits the recap plus the stills selection.',
      fr: 'La couverture d’événements enregistre une conférence, un lancement ou un moment en direct en photo et en vidéo. Flow Productions planifie l’équipe, capte la journée et monte le récap plus la sélection de photos.',
    },
    deliverables: {
      pt: [
        'Plano de cobertura com pontos, horários e entregas no próprio dia.',
        'Captação de foto e vídeo durante o evento.',
        'Seleção rápida de imagens para publicação imediata, quando pedida.',
        'Recap editado depois do evento.',
        'Galeria de fotografias tratadas.',
      ],
      en: [
        'Coverage plan with positions, times and same-day deliveries.',
        'Photo and video capture during the event.',
        'A fast image selection for immediate publishing, when requested.',
        'Edited recap after the event.',
        'Gallery of processed photographs.',
      ],
      fr: [
        'Plan de couverture avec postes, horaires et livraisons du jour.',
        'Captation photo et vidéo pendant l’événement.',
        'Sélection rapide d’images pour publication immédiate, si demandée.',
        'Récap monté après l’événement.',
        'Galerie de photographies traitées.',
      ],
    },
    whenToChoose: {
      pt: 'Escolhe Cobertura de Eventos quando a data já existe e o trabalho é documentar o que acontece. Vídeo constrói uma peça com guião antes do dia. Fotografia pode ser uma sessão encenada fora do evento. Este serviço segue o programa real.',
      en: 'Choose Event Coverage when the date already exists and the job is to document what happens. Video builds a scripted piece before the day. Photography can be a staged session outside the event. This service follows the real programme.',
      fr: 'Choisissez la couverture d’événements quand la date existe déjà et que le travail est de documenter ce qui se passe. La vidéo construit une pièce scénarisée avant le jour. La photographie peut être une session mise en scène hors événement. Ce service suit le programme réel.',
    },
    timeline: {
      pt: 'A preparação alinha-se com a data do evento. O recap editado sai habitualmente em 1 a 2 semanas a seguir.',
      en: 'Preparation is set to the event date. The edited recap usually comes out 1 to 2 weeks afterwards.',
      fr: 'La préparation s’aligne sur la date de l’événement. Le récap monté sort en général 1 à 2 semaines après.',
    },
  }),
};
