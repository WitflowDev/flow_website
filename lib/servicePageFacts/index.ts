import type { ServicePageSlug } from '@/lib/serviceItemRoutes';
import { ANIMACAO_FACTS } from '@/lib/servicePageFacts/animacao';
import { AUDIOVISUAL_FACTS } from '@/lib/servicePageFacts/audiovisual';
import { DESIGN_FACTS } from '@/lib/servicePageFacts/design';
import { MARKETING_FACTS } from '@/lib/servicePageFacts/marketing';
import { assertServiceFacts, type ServiceFact } from '@/lib/servicePageFacts/shared';

export const SERVICE_PAGE_FACTS: Record<ServicePageSlug, ServiceFact> = {
  ...DESIGN_FACTS,
  ...MARKETING_FACTS,
  ...AUDIOVISUAL_FACTS,
  ...ANIMACAO_FACTS,
};

assertServiceFacts(SERVICE_PAGE_FACTS);

export { SERVICE_SECTION_LABELS } from '@/lib/servicePageFacts/shared';
export type { ServiceFact } from '@/lib/servicePageFacts/shared';
