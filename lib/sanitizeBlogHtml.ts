import sanitizeHtml from 'sanitize-html';

const LANGUAGE_CLASS = /^language-[a-z0-9_+-]+$/i;

/** CMS video embeds. Hostnames are matched exactly; other iframes are dropped. */
const EMBED_IFRAME_HOSTS = ['www.youtube.com', 'www.youtube-nocookie.com', 'player.vimeo.com'];

const OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: [
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'p',
    'br',
    'hr',
    'blockquote',
    'ul',
    'ol',
    'li',
    'a',
    'img',
    'figure',
    'figcaption',
    'table',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td',
    'caption',
    'pre',
    'code',
    'strong',
    'em',
    'b',
    'i',
    'u',
    's',
    'del',
    'ins',
    'sub',
    'sup',
    'span',
    'mark',
    'iframe',
  ],
  allowedAttributes: {
    a: ['href', 'name', 'target', 'rel', 'title'],
    img: ['src', 'alt', 'title', 'width', 'height'],
    th: ['colspan', 'rowspan', 'scope'],
    td: ['colspan', 'rowspan'],
    code: ['class'],
    pre: ['class'],
    iframe: ['src', 'title', 'width', 'height', 'allow', 'allowfullscreen', 'loading', 'referrerpolicy'],
  },
  allowedClasses: {
    code: [LANGUAGE_CLASS],
    pre: [LANGUAGE_CLASS],
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: ['http', 'https'],
    iframe: ['https'],
  },
  allowedIframeHostnames: EMBED_IFRAME_HOSTS,
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  exclusiveFilter: (frame) => {
    if (frame.tag !== 'iframe') return false;
    const src = frame.attribs.src;
    if (!src) return true;
    try {
      const url = new URL(src);
      return url.protocol !== 'https:' || !EMBED_IFRAME_HOSTS.includes(url.hostname);
    } catch {
      return true;
    }
  },
  transformTags: {
    a: (_tagName, attribs) => {
      const next: sanitizeHtml.Attributes = {};
      if (attribs.href) next.href = attribs.href;
      if (attribs.name) next.name = attribs.name;
      if (attribs.title) next.title = attribs.title;
      if (attribs.target === '_blank' || attribs.target === '_self') {
        next.target = attribs.target;
      }
      next.rel = 'noopener noreferrer nofollow';
      return { tagName: 'a', attribs: next };
    },
    iframe: (_tagName, attribs) => {
      const next: sanitizeHtml.Attributes = {};
      if (attribs.src) next.src = attribs.src;
      if (attribs.title) next.title = attribs.title;
      if (attribs.width) next.width = attribs.width;
      if (attribs.height) next.height = attribs.height;
      if (attribs.allow) next.allow = attribs.allow;
      if (attribs.loading === 'lazy' || attribs.loading === 'eager') next.loading = attribs.loading;
      next.allowfullscreen = 'true';
      next.referrerpolicy = 'strict-origin-when-cross-origin';
      return { tagName: 'iframe', attribs: next };
    },
  },
};

/** Allowlisted article HTML. Drops scripts, event handlers, and unsafe URLs. */
export function sanitizeBlogHtml(html: string): string {
  if (!html) return '';
  return sanitizeHtml(html, OPTIONS);
}
