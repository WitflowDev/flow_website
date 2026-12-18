export type CitabilityPage = 'home' | 'servicos' | 'design' | 'marketing' | 'audiovisual' | 'martech';

type LocaleCopy = {
  updated: string;
  stats: Array<{ value: string; label: string }>;
  pages: Record<CitabilityPage, { question: string; answer: string }>;
};

const stats = {
  pt: [
    { value: '2019', label: 'Ano de fundação' },
    { value: '2', label: 'Equipas em Faro e Lisboa' },
    { value: 'Top 5%', label: 'Melhores PME de Portugal 2025 e 2026, SCORING, Sustentabilidade Financeira' },
    { value: 'PT + UE', label: 'Campanhas e produção em Portugal e na União Europeia' },
  ],
  en: [
    { value: '2019', label: 'Year founded' },
    { value: '2', label: 'Teams in Faro and Lisbon' },
    { value: 'Top 5%', label: 'Best SMEs in Portugal 2025 and 2026, SCORING, Financial Sustainability' },
    { value: 'PT + EU', label: 'Campaigns and production in Portugal and the European Union' },
  ],
  fr: [
    { value: '2019', label: 'Année de fondation' },
    { value: '2', label: 'Équipes à Faro et à Lisbonne' },
    { value: 'Top 5%', label: 'Meilleures PME du Portugal 2025 et 2026, SCORING, soutenabilité financière' },
    { value: 'PT + UE', label: 'Campagnes et production au Portugal et dans l\'Union européenne' },
  ],
} as const;

