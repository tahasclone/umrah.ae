import { Reveal } from '@/components/motion/reveal'
import { Section } from '@/components/ui/section'
import { WhatsAppLink } from '@/components/whatsapp/whatsapp-link'
import { getPayload } from '@/lib/payload'
import { resolvePrefill } from '@/lib/whatsapp'
import type { TestimonialsBlock } from '@/payload-types'

import type { BlockContext } from './block-context'

const SOURCE_LABEL: Record<string, string> = {
  google: 'Google review',
  whatsapp: 'via WhatsApp',
  email: 'via email',
  inperson: 'in person',
}
const TRIP_LABEL: Record<string, string> = {
  air: 'Umrah by Air',
  road: 'Umrah by Road',
  family: 'Family Umrah',
  ladies: 'Ladies-only group',
  school: 'School programme',
}

export async function Testimonials({ block, ctx }: { block: TestimonialsBlock; ctx: BlockContext }) {
  const payload = await getPayload()
  const result = await payload.find({
    collection: 'testimonials',
    where: { approved: { equals: true } },
    sort: '-date',
    limit: block.limit || 4,
    depth: 0,
  })
  const items = result.docs
  const emptyPrefill = resolvePrefill(
    block.emptyWhatsapp?.prefill,
    'Hello, could you share a reference from a recent traveller before I book?',
  )

  if (!items.length) {
    // Honest empty state: no stars, no fake quotes, no grey boxes.
    return (
      <Section tone="sunken">
        <Reveal className="max-w-2xl">
          <div className="divider-copper mb-5" aria-hidden />
          <h2 className="t-h3">{block.emptyHeadline || 'We are a young company. Reviews will appear here as pilgrims return.'}</h2>
          <p className="t-body mt-4">
            {block.emptyText ||
              'Until then, ask us for references on WhatsApp and we will put you in touch with families who have travelled with us.'}
          </p>
          <WhatsAppLink location="testimonials" text={emptyPrefill} className="btn-link mt-6" iconSize={18}>
            {block.emptyWhatsapp?.label || 'Ask for a reference'}
          </WhatsAppLink>
        </Reveal>
      </Section>
    )
  }

  return (
    <Section tone="sunken">
      <div className="divider-copper mb-5" aria-hidden />
      {block.title && <h2 className="t-h2">{block.title}</h2>}
      <ul className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 md:grid md:grid-cols-2 md:overflow-visible">
        {items.map((t, index) => (
          <Reveal
            key={t.id}
            delay={index * 0.06}
            as="li"
            className="min-w-[85%] snap-start rounded-lg border border-line bg-surface-raised p-6 md:min-w-0"
          >
            <blockquote className="t-body text-ink">“{t.text}”</blockquote>
            <footer className="mt-5 font-sans text-sm">
              <span className="font-medium text-ink">{t.name}</span>
              {t.emirate && <span className="text-muted">, {t.emirate}</span>}
              <span className="mt-0.5 block text-muted">
                {[t.tripKind ? TRIP_LABEL[t.tripKind] : null, t.source ? SOURCE_LABEL[t.source] : null].filter(Boolean).join(' · ')}
              </span>
            </footer>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
