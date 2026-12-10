/** Host that production metadata already publishes and that should answer without a redirect. */
export const CANONICAL_HOST = 'flowproductions.pt';
export const CANONICAL_ORIGIN = `https://${CANONICAL_HOST}`;

/**
 * Production origin used by canonical, hreflang, sitemap and metadataBase.
 * `www` is folded onto the apex so a `NEXT_PUBLIC_SITE_URL` with www cannot
 * disagree with the host the app redirects to.
 */
export function canonicalOrigin(raw: string): string {
  const trimmed = raw.trim().replace(/\/+$/, '');
  try {
    const url = new URL(trimmed);
    if (url.hostname.toLowerCase() === `www.${CANONICAL_HOST}`) {
      url.hostname = CANONICAL_HOST;
      url.protocol = 'https:';
    }
    return url.origin;
  } catch {
    return trimmed;
  }
}
