import type { MetadataRoute } from 'next'

import { getPayload } from '@/lib/payload'

export const dynamic = 'force-dynamic'

function priorityFor(slug: string): number {
  if (slug === 'home') return 1
  if (slug.startsWith('packages/')) return 0.9
  if (slug.startsWith('services/')) return 0.8
  if (slug === 'privacy-policy' || slug === 'terms-of-service') return 0.2
  return 0.7
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  const payload = await getPayload()

  const [pages, posts] = await Promise.all([
    payload.find({ collection: 'pages', limit: 200, depth: 0 }),
    payload.find({ collection: 'posts', limit: 500, depth: 0 }),
  ])

  return [
    ...pages.docs.map((page) => ({
      url: page.slug === 'home' ? siteUrl : `${siteUrl}/${page.slug}`,
      lastModified: new Date(page.updatedAt),
      changeFrequency: (page.slug.startsWith('packages/') ? 'weekly' : 'monthly') as 'weekly' | 'monthly',
      priority: priorityFor(page.slug),
    })),
    { url: `${siteUrl}/insights`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.7 },
    ...posts.docs.map((post) => ({
      url: `${siteUrl}/insights/${post.slug}`,
      lastModified: new Date(post.updatedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ]
}
