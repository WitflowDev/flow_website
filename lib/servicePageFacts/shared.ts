import { SERVICE_PAGE_SLUGS, type ServicePageSlug } from '@/lib/serviceItemRoutes';

export type ServiceFactLang = 'pt' | 'en' | 'fr';
export type L3 = Record<ServiceFactLang, string>;

export type ServiceFact = {
  definition: L3;
  deliverables: Record<ServiceFactLang, string[]>;
  whenToChoose: L3;
  timeline: L3;
};

const CLOSER: L3 = {
  pt: 'Os estúdios em Faro e Lisboa fazem este trabalho para clientes em Portugal e na UE.',
  en: 'The studios in Faro and Lisbon do this work for clients in Portugal and the EU.',
  fr: "Les studios de Faro et de Lisbonne réalisent ce travail pour des clients au Portugal et dans l'UE.",
};

export function defineService(input: {
  specific: L3;
  deliverables: Record<ServiceFactLang, string[]>;
  whenToChoose: L3;
  timeline: L3;
}): ServiceFact {
  return {
    definition: {
      pt: `${input.specific.pt} ${CLOSER.pt}`,
      en: `${input.specific.en} ${CLOSER.en}`,
      fr: `${input.specific.fr} ${CLOSER.fr}`,
    },
    deliverables: input.deliverables,
    whenToChoose: input.whenToChoose,
    timeline: input.timeline,
  };
}

export const SERVICE_SECTION_LABELS: Record<
  ServiceFactLang,
  {
    definition: string;
    deliverables: string;
    whenToChoose: string;
    timeline: string;
    diagnosticTitle: string;
    diagnosticDescription: string;
    diagnosticCta: string;
    faq: string;
  }
> = {
  pt: {
    definition: 'O que é este serviço',
    deliverables: 'O que entregamos',
    whenToChoose: 'Quando escolher este serviço',
    timeline: 'Prazo típico',
    diagnosticTitle: 'Queres um diagnóstico rápido?',
    diagnosticDescription: 'Completa um diagnóstico com IA e recebe um relatório com prioridades para este serviço.',
    diagnosticCta: 'Fazer diagnóstico',
    faq: 'Perguntas frequentes',
  },
  en: {
    definition: 'What this service is',
    deliverables: 'What we deliver',
    whenToChoose: 'When to choose this service',
    timeline: 'Typical timeline',
    diagnosticTitle: 'Want a quick diagnostic?',
    diagnosticDescription: 'Complete an AI diagnostic and receive a report with priorities for this service.',
    diagnosticCta: 'Start diagnostic',
    faq: 'Frequently asked questions',
  },
  fr: {
    definition: 'Ce qu’est ce service',
    deliverables: 'Ce que nous livrons',
    whenToChoose: 'Quand choisir ce service',
    timeline: 'Délai habituel',
    diagnosticTitle: 'Vous voulez un diagnostic rapide ?',
    diagnosticDescription: 'Faites un diagnostic avec IA et recevez un rapport de priorités pour ce service.',
    diagnosticCta: 'Faire le diagnostic',
    faq: 'Questions fréquentes',
  },
};

function wordCount(value: string): number {
  return value.trim().split(/\s+/).filter(Boolean).length;
}

export function assertServiceFacts(facts: Record<ServicePageSlug, ServiceFact>): void {
  for (const slug of SERVICE_PAGE_SLUGS) {
    const fact = facts[slug];
    if (!fact) {
      throw new Error(`Missing service facts for ${slug}`);
    }
    for (const lang of ['pt', 'en', 'fr'] as const) {
      const count = wordCount(fact.definition[lang]);
      if (count < 40 || count > 60) {
        throw new Error(`${slug} ${lang} definition has ${count} words`);
      }
      const items = fact.deliverables[lang];
      if (items.length < 4 || items.length > 6) {
        throw new Error(`${slug} ${lang} has ${items.length} deliverables`);
      }
      if (!fact.whenToChoose[lang].trim() || !fact.timeline[lang].trim()) {
        throw new Error(`${slug} ${lang} is missing when-to-choose or timeline`);
      }
    }
  }
}
