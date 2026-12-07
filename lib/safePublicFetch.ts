import { lookup } from 'node:dns/promises';
import { isIP } from 'node:net';

const MAX_REDIRECTS = 3;
const MAX_BYTES = 200 * 1024;

export type PublicHtmlFetch =
  | { ok: true; html: string }
  | { ok: false; reason: 'blocked' | 'bad_url' | 'timeout' | 'too_large' | 'fetch_failed' }
  | { ok: false; reason: 'http'; status: number };

type PinnedAddress = { address: string; family: 4 | 6 };

type UndiciAgent = {
  close: () => Promise<void>;
};

type UndiciModule = {
  fetch: (input: string, init: Record<string, unknown>) => Promise<Response>;
  Agent: new (opts: { connect: Record<string, unknown> }) => UndiciAgent;
};

function isTimeout(err: unknown): boolean {
  return err instanceof Error && (err.name === 'TimeoutError' || err.name === 'AbortError');
}

function ipv4ToInt(ip: string): number | null {
  const parts = ip.split('.');
  if (parts.length !== 4) return null;
  let value = 0;
  for (const part of parts) {
    if (!/^\d{1,3}$/.test(part)) return null;
    const octet = Number(part);
    if (octet > 255) return null;
    value = (value * 256 + octet) >>> 0;
  }
  return value;
}

function inCidr(ip: number, base: string, bits: number): boolean {
  const start = ipv4ToInt(base);
  if (start == null) return true;
  const mask = bits === 0 ? 0 : (0xffffffff << (32 - bits)) >>> 0;
  return (ip & mask) === (start & mask);
}

export function isBlockedIpv4(ip: string): boolean {
  const value = ipv4ToInt(ip);
  if (value == null) return true;
  return (
    inCidr(value, '0.0.0.0', 8) ||
    inCidr(value, '10.0.0.0', 8) ||
    inCidr(value, '100.64.0.0', 10) ||
    inCidr(value, '127.0.0.0', 8) ||
    inCidr(value, '169.254.0.0', 16) ||
    inCidr(value, '172.16.0.0', 12) ||
    inCidr(value, '192.0.0.0', 24) ||
    inCidr(value, '192.0.2.0', 24) ||
    inCidr(value, '192.168.0.0', 16) ||
    inCidr(value, '198.18.0.0', 15) ||
    inCidr(value, '198.51.100.0', 24) ||
    inCidr(value, '203.0.113.0', 24) ||
    inCidr(value, '224.0.0.0', 4) ||
    inCidr(value, '240.0.0.0', 4)
  );
}

function expandIpv6(ip: string): number[] | null {
  const lower = ip.toLowerCase();
  if (lower.includes('.')) return null;
  const pieces = lower.split('::');
  if (pieces.length > 2) return null;
  const head = pieces[0] ? pieces[0].split(':') : [];
  const tail = pieces.length === 2 ? (pieces[1] ? pieces[1].split(':') : []) : [];
  if (pieces.length === 1 && head.length !== 8) return null;
  const missing = 8 - head.length - tail.length;
  if (missing < 0) return null;
  if (pieces.length === 2 && missing < 1) return null;
  const full = [...head, ...Array(missing).fill('0'), ...tail];
  if (full.length !== 8) return null;
  const nums: number[] = [];
  for (const part of full) {
    if (!/^[0-9a-f]{1,4}$/.test(part)) return null;
    nums.push(parseInt(part, 16));
  }
  return nums;
}

function mappedIpv4(hextets: number[]): string | null {
  const isMapped =
    hextets[0] === 0 &&
    hextets[1] === 0 &&
    hextets[2] === 0 &&
    hextets[3] === 0 &&
    hextets[4] === 0 &&
    hextets[5] === 0xffff;
  if (!isMapped) return null;
  return `${(hextets[6] >> 8) & 255}.${hextets[6] & 255}.${(hextets[7] >> 8) & 255}.${hextets[7] & 255}`;
}

export function isBlockedIpv6(ip: string): boolean {
  const zoneStripped = ip.split('%')[0];
  const lower = zoneStripped.toLowerCase();
  if (lower.startsWith('::ffff:')) {
    const mapped = lower.slice('::ffff:'.length);
    if (isIP(mapped) === 4) return isBlockedIpv4(mapped);
  }
  const hextets = expandIpv6(lower);
  if (!hextets) return true;
  const embedded = mappedIpv4(hextets);
  if (embedded) return isBlockedIpv4(embedded);
  const first = hextets[0];
  if (hextets.every((part) => part === 0)) return true;
  if (hextets.slice(0, 7).every((part) => part === 0) && hextets[7] === 1) return true;
  if ((first & 0xfe00) === 0xfc00) return true;
  if ((first & 0xffc0) === 0xfe80) return true;
  if ((first & 0xffc0) === 0xfec0) return true;
  if ((first & 0xff00) === 0xff00) return true;
  return false;
}

export function isBlockedIp(ip: string): boolean {
  const version = isIP(ip);
  if (version === 4) return isBlockedIpv4(ip);
  if (version === 6) return isBlockedIpv6(ip);
  return true;
}

