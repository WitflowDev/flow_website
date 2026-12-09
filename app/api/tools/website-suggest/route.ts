import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { routing } from '@/i18n/routing';
import { extractJsonObject, generateLlmText, getOpenAIApiKey, type LlmPrompt } from '@/lib/openai';
import { assertPublicToolAccess } from '@/lib/publicApiGuard';
import { fetchPublicHtml, type PublicHtmlFetch } from '@/lib/safePublicFetch';
import { TOOL_TEXT } from '@/lib/toolTextLimits';

const MAX_HTML_LENGTH = 50000;
const FETCH_TIMEOUT_MS = 8000;

function stripHtml(html: string): string {
  const noScript = html.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, ' ');
  const noStyle = noScript.replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, ' ');
  const text = noStyle.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return text.slice(0, 15000);
}

/** Extract meta description, og:title, og:description and title for SPAs with little body text */
function extractMetaText(html: string): string {
  const parts: string[] = [];
  const ogTitle = html.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i) || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:title["']/i);
  if (ogTitle?.[1]) parts.push(ogTitle[1].trim());
  const ogDesc = html.match(/<meta[^>]+property=["']og:description["'][^>]+content=["']([^"']+)["']/i) || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:description["']/i);
  if (ogDesc?.[1]) parts.push(ogDesc[1].trim());
  const metaDesc = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i) || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']description["']/i);
  if (metaDesc?.[1]) parts.push(metaDesc[1].trim());
  const title = html.match(/<title[^>]*>([^<]+)<\/title>/i);
  if (title?.[1]) parts.push(title[1].trim());
  return parts.filter(Boolean).join(' ').slice(0, 8000);
}

const requestSchema = z.object({
  url: z.string().max(TOOL_TEXT.url).url(),
  language: z.enum(['en', 'pt', 'fr']).optional(),
});

const responseSchema = z.object({
  industry: z.string().max(TOOL_TEXT.phrase),
  mainOffer: z.string().max(TOOL_TEXT.phrase),
});

function fetchFailureResponse(result: Exclude<PublicHtmlFetch, { ok: true }>): NextResponse {
  switch (result.reason) {
    case 'blocked':
    case 'bad_url':
      return NextResponse.json({ error: 'URL not allowed' }, { status: 400 });
    case 'timeout':
      return NextResponse.json({ error: 'Request timed out' }, { status: 408 });
    case 'too_large':
    case 'fetch_failed':
      return NextResponse.json({ error: 'Could not fetch website' }, { status: 422 });
    case 'http':
      return NextResponse.json({ error: 'Could not fetch website', status: result.status }, { status: 422 });
    default: {
      const _exhaustive: never = result;
      return _exhaustive;
    }
  }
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
      return NextResponse.json({ error: 'Invalid URL' }, { status: 400 });
    }

    const { url, language = routing.defaultLocale } = parsed.data;
    const fetched = await fetchPublicHtml(url, FETCH_TIMEOUT_MS);
    if (!fetched.ok) return fetchFailureResponse(fetched);

    const html = fetched.html.length > MAX_HTML_LENGTH ? fetched.html.slice(0, MAX_HTML_LENGTH) : fetched.html;

    let text = stripHtml(html);
    if (!text || text.length < 100) {
      const metaText = extractMetaText(html);
      if (metaText.length >= 30) {
        text = metaText;
      } else {
        return NextResponse.json(
          { error: 'Not enough content to analyse. The site may be built with JavaScript that we cannot run; try a site that shows its main text in the initial page load.' },
          { status: 422 }
        );
      }
    }

    const langInstruction =
      language === 'pt' ? 'Return industry and mainOffer in Portuguese.' : language === 'fr' ? 'Return industry and mainOffer in French.' : 'Return industry and mainOffer in English.';

    const prompt: LlmPrompt = {
      system: `You are analysing a company website to extract two short facts. Return only valid JSON, no markdown, no explanation.
${langInstruction}

Schema:
{ "industry": "one short phrase: sector or business type", "mainOffer": "one short phrase: main product or service offer" }

Return only the JSON object.`,
      user: `Website content (excerpt):
${text.slice(0, 12000)}`,
    };

    const output = await generateLlmText(prompt);
    const cleaned = extractJsonObject(output);
    let json: unknown;
    try {
      json = JSON.parse(cleaned);
    } catch (parseErr) {
      console.error('website-suggest invalid JSON', parseErr);
      return NextResponse.json({ error: 'Invalid AI response' }, { status: 502 });
    }

    const validated = responseSchema.safeParse(json);
    if (!validated.success) {
      console.error('website-suggest schema invalid', validated.error.flatten());
      return NextResponse.json({ error: 'Invalid suggestion format' }, { status: 502 });
    }

    return NextResponse.json(validated.data);
  } catch (err) {
    console.error('website-suggest error:', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
