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

const auditRequestSchema = z.object({
  mode: z.literal('audit'),
  language: z.enum(['en', 'pt', 'fr']),
  landingPageUrl: z.string().max(TOOL_TEXT.url).transform((s) => s.trim()).pipe(z.string().max(TOOL_TEXT.url).min(1).transform(normalizeUrl).pipe(z.string().max(TOOL_TEXT.url).url())),
  pageGoal: z.string().min(1).max(TOOL_TEXT.option),
  trafficSources: z.array(z.string().max(TOOL_TEXT.option)).min(1).max(TOOL_TEXT.inputList),
  biggestIssue: z.string().min(1).max(TOOL_TEXT.option),
  multipleCampaignsToSamePage: z.string().min(1).max(TOOL_TEXT.option),
  testingDiscipline: z.string().min(1).max(TOOL_TEXT.option),
  actionClarity: z.string().min(1).max(TOOL_TEXT.option),
});

const planRequestSchema = z.object({
  mode: z.literal('plan'),
  language: z.enum(['en', 'pt', 'fr']),
  websiteUrl: z.string().max(TOOL_TEXT.url).transform((s) => s.trim()).optional(),
  industry: z.string().max(TOOL_TEXT.phrase).optional(),
  mainOffer: z.string().max(TOOL_TEXT.phrase).optional(),
  pageGoal: z.string().min(1).max(TOOL_TEXT.option),
  offerDescription: z.string().max(TOOL_TEXT.phrase).transform((s) => s.trim()).pipe(z.string().max(TOOL_TEXT.phrase).min(1)),
  targetAudience: z.string().max(TOOL_TEXT.phrase).transform((s) => s.trim()).pipe(z.string().max(TOOL_TEXT.phrase).min(1)),
  trafficSources: z.array(z.string().max(TOOL_TEXT.option)).min(1).max(TOOL_TEXT.inputList),
  desiredNextAction: z.string().min(1).max(TOOL_TEXT.option),
  offerClarity: z.string().min(1).max(TOOL_TEXT.option),
  aiOfferInterest: z.string().min(1).max(TOOL_TEXT.option),
});

const requestSchema = z.discriminatedUnion('mode', [auditRequestSchema, planRequestSchema]);

const blockerSchema = z.object({
  title: z.string().max(TOOL_TEXT.title),
  severity: z.enum(['low', 'medium', 'high']).catch('medium'),
  explanation: z.string().max(TOOL_TEXT.explanation),
});

const aiOfferRecSchema = z.object({
  recommended: z.boolean(),
  type: z.string().max(TOOL_TEXT.title),
  reason: z.string().max(TOOL_TEXT.explanation),
});

const structureItemSchema = z.object({
  section: z.string().max(TOOL_TEXT.title),
  purpose: z.string().max(TOOL_TEXT.explanation),
});

const auditResponseSchema = z.object({
  toolName: z.string().max(TOOL_TEXT.toolName).optional().default('landingPageAndAiOfferPlanner'),
  language: z.string().max(TOOL_TEXT.language),
  mode: z.literal('audit'),
  overallScore: z.union([z.number(), z.string().max(TOOL_TEXT.score)]).transform((v) => {
    const n = typeof v === 'string' ? parseInt(v, 10) : v;
    return Number.isFinite(n) ? Math.min(100, Math.max(0, n)) : 50;
  }),
  resultLevel: z.enum(['weak', 'mixed', 'promising', 'strong']),
  summary: z.string().max(TOOL_TEXT.summary),
  topBlockers: z.array(blockerSchema).max(5).optional().default([]),
  priorityActions: z.array(z.string().max(TOOL_TEXT.action)).min(1).max(10).transform((arr) => arr.slice(0, 5)),
  aiOfferRecommendation: aiOfferRecSchema.optional().nullable(),
  ctaText: z.string().max(TOOL_TEXT.cta).optional().default('Get a tailored landing page action plan with our AI adviser'),
  pdfTitle: z.string().max(TOOL_TEXT.pdfTitle).optional().default('Landing page diagnostic report'),
});

const planResponseSchema = z.object({
  toolName: z.string().max(TOOL_TEXT.toolName).optional().default('landingPageAndAiOfferPlanner'),
  language: z.string().max(TOOL_TEXT.language),
  mode: z.literal('plan'),
  overallScore: z.union([z.number(), z.string().max(TOOL_TEXT.score)]).transform((v) => {
    const n = typeof v === 'string' ? parseInt(v, 10) : v;
    return Number.isFinite(n) ? Math.min(100, Math.max(0, n)) : 50;
  }),
  resultLevel: z.enum(['weak', 'mixed', 'promising', 'strong']),
  summary: z.string().max(TOOL_TEXT.summary),
  essentialTopics: z.array(z.string().max(TOOL_TEXT.topic)).max(8).optional().default([]),
  suggestedStructure: z.array(structureItemSchema).max(8).optional().default([]),
  copyRecommendations: z.array(z.string().max(TOOL_TEXT.action)).max(6).optional().default([]),
  offerRecommendation: z.string().max(TOOL_TEXT.summary).optional().default(''),
  aiOfferRecommendation: aiOfferRecSchema.optional().nullable(),
  ctaText: z.string().max(TOOL_TEXT.cta).optional().default('Get a tailored landing page action plan with our AI adviser'),
  pdfTitle: z.string().max(TOOL_TEXT.pdfTitle).optional().default('Landing page action plan'),
});

