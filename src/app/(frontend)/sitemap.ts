import type { MetadataRoute } from 'next'

import { getPayload } from '@/lib/payload'
import { SITE_URL } from '@/lib/site-url'

export const dynamic = 'force-dynamic'

function priorityFor(slug: string): number {
  if (slug === 'home') return 1
  if (slug.startsWith('packages/')) return 0.9
  if (slug.startsWith('services/')) return 0.8
  if (slug === 'privacy-policy' || slug === 'terms-of-service') return 0.2
  return 0.7
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = SITE_URL
  const payload = await getPayload()

  const now = new Date().toISOString()
  const [pages, posts, authors] = await Promise.all([
    payload.find({ collection: 'pages', limit: 200, depth: 0 }),
    payload.find({
      collection: 'posts',
      // Scheduled articles join the sitemap only once live
      where: { or: [{ publishedAt: { exists: false } }, { publishedAt: { less_than_equal: now } }] },
      limit: 500,
      depth: 0,
    }),
    payload.find({ collection: 'authors', limit: 100, depth: 0 }),
  ])

  return [
    ...pages.docs.map((page) => ({
      url: page.slug === 'home' ? siteUrl : `${siteUrl}/${page.slug}`,
      lastModified: new Date(page.updatedAt),
      changeFrequency: (page.slug.startsWith('packages/') ? 'weekly' : 'monthly') as 'weekly' | 'monthly',
      priority: priorityFor(page.slug),
    })),
    { url: `${siteUrl}/insights`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.7 },
    ...['planning', 'madinah', 'makkah', 'beyond'].map((section) => ({
      url: `${siteUrl}/insights/${section}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
    ...authors.docs.map((author) => ({
      url: `${siteUrl}/insights/authors/${author.slug}`,
      lastModified: new Date(author.updatedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.3,
    })),
    ...posts.docs.map((post) => ({
      url: `${siteUrl}/insights/${post.slug}`,
      lastModified: new Date(post.updatedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ]
}
