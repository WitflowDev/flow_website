import { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/seo';

const AI_CRAWLERS = [
  'GPTBot',
  'ChatGPT-User',
  'OAI-SearchBot',
  'Google-Extended',
  'PerplexityBot',
  'ClaudeBot',
  'Applebot-Extended',
  'Amazonbot',
  'anthropic-ai',
  'cohere-ai',
  'CCBot',
] as const;

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
      ...AI_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: '/',
        disallow: ['/api/'],
      })),
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
