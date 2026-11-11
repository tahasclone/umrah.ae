import Link from 'next/link'

import { Reveal } from '@/components/motion/reveal'
import { Icon } from '@/components/ui/icon'
import { Section } from '@/components/ui/section'
import { SectionHeading } from '@/components/ui/section-heading'
import type { FeatureListBlock } from '@/payload-types'

export function FeatureList({ block }: { block: FeatureListBlock }) {
  const items = block.items ?? []
  if (!items.length) return null
  const twoCol = block.layout === 'twoCol'

  return (
    <Section>
      <SectionHeading eyebrow={block.eyebrow} title={block.title} intro={block.intro} divider={!block.eyebrow} />
      <ul className={`mt-10 ${twoCol ? 'grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2' : 'divide-y divide-line'}`}>
        {items.map((item, index) => (
          <Reveal
            key={item.id || item.title}
            delay={index * 0.05}
            as="li"
            className={twoCol ? 'flex gap-5' : 'flex gap-5 py-7 first:pt-0 last:pb-0'}
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-copper-tint">
              <Icon name={item.icon} size={22} weight="light" className="text-copper" />
            </span>
            <div className="pt-1.5">
              <h3 className="t-h3">
                {item.href ? (
                  <Link href={item.href} className="transition-colors hover:text-copper">
                    {item.title}
                  </Link>
                ) : (
                  item.title
                )}
              </h3>
              <p className="t-body mt-2 max-w-prose">{item.text}</p>
              {item.href && (
                <Link href={item.href} className="btn-link mt-3 text-sm">
                  Read more
                </Link>
              )}
            </div>
          </Reveal>
        ))}
      </ul>
      {block.footnote && <p className="t-caption mt-10 max-w-prose border-t border-line pt-6 text-muted">{block.footnote}</p>}
    </Section>
  )
}
