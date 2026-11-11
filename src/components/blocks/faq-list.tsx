import Link from 'next/link'

import { JsonLd } from '@/components/seo/json-ld'
import { Section } from '@/components/ui/section'
import { SectionHeading } from '@/components/ui/section-heading'
import { getPayload } from '@/lib/payload'
import { faqSchema } from '@/lib/schema'
import type { Faq, FaqListBlock } from '@/payload-types'

import type { BlockContext } from './block-context'
import { FaqAccordion } from './faq-accordion'

async function loadFaqs(block: FaqListBlock, ctx: BlockContext): Promise<Faq[]> {
  const payload = await getPayload()
  const limit = block.limit || 100

  if (block.mode === 'manual') {
    return (block.faqs || []).filter((f): f is Faq => typeof f === 'object' && f !== null).slice(0, limit)
  }
  if (block.mode === 'all') {
    const res = await payload.find({ collection: 'faqs', sort: 'order', limit, depth: 0 })
    return res.docs
  }
  const key = block.pageKey || ctx.page?.pageKey
  if (!key) return []
  const res = await payload.find({
    collection: 'faqs',
    where: key === 'home' ? { featured: { equals: true } } : { pageKeys: { contains: key } },
    sort: 'order',
    limit,
    depth: 0,
  })
  return res.docs
}

const CATEGORY_ORDER: { value: string; label: string }[] = [
  { value: 'visas', label: 'Visas' },
  { value: 'booking', label: 'Booking and prices' },
  { value: 'air', label: 'Umrah by Air' },
  { value: 'bus', label: 'Umrah by Bus' },
  { value: 'families', label: 'Families' },
  { value: 'ladies', label: 'Ladies-only' },
  { value: 'schools', label: 'Schools' },
  { value: 'groups', label: 'Groups' },
  { value: 'assistance', label: 'Special assistance' },
  { value: 'contact', label: 'Contact' },
]

export async function FaqList({ block, ctx }: { block: FaqListBlock; ctx: BlockContext }) {
  const faqs = await loadFaqs(block, ctx)
  if (!faqs.length) return null
  const isFaqPage = ctx.page?.pageKey === 'faqs'

  // The /faqs hub groups questions under category headings; everywhere else is one flat list.
  const grouped =
    isFaqPage && block.mode === 'all'
      ? CATEGORY_ORDER.map((cat) => ({ ...cat, faqs: faqs.filter((f) => f.category === cat.value) })).filter(
          (g) => g.faqs.length > 0,
        )
      : null
  const uncategorised = grouped ? faqs.filter((f) => !f.category) : []

  return (
    <Section id="faqs">
      <JsonLd data={faqSchema(faqs)} />
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div>
          <SectionHeading eyebrow={block.eyebrow} title={block.title} intro={block.intro} divider={!block.eyebrow} />
          {block.showLinkToAll !== false && !isFaqPage && (
            <Link href="/faqs" className="btn-link mt-6">
              All questions and answers
            </Link>
          )}
        </div>
        {grouped ? (
          <div className="space-y-12">
            {grouped.map((group) => (
              <div key={group.value}>
                <h2 className="t-h3 mb-4">{group.label}</h2>
                <FaqAccordion faqs={group.faqs} openFirst={false} />
              </div>
            ))}
            {uncategorised.length > 0 && (
              <div>
                <h2 className="t-h3 mb-4">Everything else</h2>
                <FaqAccordion faqs={uncategorised} openFirst={false} />
              </div>
            )}
          </div>
        ) : (
          <FaqAccordion faqs={faqs} openFirst={!isFaqPage} />
        )}
      </div>
    </Section>
  )
}
