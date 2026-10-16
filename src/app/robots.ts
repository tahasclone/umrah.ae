import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site-url'

// Every major search and AI crawler is explicitly allowed.
const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'anthropic-ai',
  'PerplexityBot',
  'Google-Extended',
  'Googlebot',
  'Bingbot',
  'Applebot-Extended',
]

export default function robots(): MetadataRoute.Robots {
  const siteUrl = SITE_URL
  const disallow = ['/admin', '/api']

  return {
    rules: [
      { userAgent: '*', allow: '/', disallow },
      ...AI_CRAWLERS.map((userAgent) => ({ userAgent, allow: '/', disallow })),
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  }
}
