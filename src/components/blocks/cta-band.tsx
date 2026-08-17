import Link from 'next/link'

import { Reveal } from '@/components/motion/reveal'
import { Section } from '@/components/ui/section'
import { WhatsAppLink } from '@/components/whatsapp/whatsapp-link'
import { resolvePrefill } from '@/lib/whatsapp'
import type { CtaBandBlock } from '@/payload-types'

import type { BlockContext } from './block-context'

export function CtaBand({ block, ctx }: { block: CtaBandBlock; ctx: BlockContext }) {
  const dark = block.dark !== false
  const prefill = resolvePrefill(block.whatsappCta?.prefill, ctx.pagePrefill)

  return (
    <Section tone={dark ? 'dark' : 'sunken'} pattern={Boolean(block.pattern)}>
      <Reveal className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h2 className="t-h2">{block.heading}</h2>
          {block.text && <p className="t-body mt-4">{block.text}</p>}
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <WhatsAppLink location="cta-band" text={prefill}>
            {block.whatsappCta?.label || 'Chat on WhatsApp'}
          </WhatsAppLink>
          {block.secondaryCta?.label && block.secondaryCta?.href && (
            <Link href={block.secondaryCta.href} className={dark ? 'btn-secondary-on-dark' : 'btn-secondary'}>
              {block.secondaryCta.label}
            </Link>
          )}
        </div>
      </Reveal>
    </Section>
  )
}
