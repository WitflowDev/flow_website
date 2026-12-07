import sanitizeHtml from 'sanitize-html';

const LANGUAGE_CLASS = /^language-[a-z0-9_+-]+$/i;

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
  ],
  allowedAttributes: {
    a: ['href', 'name', 'target', 'rel', 'title'],
    img: ['src', 'alt', 'title', 'width', 'height'],
    th: ['colspan', 'rowspan', 'scope'],
    td: ['colspan', 'rowspan'],
    code: ['class'],
    pre: ['class'],
  },
  allowedClasses: {
    code: [LANGUAGE_CLASS],
    pre: [LANGUAGE_CLASS],
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: ['http', 'https'],
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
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
  },
};

/** Allowlisted article HTML. Drops scripts, event handlers, and unsafe URLs. */
export function sanitizeBlogHtml(html: string): string {
  if (!html) return '';
  return sanitizeHtml(html, OPTIONS);
}