export type LandingPageAuditResponse = z.infer<typeof auditResponseSchema>;
export type LandingPagePlanResponse = z.infer<typeof planResponseSchema>;
export type LandingPagePlannerResponse = LandingPageAuditResponse | LandingPagePlanResponse;

function buildAuditPrompt(lang: string, payload: z.infer<typeof auditRequestSchema>): LlmPrompt {
  const langInstruction =
    lang === 'pt' ? 'Write all output in Portuguese (Portugal).' : lang === 'fr' ? 'Write all output in French.' : 'Write all output in English.';

  return {
    system: `You are a B2B landing page and conversion strategist focused on SMEs in the UK and Portugal.
Your job is to assess an existing landing page and identify structure, offer, copy, and conversion weaknesses.
Only recommend an AI offer when it clearly adds utility. Return only valid JSON matching this exact schema. No markdown, no code fence.
${langInstruction}
Be practical, concise, and specific.

Schema:
{
  "toolName": "landingPageAndAiOfferPlanner",
  "language": "${payload.language}",
  "mode": "audit",
  "overallScore": <0-100>,
  "resultLevel": "weak" | "mixed" | "promising" | "strong",
  "summary": "<2-4 sentences>",
  "topBlockers": [{ "title": "...", "severity": "low"|"medium"|"high", "explanation": "..." }, ... up to 3],
  "priorityActions": ["action1", ... 3-5 items],
  "aiOfferRecommendation": { "recommended": true|false, "type": "...", "reason": "..." } or null,
  "ctaText": "<one CTA sentence>",
  "pdfTitle": "<report title in requested language>"
}

Return only the JSON object.`,
    user: `User answers:
- Landing page URL: ${payload.landingPageUrl}
- Main goal of page: ${payload.pageGoal}
- Traffic sources: ${payload.trafficSources.join(', ')}
- Biggest issue: ${payload.biggestIssue}
- Multiple campaigns to same page: ${payload.multipleCampaignsToSamePage}
- Testing headlines/offers/CTAs: ${payload.testingDiscipline}
- How clear is page action: ${payload.actionClarity}`,
  };
}

function buildPlanPrompt(lang: string, payload: z.infer<typeof planRequestSchema>): LlmPrompt {
  const langInstruction =
    lang === 'pt' ? 'Write all output in Portuguese (Portugal).' : lang === 'fr' ? 'Write all output in French.' : 'Write all output in English.';
  const context = [payload.websiteUrl && `Website: ${payload.websiteUrl}`, payload.industry && `Industry: ${payload.industry}`, payload.mainOffer && `Main offer: ${payload.mainOffer}`].filter(Boolean).join('\n');

  return {
    system: `You are a B2B landing page and conversion strategist focused on SMEs in the UK and Portugal.
Your job is to create a tailored action plan for a landing page that does not exist yet.
Identify essential topics, suggested structure, copy recommendations, and offer. Recommend an AI offer only when it clearly adds value.
Return only valid JSON matching this exact schema. No markdown, no code fence.
${langInstruction}
Be practical, concise, and specific.

Schema:
{
  "toolName": "landingPageAndAiOfferPlanner",
  "language": "${payload.language}",
  "mode": "plan",
  "overallScore": <0-100>,
  "resultLevel": "weak" | "mixed" | "promising" | "strong",
  "summary": "<2-4 sentences>",
  "essentialTopics": ["topic1", ... 4-6 items],
  "suggestedStructure": [{ "section": "...", "purpose": "..." }, ...],
  "copyRecommendations": ["rec1", ... 3-5 items],
  "offerRecommendation": "<one paragraph>",
  "aiOfferRecommendation": { "recommended": true|false, "type": "...", "reason": "..." } or null,
  "ctaText": "<one CTA sentence>",
  "pdfTitle": "<report title in requested language>"
}

Return only the JSON object.`,
    user: `User answers:
${context ? context + '\n' : ''}
- Main thing page should achieve: ${payload.pageGoal}
- What they are offering: ${payload.offerDescription}
- Who the page is for: ${payload.targetAudience}
- Traffic that will come: ${payload.trafficSources.join(', ')}
- Desired next action: ${payload.desiredNextAction}
- How clear is current offer: ${payload.offerClarity}
- AI offer interest: ${payload.aiOfferInterest}`,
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
      return NextResponse.json({ error: 'Invalid request', details: flat, fieldErrors: flat.fieldErrors }, { status: 400 });
    }

    const prompt = parsed.data.mode === 'audit'
      ? buildAuditPrompt(parsed.data.language, parsed.data)
      : buildPlanPrompt(parsed.data.language, parsed.data);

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
      console.error('landing-page-and-ai-offer-planner invalid JSON', parseErr, text.slice(0, 600));
      return NextResponse.json({ error: 'Invalid AI response' }, { status: 502 });
    }

    const mode = (json as { mode?: string })?.mode ?? parsed.data.mode;
    const responseSchema = mode === 'plan' ? planResponseSchema : auditResponseSchema;
    const validated = responseSchema.safeParse(json);
    if (!validated.success) {
      console.error('landing-page-and-ai-offer-planner schema invalid', validated.error.flatten(), text.slice(0, 600));
      return NextResponse.json({ error: 'Invalid AI response' }, { status: 502 });
    }

    return NextResponse.json(validated.data);
  } catch (err) {
    console.error('landing-page-and-ai-offer-planner error:', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
