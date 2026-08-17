import { RichText } from '@payloadcms/richtext-lexical/react'
import Image from 'next/image'
import Link from 'next/link'

import { Reveal } from '@/components/motion/reveal'
import { Section, type SectionTone } from '@/components/ui/section'
import { WhatsAppLink } from '@/components/whatsapp/whatsapp-link'
import { mediaAlt, mediaUrl } from '@/lib/media'
import { resolvePrefill } from '@/lib/whatsapp'
import type { SplitFeatureBlock } from '@/payload-types'

import type { BlockContext } from './block-context'

export function SplitFeature({ block, ctx }: { block: SplitFeatureBlock; ctx: BlockContext }) {
  const imageUrl = mediaUrl(block.image)
  const tone = (block.tone || 'light') as SectionTone
  const dark = tone === 'dark'
  const prefill = resolvePrefill(block.whatsappCta?.prefill, ctx.pagePrefill)
  const imageLeft = block.imageSide === 'left'

  return (
    <Section tone={tone}>
      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-16">
        {imageUrl && (
          <Reveal className={`relative aspect-[4/3] overflow-hidden rounded-lg ${imageLeft ? '' : 'md:order-last'}`}>
            <Image src={imageUrl} alt={mediaAlt(block.image, block.heading)} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </Reveal>
        )}
        <Reveal delay={0.08}>
          {block.eyebrow && <p className="eyebrow mb-3">{block.eyebrow}</p>}
          <h2 className="t-h2">{block.heading}</h2>
          {block.body && (
            <div className={`rich-text mt-5 max-w-prose ${dark ? 'text-on-dark-muted [&_strong]:text-on-dark' : ''}`}>
              <RichText data={block.body} />
            </div>
          )}
          {(block.whatsappCta?.label || (block.cta?.label && block.cta?.href)) && (
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              {block.whatsappCta?.label && (
                <WhatsAppLink location="split" text={prefill}>
                  {block.whatsappCta.label}
                </WhatsAppLink>
              )}
              {block.cta?.label && block.cta?.href && (
                <Link href={block.cta.href} className={dark ? 'btn-secondary-on-dark' : 'btn-secondary'}>
                  {block.cta.label}
                </Link>
              )}
            </div>
          )}
        </Reveal>
      </div>
    </Section>
  )
}
