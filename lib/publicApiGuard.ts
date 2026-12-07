import { NextRequest, NextResponse } from 'next/server';

type RateEntry = { count: number; resetAt: number };

/** Best-effort in-memory limiter used when a shared store is not configured. */
const hits = new Map<string, RateEntry>();

const HONEYPOT_KEYS = ['honeypot', '_hp'] as const;
const TURNSTILE_TOKEN_KEY = 'turnstileToken';
const MAX_BODY_CHARS = 65_536;
const SHARED_STORE_TIMEOUT_MS = 2_000;

const RATE_LIMIT_SCRIPT = `
local current = redis.call('INCR', KEYS[1])
if current == 1 then
  redis.call('PEXPIRE', KEYS[1], ARGV[1])
end
return current
`.trim();

type SharedStoreMode = 'off' | 'on' | 'misconfigured';

function sharedStoreMode(): SharedStoreMode {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!url && !token) return 'off';
  if (!url || !token) return 'misconfigured';
  return 'on';
}

function turnstileSecret(): string | null {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  return secret || null;
}

export function getClientIp(request: NextRequest): string {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown'
  );
}

function sweepMemory(now: number) {
  if (hits.size < 5_000) return;
  for (const [key, entry] of hits) {
    if (now >= entry.resetAt) hits.delete(key);
  }
}

function rateLimitMemory(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  sweepMemory(now);
  const entry = hits.get(key);
  if (!entry || now >= entry.resetAt) {
    hits.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= limit) return false;
  entry.count += 1;
  return true;
}

function sharedKey(key: string): string {
  const safe = key.replace(/[^\w:./|-]/g, '_').slice(0, 200);
  return `flow:rl:${safe}`;
}

async function rateLimitShared(key: string, limit: number, windowMs: number): Promise<boolean> {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim().replace(/\/$/, '');
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!url || !token) return false;

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(['EVAL', RATE_LIMIT_SCRIPT, '1', sharedKey(key), String(windowMs)]),
    signal: AbortSignal.timeout(SHARED_STORE_TIMEOUT_MS),
  });

  if (!res.ok) {
    console.error('Shared rate limit store returned', res.status);
    return false;
  }

  const data = (await res.json()) as { result?: unknown; error?: unknown };
  if (data.error) {
    console.error('Shared rate limit store error');
    return false;
  }
  const count = Number(data.result);
  if (!Number.isFinite(count)) {
    console.error('Shared rate limit store returned a non-numeric count');
    return false;
  }
  return count <= limit;
}

/**
 * Allows the request when it is under the limit.
 * Uses Upstash Redis when both env vars are set. A configured store that errors fails closed.
 * With no store configured, falls back to the per-instance memory limiter.
 */
export async function rateLimit(
  key: string,
  { limit = 10, windowMs = 60_000 }: { limit?: number; windowMs?: number } = {},
): Promise<boolean> {
  const mode = sharedStoreMode();
  if (mode === 'misconfigured') {
    console.error('Rate limit store is misconfigured; using in-memory fallback');
    return rateLimitMemory(key, limit, windowMs);
  }
  if (mode === 'on') {
    try {
      return await rateLimitShared(key, limit, windowMs);
    } catch (err) {
      console.error('Shared rate limit store unavailable; denying request', err instanceof Error ? err.name : 'error');
      return false;
    }
  }
  return rateLimitMemory(key, limit, windowMs);
}

function allowedOrigins(): Set<string> {
  const origins = new Set<string>([
    'https://flowproductions.pt',
    'https://www.flowproductions.pt',
  ]);

  const site = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '');
  if (site) {
    try {
      origins.add(new URL(site).origin);
    } catch {
      origins.add(site);
    }
  }

  if (process.env.NODE_ENV === 'development') {
    origins.add('http://localhost:3000');
    origins.add('http://127.0.0.1:3000');
  }

  return origins;
}

function requestOrigin(request: NextRequest): string | null {
  const origin = request.headers.get('origin')?.replace(/\/$/, '');
  if (origin) return origin;

  const referer = request.headers.get('referer');
  if (!referer) return null;
  try {
    return new URL(referer).origin;
  } catch {
    return null;
  }
}

type BodyRead = { ok: true; value: unknown } | { ok: false; reason: 'too_large' };

async function readJsonBody(request: NextRequest): Promise<BodyRead> {
  const declared = Number(request.headers.get('content-length'));
  if (Number.isFinite(declared) && declared > MAX_BODY_CHARS) {
    return { ok: false, reason: 'too_large' };
  }

  try {
    const text = await request.clone().text();
    if (text.length > MAX_BODY_CHARS) return { ok: false, reason: 'too_large' };
    if (!text.trim()) return { ok: true, value: null };
    return { ok: true, value: JSON.parse(text) as unknown };
  } catch {
    return { ok: true, value: null };
  }
}

function honeypotTripped(body: unknown): boolean {
  if (!body || typeof body !== 'object') return false;
  const record = body as Record<string, unknown>;
  return HONEYPOT_KEYS.some((key) => {
    if (!(key in record)) return false;
    const value = record[key];
    if (typeof value === 'string') return value.trim().length > 0;
    return value != null && value !== false;
  });
}

function turnstileToken(body: unknown): string | null {
  if (!body || typeof body !== 'object') return null;
  const value = (body as Record<string, unknown>)[TURNSTILE_TOKEN_KEY];
  if (typeof value !== 'string') return null;
  const token = value.trim();
  if (!token || token.length > 2048) return null;
  return token;
}

async function verifyTurnstile(request: NextRequest, body: unknown, ip: string): Promise<NextResponse | null> {
  const secret = turnstileSecret();
  if (!secret) return null;

  const token = turnstileToken(body);
  if (!token) {
    console.error('Turnstile token missing', request.nextUrl.pathname);
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const form = new URLSearchParams();
  form.set('secret', secret);
  form.set('response', token);
  if (ip !== 'unknown') form.set('remoteip', ip);

  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: form,
      signal: AbortSignal.timeout(5_000),
    });
    if (!res.ok) {
      console.error('Turnstile verification HTTP', res.status);
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }
    const data = (await res.json()) as { success?: boolean };
    if (!data.success) {
      console.error('Turnstile verification rejected', request.nextUrl.pathname);
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }
  } catch (err) {
    console.error('Turnstile verification failed', err instanceof Error ? err.name : 'error');
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  return null;
}

/**
 * Guards public Martech tool APIs: same-site Origin/Referer, shared or in-memory rate limit,
 * honeypot, and optional Cloudflare Turnstile when TURNSTILE_SECRET_KEY is set.
 * Returns a NextResponse to send immediately, or null if the request may proceed.
 */
export async function assertPublicToolAccess(request: NextRequest): Promise<NextResponse | null> {
  const origin = requestOrigin(request);
  if (!origin || !allowedOrigins().has(origin)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const ip = getClientIp(request);
  const bucket = `${ip}:${request.nextUrl.pathname}`;
  const allowed = await rateLimit(bucket, { limit: 8, windowMs: 60_000 });
  if (!allowed) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
  }

  const body = await readJsonBody(request);
  if (!body.ok) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 413 });
  }

  if (honeypotTripped(body.value)) {
    console.error('Public tool honeypot rejected', request.nextUrl.pathname);
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  return verifyTurnstile(request, body.value, ip);
}
