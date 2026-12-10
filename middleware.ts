import createMiddleware from 'next-intl/middleware';
import { NextRequest, NextResponse } from 'next/server';
import { routing } from './i18n/routing';
import { CANONICAL_HOST } from './lib/canonicalHost';

const handleI18n = createMiddleware(routing);

function requestHostname(request: NextRequest): string {
  return (request.headers.get('host') ?? '').split(':')[0].toLowerCase();
}

/**
 * `www` and the unprefixed root both answer today. Send them to the apex
 * locale URL with a permanent redirect so the document URL matches canonical.
 */
function permanentCanonicalRedirect(request: NextRequest): NextResponse | null {
  const hostname = requestHostname(request);
  const isRoot = request.nextUrl.pathname === '/';
  const isWww = hostname === `www.${CANONICAL_HOST}`;
  const isApex = hostname === CANONICAL_HOST;

  if (!isWww && !isRoot) return null;

  const url = request.nextUrl.clone();
  if (isWww || isApex) {
    url.protocol = 'https:';
    url.hostname = CANONICAL_HOST;
    url.port = '';
  }
  if (isRoot) {
    url.pathname = `/${routing.defaultLocale}`;
  }

  return NextResponse.redirect(url, 308);
}

export default function middleware(request: NextRequest) {
  const redirect = permanentCanonicalRedirect(request);
  if (redirect) return redirect;
  return handleI18n(request);
}

export const config = {
  matcher: [
    '/',
    '/(pt|en|fr)/:path*',
    '/((?!_next|_vercel|api|opengraph-image|.*\\..*).*)',
  ],
};