export const citabilityCopy: Record<'pt' | 'en' | 'fr', LocaleCopy> = {
  pt: {
    updated: 'Atualizado em 18 de dezembro de 2026',
    stats: [...stats.pt],
    pages: {
      home: {
        question: 'O que faz a Flow Productions em Portugal e na União Europeia?',
        answer:
          'A Flow Productions reúne sob o mesmo teto design de marca, marketing digital, vídeo corporativo, animação 2D e 3D, desenvolvimento web à medida e soluções de MarTech e IA. As equipas trabalham em Faro e em Lisboa desde 2019, em projetos para Portugal e em campanhas digitais multicanal na União Europeia, em português, inglês e francês.',
      },
      servicos: {
        question: 'Que serviços ficam na mesma equipa da Flow Productions?',
        answer:
          'Na Flow Productions, design de marca, marketing digital, vídeo corporativo, animação 2D e 3D, websites à medida e MarTech e IA ficam na mesma casa. As equipas de Faro e Lisboa, desde 2019, entregam estes serviços em Portugal e em campanhas digitais multicanal na União Europeia.',
      },
      design: {
        question: 'Quem faz o design de marca e o website na Flow Productions?',
        answer:
          'O design de marca, o design gráfico e o desenho das páginas são feitos pela mesma equipa que trata do marketing digital, do vídeo corporativo e do website. A Flow trabalha a partir de Faro e Lisboa, desde 2019, para projetos em Portugal e na União Europeia.',
      },
      marketing: {
        question: 'A Flow faz campanhas digitais multicanal na União Europeia?',
        answer:
          'Sim. A Flow Productions faz campanhas digitais multicanal na União Europeia, em português, inglês e francês, com adaptação cultural. A mesma equipa em Faro e Lisboa liga o marketing ao design, ao vídeo corporativo e ao website, para clientes em Portugal e na UE desde 2019.',
      },
      audiovisual: {
        question: 'A Flow produz vídeo corporativo em Portugal?',
        answer:
          'Sim. A Flow Productions produz vídeo corporativo, filmes publicitários, cobertura de eventos e fotografia em Portugal. A produção audiovisual fica na mesma casa do design, do marketing e do website, com equipas em Faro e Lisboa desde 2019, também para a União Europeia.',
      },
      martech: {
        question: 'A Flow desenvolve websites à medida com SEO, AEO e GEO?',
        answer:
          'Sim. A Flow Productions desenvolve websites à medida preparados para SEO, AEO e GEO, e soluções de MarTech e IA para marketing. O trabalho é feito em Faro e Lisboa, desde 2019, para empresas em Portugal e em campanhas na União Europeia.',
      },
    },
  },
  en: {
    updated: 'Updated on 18 December 2026',
    stats: [...stats.en],
    pages: {
      home: {
        question: 'What does Flow Productions do in Portugal and the European Union?',
        answer:
          'Flow Productions brings brand design, digital marketing, corporate video, 2D and 3D animation, custom web development and MarTech and AI under one roof. Teams in Faro and Lisbon have worked since 2019 on projects in Portugal and on multi channel digital campaigns across the European Union, in Portuguese, English and French.',
      },
      servicos: {
        question: 'Which services sit in the same Flow Productions team?',
        answer:
          'At Flow Productions, brand design, digital marketing, corporate video, 2D and 3D animation, custom websites and MarTech and AI sit in the same company. The Faro and Lisbon teams have delivered this work since 2019 in Portugal and in multi channel digital campaigns across the European Union.',
      },
      design: {
        question: 'Who handles brand design and the website at Flow Productions?',
        answer:
          'Brand design, graphic design and page layout are done by the same team that handles digital marketing, corporate video and the website. Flow has worked from Faro and Lisbon since 2019 on projects in Portugal and in the European Union.',
      },
      marketing: {
        question: 'Does Flow run multi channel digital campaigns in the European Union?',
        answer:
          'Yes. Flow Productions runs multi channel digital campaigns in the European Union, in Portuguese, English and French, with cultural adaptation. The same Faro and Lisbon team connects marketing to design, corporate video and the website for clients in Portugal and the EU, and has done so since 2019.',
      },
      audiovisual: {
        question: 'Does Flow produce corporate video in Portugal?',
        answer:
          'Yes. Flow Productions produces corporate video, advertising films, event coverage and photography in Portugal. Audiovisual production sits in the same company as design, marketing and the website, with teams in Faro and Lisbon since 2019, also for the European Union.',
      },
      martech: {
        question: 'Does Flow build custom websites with SEO, AEO and GEO?',
        answer:
          'Yes. Flow Productions builds custom websites prepared for SEO, AEO and GEO, plus MarTech and AI solutions for marketing. The work is done in Faro and Lisbon, and has been since 2019, for companies in Portugal and for campaigns in the European Union.',
      },
    },
  },
  fr: {
    updated: 'Mis à jour le 18 décembre 2026',
    stats: [...stats.fr],
    pages: {
      home: {
        question: 'Que fait Flow Productions au Portugal et dans l\'Union européenne?',
        answer:
          'Flow Productions réunit sous le même toit le design de marque, le marketing digital, la vidéo d\'entreprise, l\'animation 2D et 3D, le développement web sur mesure et les solutions MarTech et IA. Les équipes de Faro et de Lisbonne travaillent depuis 2019 au Portugal et sur des campagnes multicanal dans l\'Union européenne, en portugais, anglais et français.',
      },
      servicos: {
        question: 'Quels services sont dans la même équipe de Flow Productions?',
        answer:
          'Chez Flow Productions, le design de marque, le marketing digital, la vidéo d\'entreprise, l\'animation 2D et 3D, les sites sur mesure et le MarTech et l\'IA sont dans la même maison. Les équipes de Faro et de Lisbonne livrent ce travail depuis 2019 au Portugal et dans des campagnes digitales multicanal dans l\'Union européenne.',
      },
      design: {
        question: 'Qui fait le design de marque et le site chez Flow Productions?',
        answer:
          'Le design de marque, le design graphique et la mise en page sont faits par la même équipe que le marketing digital, la vidéo d\'entreprise et le site. Flow travaille depuis Faro et Lisbonne, et ce depuis 2019, pour des projets au Portugal et dans l\'Union européenne.',
      },
      marketing: {
        question: 'Flow fait-elle des campagnes digitales multicanal dans l\'Union européenne?',
        answer:
          'Oui. Flow Productions fait des campagnes digitales multicanal dans l\'Union européenne, en portugais, en anglais et en français, avec une adaptation culturelle. La même équipe à Faro et à Lisbonne relie le marketing au design, à la vidéo d\'entreprise et au site, pour des clients au Portugal et dans l\'UE depuis 2019.',
      },
      audiovisual: {
        question: 'Flow produit-elle de la vidéo d\'entreprise au Portugal?',
        answer:
          'Oui. Flow Productions produit de la vidéo d\'entreprise, des films publicitaires, la couverture d\'événements et de la photographie au Portugal. La production audiovisuelle est dans la même maison que le design, le marketing et le site, avec des équipes à Faro et à Lisbonne depuis 2019, aussi pour l\'Union européenne.',
      },
      martech: {
        question: 'Flow développe-t-elle des sites sur mesure avec SEO, AEO et GEO?',
        answer:
          'Oui. Flow Productions développe des sites web sur mesure préparés pour le SEO, l\'AEO et le GEO, et des solutions MarTech et IA pour le marketing. Le travail est fait à Faro et à Lisbonne, depuis 2019, pour des entreprises au Portugal et pour des campagnes dans l\'Union européenne.',
      },
    },
  },
};

export function citabilityFor(locale: string): LocaleCopy {
  if (locale === 'en' || locale === 'fr') return citabilityCopy[locale];
  return citabilityCopy.pt;
}
