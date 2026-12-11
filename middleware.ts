import createMiddleware from 'next-intl/middleware';
import { NextRequest, NextResponse } from 'next/server';
import { routing } from './i18n/routing';
import { CANONICAL_HOST } from './lib/canonicalHost';

const handleI18n = createMiddleware(routing);

function requestHostname(request: NextRequest): string {
  return (request.headers.get('host') ?? '').split(':')[0].toLowerCase();
}

/**
 * App Router flight requests. Next.js removes `RSC`, `Next-Router-State-Tree`
 * and `?_rsc` before user middleware, so those cannot be checked here.
 * Browser fetches still send `Sec-Fetch-Dest: empty`. Safari drops the flight
 * headers when it follows a redirect, then receives HTML and renders the
 * locale error boundary. Document navigations (`Sec-Fetch-Dest: document`)
 * keep the 308.
 */
function isRscRequest(request: NextRequest): boolean {
  const headers = request.headers;
  const dest = headers.get('sec-fetch-dest');
  const mode = headers.get('sec-fetch-mode');
  if (dest === 'empty' || mode === 'cors' || mode === 'no-cors') return true;
  if (headers.has('next-url')) return true;
  return (headers.get('accept') ?? '').includes('text/x-component');
}

/**
 * `www` and the unprefixed root both answer today. Send document navigations
 * to the apex locale URL with a permanent redirect so the address bar matches
 * canonical. Flight requests are rewritten instead; a 308 here breaks Safari.
 */
function canonicalResponse(request: NextRequest, rsc: boolean): NextResponse | null {
  const hostname = requestHostname(request);
  const isRoot = request.nextUrl.pathname === '/';
  const isWww = hostname === `www.${CANONICAL_HOST}`;
  const isApex = hostname === CANONICAL_HOST;

  if (!isWww && !isRoot) return null;
  if (rsc && !isRoot) return null;

  const url = request.nextUrl.clone();
  if (!rsc && (isWww || isApex)) {
    url.protocol = 'https:';
    url.hostname = CANONICAL_HOST;
    url.port = '';
  }
  if (isRoot) {
    url.pathname = `/${routing.defaultLocale}`;
  }

  if (rsc) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('X-NEXT-INTL-LOCALE', routing.defaultLocale);
    return NextResponse.rewrite(url, { request: { headers: requestHeaders } });
  }

  return NextResponse.redirect(url, 308);
}

export default function middleware(request: NextRequest) {
  const rsc = isRscRequest(request);
  const canonical = canonicalResponse(request, rsc);
  if (canonical) return canonical;
  return handleI18n(request);
}

export const config = {
  matcher: [
    '/',
    '/(pt|en|fr)/:path*',
    '/((?!_next|_vercel|api|opengraph-image|.*\\..*).*)',
  ],
};
