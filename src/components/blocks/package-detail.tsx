import Link from 'next/link'

import { Section } from '@/components/ui/section'
import { SectionHeading } from '@/components/ui/section-heading'
import { WhatsAppLink } from '@/components/whatsapp/whatsapp-link'
import { resolvePrefill } from '@/lib/whatsapp'
import type { Package, PackageDetailBlock, Page } from '@/payload-types'

import type { BlockContext } from './block-context'
import { DepartureList } from './package-detail/departure-list'
import { DurationPicker } from './package-detail/duration-picker'
import { InclusionsList } from './package-detail/inclusions-list'
import { ItineraryTimeline } from './package-detail/itinerary-timeline'
import { PartnersStrip } from './package-detail/partners-strip'
import { TierCards } from './package-detail/tier-cards'

/**
 * Renders the structured package data as a sequence of calm sections.
 * Layout families deliberately vary: prose → 3 cards → tabs → timeline → 2-col lists → chips → 2-col grid.
 */
export function PackageDetail({ block, ctx }: { block: PackageDetailBlock; ctx: BlockContext }) {
  const pkg = block.package as Package | number
  if (typeof pkg !== 'object' || !pkg) return null
  const fallbackPrefill = resolvePrefill(pkg.whatsappPrefill, ctx.pagePrefill)
  const ctaLabel = block.tierCtaLabel || 'Get a tailored quote on WhatsApp'
  const crossLinks = (pkg.crossLinks || []).filter((p): p is Page => typeof p === 'object' && p !== null)

  return (
    <>
      {pkg.answerParagraph && (
        <Section tight>
          <p className="t-body container-prose text-ink">{pkg.answerParagraph}</p>
        </Section>
      )}

      {block.showTiers !== false && (pkg.tiers?.length ?? 0) > 0 && (
        <Section tone="sunken" id="tiers">
          <SectionHeading title="Choose your level of comfort" intro="Three tiers, described by hotel and distance rather than price. Every quote is tailored on WhatsApp." divider />
          <div className="mt-10">
            <TierCards pkg={pkg} ctaLabel={ctaLabel} fallbackPrefill={fallbackPrefill} />
          </div>
        </Section>
      )}

      {block.showDurations !== false && (pkg.durations?.length ?? 0) > 0 && (
        <Section id="duration">
          <SectionHeading title="How long are you staying?" intro="Pick the number of nights you have and we will shape the itinerary around it." />
          <div className="mt-8">
            <DurationPicker pkg={pkg} fallbackPrefill={fallbackPrefill} />
          </div>
        </Section>
      )}

      {block.showItinerary !== false && (pkg.itinerary?.length ?? 0) > 0 && (
        <Section tone="sunken" id="itinerary">
          <SectionHeading title="A sample itinerary" intro="A typical shape for the journey. Yours will follow the dates and pace you choose." />
          <div className="mt-10">
            <ItineraryTimeline pkg={pkg} />
          </div>
        </Section>
      )}

      {block.showInclusions !== false && ((pkg.inclusions?.length ?? 0) > 0 || (pkg.exclusions?.length ?? 0) > 0) && (
        <Section id="inclusions">
          <SectionHeading title="What is included" divider />
          <div className="mt-8">
            <InclusionsList pkg={pkg} />
          </div>
        </Section>
      )}

      {block.showPartners !== false && (
        <Section tone="sunken" tight>
          <PartnersStrip pkg={pkg} />
        </Section>
      )}

      {block.showDepartures !== false && (
        <Section id="departures">
          <SectionHeading title="Upcoming departures" intro="Group dates for the coming season. No prices online: message us for a quote on any date." />
          <div className="mt-8">
            <DepartureList pkg={pkg} fallbackPrefill={fallbackPrefill} />
          </div>
        </Section>
      )}

      {crossLinks.length > 0 && (
        <Section tone="sunken" tight>
          <p className="t-small font-medium text-ink">You may also want to read about</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {crossLinks.map((p) => (
              <li key={p.id}>
                <Link
                  href={p.slug === 'home' ? '/' : `/${p.slug}`}
                  className="t-small inline-flex min-h-10 items-center rounded-md border border-line bg-surface-raised px-3 text-ink transition-colors hover:border-copper hover:text-copper"
                >
                  {p.breadcrumbLabel || p.title}
                </Link>
              </li>
            ))}
            <li>
              <WhatsAppLink location="inline" context={pkg.kind} text={fallbackPrefill} className="btn-link min-h-10" iconSize={18}>
                Or just ask us on WhatsApp
              </WhatsAppLink>
            </li>
          </ul>
        </Section>
      )}
    </>
  )
}
