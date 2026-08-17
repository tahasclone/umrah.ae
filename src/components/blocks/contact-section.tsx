import { Clock, Envelope, MapPin, Phone } from '@phosphor-icons/react/dist/ssr'

import { InquiryForm } from '@/components/forms/inquiry-form'
import { Section } from '@/components/ui/section'
import { SectionHeading } from '@/components/ui/section-heading'
import { WhatsAppLink } from '@/components/whatsapp/whatsapp-link'
import { resolvePrefill } from '@/lib/whatsapp'
import type { ContactSectionBlock } from '@/payload-types'

import type { BlockContext } from './block-context'
import { MapEmbed } from './map-embed'

export function ContactSection({ block, ctx }: { block: ContactSectionBlock; ctx: BlockContext }) {
  const s = ctx.settings
  const prefill = resolvePrefill(block.whatsappCta?.prefill, ctx.pagePrefill)
  const phoneHref = `tel:${(s.phone || '').replace(/[^+\d]/g, '')}`
  const hours = s.openingHours ?? []

  return (
    <>
      <Section id="contact">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <div>
            <SectionHeading title={block.title} intro={block.intro} divider />
            <div className="mt-8 rounded-lg border border-aubergine bg-aubergine p-6 text-on-dark-muted">
              <p className="t-h3 text-on-dark">The quickest way to reach us</p>
              <p className="t-small mt-2">
                {s.whatsapp?.hoursNote || 'A real person replies, usually within the hour during the day.'}
              </p>
              <WhatsAppLink location="contact" text={prefill} className="btn-whatsapp mt-5 w-full">
                {block.whatsappCta?.label || `WhatsApp ${s.whatsapp?.displayNumber || ''}`.trim()}
              </WhatsAppLink>
            </div>

            <dl className="mt-8 space-y-4">
              {s.phone && (
                <div className="flex gap-3">
                  <Phone size={20} weight="light" className="mt-1 shrink-0 text-copper" aria-hidden />
                  <div>
                    <dt className="t-small font-medium text-ink">Phone</dt>
                    <dd>
                      <a href={phoneHref} className="t-body link-copper no-underline hover:underline">
                        {s.phone}
                      </a>
                    </dd>
                  </div>
                </div>
              )}
              {s.email && (
                <div className="flex gap-3">
                  <Envelope size={20} weight="light" className="mt-1 shrink-0 text-copper" aria-hidden />
                  <div>
                    <dt className="t-small font-medium text-ink">Email</dt>
                    <dd>
                      <a href={`mailto:${s.email}`} className="t-body link-copper no-underline hover:underline">
                        {s.email}
                      </a>
                    </dd>
                  </div>
                </div>
              )}
              {s.address && (
                <div className="flex gap-3">
                  <MapPin size={20} weight="light" className="mt-1 shrink-0 text-copper" aria-hidden />
                  <div>
                    <dt className="t-small font-medium text-ink">Office</dt>
                    <dd className="t-body whitespace-pre-line">{s.address}</dd>
                  </div>
                </div>
              )}
              {block.showHours !== false && hours.length > 0 && (
                <div className="flex gap-3">
                  <Clock size={20} weight="light" className="mt-1 shrink-0 text-copper" aria-hidden />
                  <div>
                    <dt className="t-small font-medium text-ink">Office hours</dt>
                    <dd className="t-body">
                      {hours.map((h, i) => (
                        <span key={h.id || i} className="block">
                          {h.days?.length ? `${h.days[0]}${h.days.length > 1 ? ` to ${h.days[h.days.length - 1]}` : ''}: ` : ''}
                          {h.opens} to {h.closes}
                        </span>
                      ))}
                    </dd>
                  </div>
                </div>
              )}
            </dl>
          </div>

          {block.showForm !== false && (
            <div id="quote" className="scroll-mt-24">
              <h3 className="t-h3">{block.formTitle || 'Prefer email? Send us the details.'}</h3>
              <div className="mt-6">
                <InquiryForm submitLabel={block.submitLabel} />
              </div>
            </div>
          )}
        </div>
      </Section>
      {block.showMap !== false && <MapEmbed embedUrl={s.mapEmbedUrl} />}
    </>
  )
}
