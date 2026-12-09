export type ProjectProofBlock = {
  heading: string;
  paragraphs: string[];
};

export type ProjectProof =
  | { mode: 'plain'; paragraphs: string[] }
  | { mode: 'sections'; intro: string[]; blocks: ProjectProofBlock[] };

const HEADING =
  /^(?:#{1,3}\s*)?(?:\*\*|__)?\s*(?:o\s+|a\s+|os\s+|the\s+|le\s+|la\s+|les\s+)?(desafio|challenge|d[eé]fi|solu[cç][aã]o|solution|resultados|results|r[eé]sultats)\b\s*[:\-—.]?\s*(?:\*\*|__)?\s*([\s\S]*)$/i;

function paragraphsOf(content: string): string[] {
  return content
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

function headingOf(paragraph: string): { title: string; rest: string } | null {
  const singleLine = paragraph.replace(/\s+/g, ' ').trim();
  const match = singleLine.match(HEADING);
  if (!match) return null;
  const label = match[1] ?? '';
  const rest = (match[2] ?? '').trim();
  const title = label.charAt(0).toUpperCase() + label.slice(1);
  return { title, rest };
}

export function parseProjectProof(content: string): ProjectProof {
  const paragraphs = paragraphsOf(content);
  const intro: string[] = [];
  const blocks: ProjectProofBlock[] = [];
  let current: ProjectProofBlock | null = null;

  for (const paragraph of paragraphs) {
    const heading = headingOf(paragraph);
    if (heading) {
      if (current) blocks.push(current);
      current = {
        heading: heading.title,
        paragraphs: heading.rest ? [heading.rest] : [],
      };
      continue;
    }
    if (current) current.paragraphs.push(paragraph);
    else intro.push(paragraph);
  }
  if (current) blocks.push(current);

  if (blocks.length === 0) return { mode: 'plain', paragraphs };
  return { mode: 'sections', intro, blocks };
}
