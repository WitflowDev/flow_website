import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { getClientIp, rateLimit } from '@/lib/publicApiGuard';
import { z } from 'zod';

const NEWSLETTER_LOCALES = ['pt', 'en', 'fr'] as const;
type NewsletterLocale = (typeof NEWSLETTER_LOCALES)[number];

const newsletterSchema = z.object({
  email: z.string().trim().email('Invalid email address').max(320),
  locale: z.enum(NEWSLETTER_LOCALES).optional(),
});

function isNewsletterLocale(value: string): value is NewsletterLocale {
  return (NEWSLETTER_LOCALES as readonly string[]).includes(value);
}

function resolveNewsletterLocale(
  explicit: NewsletterLocale | undefined,
  acceptLanguage: string | null,
): NewsletterLocale {
  if (explicit) return explicit;
  const primary = acceptLanguage?.split(',')[0]?.trim().toLowerCase() ?? '';
  const base = primary.split('-')[0] ?? '';
  if (isNewsletterLocale(base)) return base;
  return 'pt';
}

const subscribed = () =>
  NextResponse.json({ success: true, message: 'Subscribed successfully' }, { status: 200 });

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);
    const allowed = await rateLimit(`newsletter:${ip}`, { limit: 5, windowMs: 10 * 60_000 });
    if (!allowed) {
      return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
    }

    const body = await request.json();
    const validatedData = newsletterSchema.parse(body);
    const locale = resolveNewsletterLocale(
      validatedData.locale,
      request.headers.get('accept-language'),
    );

    const supabase = await createClient();

    if (!supabase) {
      return NextResponse.json({ error: 'Database not configured' }, { status: 500 });
    }

    // ignoreDuplicates keeps an existing row unchanged (no 500, no status flip, no enumeration).
    // New rows stay pending until a double opt-in flow exists. Welcome email stays off.
    const { error } = await supabase.from('newsletter_subscribers').upsert(
      {
        email: validatedData.email,
        locale,
        consent_at: new Date().toISOString(),
        status: 'pending',
        source: 'website',
      },
      { onConflict: 'email', ignoreDuplicates: true },
    );

    if (error) {
      if (error.code === '23505') return subscribed();
      console.error('Supabase newsletter error:', error.code);
      return NextResponse.json({ error: 'Failed to subscribe' }, { status: 500 });
    }

    return subscribed();
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.errors },
        { status: 400 }
      );
    }

    if (error instanceof SyntaxError) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }

    console.error('Newsletter subscription error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
