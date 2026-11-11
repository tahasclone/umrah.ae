import type { Where } from 'payload'

import { getPayload } from '@/lib/payload'
import type { Post } from '@/payload-types'

export const SECTIONS = ['planning', 'madinah', 'makkah', 'beyond'] as const
export type SectionKey = (typeof SECTIONS)[number]

export const SECTION_LABEL: Record<SectionKey, string> = {
  planning: 'Planning',
  madinah: 'Madinah',
  makkah: 'Makkah',
  beyond: 'Beyond the Holy Cities',
}

export const SECTION_TITLE: Record<SectionKey, string> = {
  planning: 'Planning your Umrah',
  madinah: 'Madinah',
  makkah: 'Makkah',
  beyond: 'Beyond the Holy Cities',
}

export function isSectionKey(value: string): value is SectionKey {
  return (SECTIONS as readonly string[]).includes(value)
}

/** Scheduled publishing without a job runner: a future publishedAt hides the article until its date. */
export const publishedWhere: Where = {
  or: [{ publishedAt: { exists: false } }, { publishedAt: { less_than_equal: new Date().toISOString() } }],
}

/** All live articles in a section, in the hand-set visiting order. */
export async function postsInSection(section: SectionKey, limit = 100): Promise<Post[]> {
  const payload = await getPayload()
  const res = await payload.find({
    collection: 'posts',
    where: { and: [{ section: { equals: section } }, publishedWhere] },
    sort: 'sortOrder',
    limit,
    depth: 1,
  })
  return res.docs
}

export function articlePrefill(post: Pick<Post, 'title' | 'slug' | 'whatsappPrefill'>): string {
  return (
    post.whatsappPrefill ||
    `Hello, I was reading your guide to ${post.title} and would like to ask about Umrah. Ref: Insights-${post.slug}`
  )
}
