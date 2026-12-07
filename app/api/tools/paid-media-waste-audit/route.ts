import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import {
  extractJsonObject,
  generateLlmText,
  getOpenAIApiKey,
  LlmBlockedError,
  type LlmPrompt,
} from '@/lib/openai';
import { assertPublicToolAccess } from '@/lib/publicApiGuard';
import { TOOL_TEXT } from '@/lib/toolTextLimits';

function normalizeUrl(val: string): string {
  const s = val.trim();
  if (!s) return s;
  if (/^https?:\/\//i.test(s)) return s;
  return `https://${s}`;
}

const requestSchema = z.object({
  language: z.enum(['en', 'pt', 'fr']),
  websiteUrl: z.string().max(TOOL_TEXT.url).transform((s) => s.trim()).pipe(z.string().max(TOOL_TEXT.url).min(1).transform(normalizeUrl).pipe(z.string().max(TOOL_TEXT.url).url())),
  landingPageUrl: z.string().max(TOOL_TEXT.url).transform((s) => s.trim()).optional(),
  industry: z.string().max(TOOL_TEXT.phrase).optional(),
  mainOffer: z.string().max(TOOL_TEXT.phrase).optional(),
  monthlyAdSpend: z.string().min(1).max(TOOL_TEXT.option),
  channels: z.array(z.string().max(TOOL_TEXT.option)).min(1).max(TOOL_TEXT.inputList),
  campaignGoal: z.string().min(1).max(TOOL_TEXT.option),
  successMetrics: z.array(z.string().max(TOOL_TEXT.option)).min(1).max(TOOL_TEXT.inputList),
  testingDiscipline: z.string().min(1).max(TOOL_TEXT.option),
  adLandingAlignment: z.string().min(1).max(TOOL_TEXT.option),
  postLeadTracking: z.string().min(1).max(TOOL_TEXT.option),
  biggestChallenge: z.string().min(1).max(TOOL_TEXT.option),
});

const wasteRiskSchema = z.object({
  title: z.string().max(TOOL_TEXT.title),
  severity: z.enum(['low', 'medium', 'high']).catch('medium'),
  explanation: z.string().max(TOOL_TEXT.explanation),
});

const blockerSchema = z.object({
  title: z.string().max(TOOL_TEXT.title),
  explanation: z.string().max(TOOL_TEXT.explanation),
});

const responseSchema = z.object({
  toolName: z.string().max(TOOL_TEXT.toolName).optional().default('paidMediaWasteAudit'),
  language: z.string().max(TOOL_TEXT.language),
  overallScore: z.union([z.number(), z.string().max(TOOL_TEXT.score)]).transform((v) => {
    const n = typeof v === 'string' ? parseInt(v, 10) : v;
    return Number.isFinite(n) ? Math.min(100, Math.max(0, n)) : 50;
  }),
  auditLevel: z.enum(['inefficient', 'unstable', 'improving', 'efficient and scalable']),
  summary: z.string().max(TOOL_TEXT.summary),
  topWasteRisks: z.array(wasteRiskSchema).max(5).optional().default([]),
  performanceBlockers: z.array(blockerSchema).max(5).optional().default([]),
  priorityActions: z.array(z.string().max(TOOL_TEXT.action)).min(1).max(10).transform((arr) => arr.slice(0, 5)),
  ctaText: z.string().max(TOOL_TEXT.cta).optional().default('Get a tailored paid media action plan with our AI adviser'),
  pdfTitle: z.string().max(TOOL_TEXT.pdfTitle).optional().default('Paid media waste audit report'),
});

export type PaidMediaWasteAuditResponse = z.infer<typeof responseSchema>;

function buildPrompt(lang: string, payload: z.infer<typeof requestSchema>): LlmPrompt {
  const langInstruction =
    lang === 'pt'
      ? 'Write all output in Portuguese (Portugal).'
      : lang === 'fr'
        ? 'Write all output in French.'
        : 'Write all output in English.';

  const landing = payload.landingPageUrl?.trim() ? payload.landingPageUrl : payload.websiteUrl;
  const context = [payload.industry && `Industry: ${payload.industry}`, payload.mainOffer && `Main offer: ${payload.mainOffer}`].filter(Boolean).join('\n');

  return {
    system: `You are a B2B paid media strategist focused on SMEs in the UK and Portugal.
Your job is to assess whether a business is wasting paid media budget and where performance is being blocked.
Identify campaign structure, testing, message, landing page, measurement, and quality weaknesses.
Return only valid JSON matching this exact schema. No markdown, no code fence, no extra text.
${langInstruction}
Be practical, concise, and specific. Do not use hype or generic advice.

Schema:
{
  "toolName": "paidMediaWasteAudit",
  "language": "${payload.language}",
  "overallScore": <0-100>,
  "auditLevel": "inefficient" | "unstable" | "improving" | "efficient and scalable",
  "summary": "<2-4 sentences tailored to answers>",
  "topWasteRisks": [{ "title": "...", "severity": "low"|"medium"|"high", "explanation": "..." }, ... up to 3],
  "performanceBlockers": [{ "title": "...", "explanation": "..." }, ... up to 3],
  "priorityActions": ["action1", "action2", ... 3-5 items],
  "ctaText": "<one CTA sentence for the AI adviser>",
  "pdfTitle": "<report title in requested language>"
}

Return only the JSON object.`,
    user: `User answers:
- Website: ${payload.websiteUrl}
- Main landing page used in campaigns: ${landing}
${context ? `\nContext from website:\n${context}` : ''}
- Monthly ad spend: ${payload.monthlyAdSpend}
- Channels: ${payload.channels.join(', ')}
- Campaign goal: ${payload.campaignGoal}
- How they judge success: ${payload.successMetrics.join(', ')}
- Testing discipline: ${payload.testingDiscipline}
- Ads/landing alignment: ${payload.adLandingAlignment}
- Post-lead tracking: ${payload.postLeadTracking}
- Biggest challenge: ${payload.biggestChallenge}`,
  };
}

export async function POST(request: NextRequest) {
  try {
    const blocked = await assertPublicToolAccess(request);
    if (blocked) return blocked;

    if (!getOpenAIApiKey()) {
      return NextResponse.json({ error: 'OpenAI API not configured' }, { status: 500 });
    }

    const body = await request.json();
    const parsed = requestSchema.safeParse(body);
    if (!parsed.success) {
      const flat = parsed.error.flatten();
      return NextResponse.json(
        { error: 'Invalid request', details: flat, fieldErrors: flat.fieldErrors },
        { status: 400 }
      );
    }

    const prompt = buildPrompt(parsed.data.language, parsed.data);

    let text: string;
    try {
      text = await generateLlmText(prompt);
    } catch (genErr: unknown) {
      if (genErr instanceof LlmBlockedError) {
        return NextResponse.json({ error: genErr.message }, { status: 502 });
      }
      throw genErr;
    }

    const rawJson = extractJsonObject(text);
    let json: unknown;
    try {
      json = JSON.parse(rawJson);
    } catch (parseErr) {
      console.error('paid-media-waste-audit invalid JSON', parseErr, text.slice(0, 600));
      return NextResponse.json({ error: 'Invalid AI response' }, { status: 502 });
    }

    const validated = responseSchema.safeParse(json);
    if (!validated.success) {
      console.error('paid-media-waste-audit schema invalid', validated.error.flatten(), text.slice(0, 600));
      return NextResponse.json({ error: 'Invalid AI response' }, { status: 502 });
    }

    return NextResponse.json(validated.data);
  } catch (err) {
    console.error('paid-media-waste-audit error:', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