function isBlockedHostname(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/\.$/, '');
  if (!host || host.length > 253) return true;
  if (
    host === 'localhost' ||
    host.endsWith('.localhost') ||
    host.endsWith('.local') ||
    host.endsWith('.internal')
  ) {
    return true;
  }
  if (host === 'metadata.google.internal' || host === 'metadata.google.com') return true;
  if (/^\d+$/.test(host) || /^0x[0-9a-f]+$/i.test(host)) return true;
  return false;
}

function parseHttpUrl(raw: string): URL | null {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
  if (url.username || url.password) return null;
  if (!url.hostname) return null;
  return url;
}

async function resolvePinned(hostname: string): Promise<PinnedAddress | 'blocked' | 'lookup_failed'> {
  const host = hostname.startsWith('[') && hostname.endsWith(']') ? hostname.slice(1, -1) : hostname;
  if (isBlockedHostname(host)) return 'blocked';
  const literal = isIP(host);
  if (literal === 4 || literal === 6) {
    return isBlockedIp(host) ? 'blocked' : { address: host, family: literal };
  }

  let records: Array<{ address: string; family: number }>;
  try {
    records = await lookup(host, { all: true, verbatim: true });
  } catch (err) {
    console.error('website fetch DNS lookup failed', host, err instanceof Error ? err.name : 'error');
    return 'lookup_failed';
  }

  if (records.length === 0) return 'lookup_failed';
  if (records.some((record) => isBlockedIp(record.address))) {
    console.error('website fetch blocked address', host);
    return 'blocked';
  }

  const first = records[0];
  if (first.family !== 4 && first.family !== 6) return 'blocked';
  return { address: first.address, family: first.family };
}

async function readLimited(response: Response, maxBytes: number): Promise<string | 'too_large'> {
  const declared = Number(response.headers.get('content-length'));
  if (Number.isFinite(declared) && declared > maxBytes) {
    await response.body?.cancel();
    return 'too_large';
  }

  const reader = response.body?.getReader();
  if (!reader) return '';

  const chunks: Uint8Array[] = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (!value) continue;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel();
      return 'too_large';
    }
    chunks.push(value);
  }

  return Buffer.concat(chunks).toString('utf8');
}

function isRedirect(status: number): boolean {
  return status === 301 || status === 302 || status === 303 || status === 307 || status === 308;
}

/**
 * Fetches public http(s) HTML with DNS checks, pinned connections, manual redirects, and a hard byte cap.
 */
export async function fetchPublicHtml(rawUrl: string, timeoutMs: number): Promise<PublicHtmlFetch> {
  let current = parseHttpUrl(rawUrl);
  if (!current) return { ok: false, reason: 'bad_url' };

  const signal = AbortSignal.timeout(timeoutMs);
  let undici: UndiciModule;
  try {
    undici = (await import('undici')) as unknown as UndiciModule;
  } catch (err) {
    console.error('website fetch undici unavailable', err instanceof Error ? err.message : 'error');
    return { ok: false, reason: 'fetch_failed' };
  }

  for (let redirectCount = 0; ; redirectCount += 1) {
    const pinned = await resolvePinned(current.hostname);
    if (pinned === 'blocked') return { ok: false, reason: 'blocked' };
    if (pinned === 'lookup_failed') return { ok: false, reason: 'fetch_failed' };

    const agent = new undici.Agent({
      connect: {
        lookup: (_hostname: string, options: unknown, callback?: (err: Error | null, address: string | Array<{ address: string; family: number }>, family?: number) => void) => {
          const done = typeof options === 'function'
            ? (options as (err: Error | null, address: string | Array<{ address: string; family: number }>, family?: number) => void)
            : callback;
          if (!done) return;
          const all = typeof options === 'object' && options !== null && 'all' in options && Boolean((options as { all?: boolean }).all);
          if (all) {
            done(null, [{ address: pinned.address, family: pinned.family }]);
            return;
          }
          done(null, pinned.address, pinned.family);
        },
      },
    });

    try {
      const response = await undici.fetch(current.toString(), {
        method: 'GET',
        redirect: 'manual',
        signal,
        cache: 'no-store',
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; FlowDiagnostic/1.0; +https://flowproductions.pt)',
          Accept: 'text/html,application/xhtml+xml',
        },
        dispatcher: agent,
      });

      if (isRedirect(response.status)) {
        const location = response.headers.get('location');
        await response.body?.cancel();
        if (redirectCount >= MAX_REDIRECTS || !location) {
          return { ok: false, reason: 'fetch_failed' };
        }
        const nextUrl = (() => {
          try {
            return new URL(location, current).toString();
          } catch {
            return null;
          }
        })();
        if (!nextUrl) return { ok: false, reason: 'bad_url' };
        const next = parseHttpUrl(nextUrl);
        if (!next) return { ok: false, reason: 'bad_url' };
        current = next;
        continue;
      }

      if (!response.ok) {
        await response.body?.cancel();
        return { ok: false, reason: 'http', status: response.status };
      }

      const html = await readLimited(response, MAX_BYTES);
      if (html === 'too_large') return { ok: false, reason: 'too_large' };
      return { ok: true, html };
    } catch (err) {
      if (isTimeout(err) || signal.aborted) return { ok: false, reason: 'timeout' };
      console.error('website fetch failed', current.hostname, err instanceof Error ? err.message : 'error');
      return { ok: false, reason: 'fetch_failed' };
    } finally {
      await agent.close().catch(() => undefined);
    }
  }
}
