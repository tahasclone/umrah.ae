import Image from 'next/image'
import Link from 'next/link'

import { Reveal } from '@/components/motion/reveal'
import { Section } from '@/components/ui/section'
import { SectionHeading } from '@/components/ui/section-heading'
import { mediaAlt, mediaUrl } from '@/lib/media'
import { getPayload } from '@/lib/payload'
import type { InsightsTeaserBlock } from '@/payload-types'

export async function InsightsTeaser({ block }: { block: InsightsTeaserBlock }) {
  const payload = await getPayload()
  const res = await payload.find({
    collection: 'posts',
    sort: '-publishedAt',
    limit: block.limit || 3,
    depth: 1,
    where: {
      and: [
        { or: [{ publishedAt: { exists: false } }, { publishedAt: { less_than_equal: new Date().toISOString() } }] },
        ...(block.section ? [{ section: { equals: block.section } }] : []),
      ],
    },
  })
  const posts = res.docs
  if (!posts.length) return null
  const [lead, ...rest] = posts

  const leadImage = mediaUrl(lead.featuredImage)

  return (
    <Section>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <SectionHeading eyebrow={block.eyebrow} title={block.title} intro={block.intro} divider={!block.eyebrow} />
        <Link href="/insights" className="btn-link shrink-0">
          All insights
        </Link>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[3fr_2fr]">
        <Reveal as="article">
          <Link href={`/insights/${lead.slug}`} className="group block">
            {leadImage && (
              <div className="relative aspect-video overflow-hidden rounded-lg">
                <Image
                  src={leadImage}
                  alt={mediaAlt(lead.featuredImage, lead.title)}
                  fill
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-cover transition-transform duration-[var(--duration-slow)] group-hover:scale-[1.03]"
                />
              </div>
            )}
            <h3 className="t-h3 mt-5 transition-colors group-hover:text-copper">{lead.title}</h3>
            {lead.excerpt && <p className="t-body mt-2 max-w-prose">{lead.excerpt}</p>}
          </Link>
        </Reveal>

        <div className="flex flex-col divide-y divide-line">
          {rest.map((post, index) => (
            <Reveal key={post.id} delay={0.08 + index * 0.06} as="article" className="py-5 first:pt-0 last:pb-0">
              <Link href={`/insights/${post.slug}`} className="group block">
                <p className="t-small text-muted">
                  {post.readingMinutes ? `${post.readingMinutes} min read` : ''}
                </p>
                <h3 className="t-h3 mt-1 text-lg transition-colors group-hover:text-copper md:text-xl">{post.title}</h3>
                {post.excerpt && <p className="t-small mt-2 text-body">{post.excerpt}</p>}
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
