import { Reveal } from '@/components/motion/reveal'
import { Icon } from '@/components/ui/icon'
import { Section } from '@/components/ui/section'
import type { TrustStripBlock } from '@/payload-types'

import type { BlockContext } from './block-context'

export function TrustStrip({ block, ctx }: { block: TrustStripBlock; ctx: BlockContext }) {
  const claims = (block.claims?.length ? block.claims : ctx.settings.trustClaims) ?? []
  if (!claims.length) return null

  return (
    <Section tone="dark" pattern>
      {block.title && <h2 className="t-h2 max-w-xl">{block.title}</h2>}
      <ul className={`grid grid-cols-1 gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3 ${block.title ? 'mt-10' : ''}`}>
        {claims.map((claim, index) => (
          <Reveal key={claim.id || claim.text} delay={index * 0.06} as="li" className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-white/15">
              <Icon name={claim.icon} size={22} weight="light" className="text-copper" />
            </span>
            <p className="t-body pt-1.5 text-on-dark">{claim.text}</p>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
