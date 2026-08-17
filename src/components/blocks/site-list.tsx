import Image from 'next/image'

import { Reveal } from '@/components/motion/reveal'
import { Section } from '@/components/ui/section'
import { SectionHeading } from '@/components/ui/section-heading'
import { mediaAlt, mediaUrl } from '@/lib/media'
import type { SiteListBlock } from '@/payload-types'

/**
 * Ziyarat sites. Two alternating image/text rows, then a compact 2-col grid so the
 * page never becomes a long zigzag.
 */
export function SiteList({ block }: { block: SiteListBlock }) {
  const sites = block.sites ?? []
  if (!sites.length) return null
  const featured = sites.slice(0, 2)
  const rest = sites.slice(2)

  return (
    <Section>
      <SectionHeading eyebrow={block.eyebrow} title={block.title} intro={block.intro} divider={!block.eyebrow} />

      <div className="mt-12 space-y-14">
        {featured.map((site, index) => {
          const imageUrl = mediaUrl(site.image)
          const flip = index % 2 === 1
          return (
            <Reveal key={site.id || site.name} className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-14">
              {imageUrl && (
                <div className={`relative aspect-[3/2] overflow-hidden rounded-lg ${flip ? 'md:order-last' : ''}`}>
                  <Image src={imageUrl} alt={mediaAlt(site.image, site.name)} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                </div>
              )}
              <div>
                {site.city && <p className="t-small font-medium text-copper">{site.city}</p>}
                <h3 className="t-h2 mt-1">{site.name}</h3>
                <p className="t-body mt-4 max-w-prose">{site.significance}</p>
                {site.note && <p className="t-caption mt-4 text-muted">{site.note}</p>}
              </div>
            </Reveal>
          )
        })}
      </div>

      {rest.length > 0 && (
        <ul className="mt-16 grid grid-cols-1 gap-8 border-t border-line pt-12 sm:grid-cols-2">
          {rest.map((site, index) => {
            const imageUrl = mediaUrl(site.image)
            return (
              <Reveal key={site.id || site.name} delay={index * 0.06} as="li" className="flex gap-5">
                {imageUrl && (
                  <div className="relative h-24 w-32 shrink-0 overflow-hidden rounded-md sm:h-28 sm:w-40">
                    <Image src={imageUrl} alt={mediaAlt(site.image, site.name)} fill sizes="160px" className="object-cover" />
                  </div>
                )}
                <div>
                  {site.city && <p className="t-small font-medium text-copper">{site.city}</p>}
                  <h3 className="t-h3 mt-0.5">{site.name}</h3>
                  <p className="t-small mt-2 text-body">{site.significance}</p>
                  {site.note && <p className="t-caption mt-2 text-muted">{site.note}</p>}
                </div>
              </Reveal>
            )
          })}
        </ul>
      )}
    </Section>
  )
}
