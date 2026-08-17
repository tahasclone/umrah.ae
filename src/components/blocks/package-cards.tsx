import { Check } from '@phosphor-icons/react/dist/ssr'
import Image from 'next/image'
import Link from 'next/link'

import { Reveal } from '@/components/motion/reveal'
import { Section } from '@/components/ui/section'
import { SectionHeading } from '@/components/ui/section-heading'
import { WhatsAppLink } from '@/components/whatsapp/whatsapp-link'
import { mediaAlt, mediaUrl } from '@/lib/media'
import { resolvePrefill } from '@/lib/whatsapp'
import type { Package, PackageCardsBlock } from '@/payload-types'

import type { BlockContext } from './block-context'
import { PackageCardCopy } from './package-card-copy'

const PAGE_FOR_KIND: Record<string, string> = {
  air: '/packages/by-air',
  road: '/packages/by-road',
  family: '/packages/family',
  ladies: '/packages/ladies-group',
  group: '/services/school-umrah',
}

export function PackageCards({ block, ctx }: { block: PackageCardsBlock; ctx: BlockContext }) {
  const packages = (block.packages || []).filter((p): p is Package => typeof p === 'object' && p !== null)
  if (!packages.length) return null

  return (
    <Section>
      <SectionHeading eyebrow={block.eyebrow} title={block.title} intro={block.intro} divider={!block.eyebrow} />
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-[1.15fr_1fr_1fr]">
        {packages.map((pkg, index) => {
          const imageUrl = mediaUrl(pkg.cardImage)
          const href = PAGE_FOR_KIND[pkg.kind] || '/contact'
          const prefill = resolvePrefill(pkg.whatsappPrefill, ctx.pagePrefill)
          return (
            <Reveal key={pkg.id} delay={index * 0.08} as="article" className="flex flex-col overflow-hidden rounded-lg border border-line bg-surface-raised">
              {imageUrl && (
                <Link href={href} className="relative block aspect-[3/2] overflow-hidden">
                  <Image
                    src={imageUrl}
                    alt={mediaAlt(pkg.cardImage, pkg.name)}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[var(--duration-slow)] hover:scale-[1.03]"
                  />
                </Link>
              )}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="t-h3">
                  <Link href={href} className="transition-colors hover:text-copper">
                    {pkg.name}
                  </Link>
                </h3>
                <PackageCardCopy summary={pkg.summary || ''} variants={pkg.variants} />
                {(pkg.cardHighlights?.length ?? 0) > 0 && (
                  <ul className="mt-5 space-y-2">
                    {pkg.cardHighlights?.map((item) => (
                      <li key={item.id} className="t-small flex items-start gap-2 text-body">
                        <Check size={16} weight="bold" className="mt-1 shrink-0 text-copper" aria-hidden />
                        {item.text}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-auto flex flex-col gap-3 pt-6">
                  <WhatsAppLink location="card" context={pkg.kind} text={prefill} className="btn-whatsapp w-full">
                    {block.ctaLabel || 'Get a quote on WhatsApp'}
                  </WhatsAppLink>
                  <Link href={href} className="btn-link self-start">
                    See the full package
                  </Link>
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
