import { Bed, Check, MapPin } from '@phosphor-icons/react/dist/ssr'

import { Reveal } from '@/components/motion/reveal'
import { WhatsAppLink } from '@/components/whatsapp/whatsapp-link'
import { resolvePrefill } from '@/lib/whatsapp'
import type { Package } from '@/payload-types'

interface TierCardsProps {
  pkg: Package
  ctaLabel: string
  fallbackPrefill: string
}

const stars = (n?: number | null) => (n ? '★'.repeat(n) : '')

export function TierCards({ pkg, ctaLabel, fallbackPrefill }: TierCardsProps) {
  const tiers = pkg.tiers ?? []
  if (!tiers.length) return null

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
      {tiers.map((tier, index) => {
        const prefill = resolvePrefill(tier.whatsappPrefill, pkg.whatsappPrefill, fallbackPrefill)
        const featured = tier.name === 'Standard'
        return (
          <Reveal
            key={tier.id || tier.name}
            delay={index * 0.08}
            className={`flex flex-col rounded-lg border p-6 ${
              featured ? 'border-aubergine bg-aubergine text-on-dark-muted' : 'border-line bg-surface-raised'
            }`}
          >
            <h3 className="t-h3" style={featured ? { color: 'var(--color-on-dark)' } : undefined}>
              {tier.name}
            </h3>
            {tier.bestFor && <p className="t-small mt-1.5">{tier.bestFor}</p>}

            <dl className="mt-6 space-y-4">
              {tier.hotelMakkah && (
                <div className="flex gap-3">
                  <Bed size={20} weight="light" className="mt-0.5 shrink-0 text-copper" aria-hidden />
                  <div>
                    <dt className="t-small font-medium">Makkah</dt>
                    <dd className="t-small">
                      {tier.hotelMakkah}
                      {tier.hotelMakkahStars ? <span className="ml-1.5 text-copper">{stars(tier.hotelMakkahStars)}</span> : null}
                      {tier.distanceMakkahM ? (
                        <span className="mt-0.5 flex items-center gap-1 opacity-80">
                          <MapPin size={12} weight="light" aria-hidden /> {tier.distanceMakkahM} m from the Haram
                        </span>
                      ) : null}
                    </dd>
                  </div>
                </div>
              )}
              {tier.hotelMadinah && (
                <div className="flex gap-3">
                  <Bed size={20} weight="light" className="mt-0.5 shrink-0 text-copper" aria-hidden />
                  <div>
                    <dt className="t-small font-medium">Madinah</dt>
                    <dd className="t-small">
                      {tier.hotelMadinah}
                      {tier.hotelMadinahStars ? <span className="ml-1.5 text-copper">{stars(tier.hotelMadinahStars)}</span> : null}
                      {tier.distanceMadinahM ? (
                        <span className="mt-0.5 flex items-center gap-1 opacity-80">
                          <MapPin size={12} weight="light" aria-hidden /> {tier.distanceMadinahM} m from Masjid an-Nabawi
                        </span>
                      ) : null}
                    </dd>
                  </div>
                </div>
              )}
              {tier.transport && (
                <div>
                  <dt className="t-small font-medium">Transport</dt>
                  <dd className="t-small">{tier.transport}</dd>
                </div>
              )}
            </dl>

            {(tier.inclusions?.length ?? 0) > 0 && (
              <ul className={`mt-6 space-y-2 border-t pt-5 ${featured ? 'border-white/15' : 'border-line'}`}>
                {tier.inclusions?.map((item) => (
                  <li key={item.id} className="t-small flex items-start gap-2">
                    <Check size={16} weight="bold" className="mt-0.5 shrink-0 text-copper" aria-hidden />
                    {item.text}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-auto pt-6">
              <WhatsAppLink location="tier" context={`${pkg.kind}:${tier.name}`} text={prefill} className="btn-whatsapp w-full">
                {ctaLabel}
              </WhatsAppLink>
            </div>
          </Reveal>
        )
      })}
    </div>
  )
}
