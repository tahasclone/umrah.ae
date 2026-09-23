import Image from 'next/image'
import Link from 'next/link'

import { Reveal } from '@/components/motion/reveal'
import { Section } from '@/components/ui/section'
import { mediaAlt, mediaUrl } from '@/lib/media'
import type { FounderBlockType } from '@/payload-types'

import type { BlockContext } from './block-context'

const isTodo = (v?: string | null) => !v || /todo/i.test(v)

export function FounderBlock({ block, ctx }: { block: FounderBlockType; ctx: BlockContext }) {
  const founder = ctx.settings.founder
  const image = block.image ?? founder?.photo
  const imageUrl = mediaUrl(image)
  const paragraph = block.paragraph || founder?.shortBio
  const name = !isTodo(founder?.name) ? founder?.name : null
  const licence = !isTodo(ctx.settings.licence?.number) ? ctx.settings.licence?.number : null
  const linkedin = founder?.sameAs?.find((s) => s.url && !isTodo(s.url) && s.url.includes('linkedin.com'))?.url
  const initials = name
    ? name
        .split(/\s+/)
        .map((w) => w[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : null

  return (
    <Section>
      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[2fr_3fr] md:gap-16">
        <Reveal className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-lg border border-line bg-surface-sunken md:mx-0">
          {imageUrl ? (
            <Image src={imageUrl} alt={mediaAlt(image, name || 'Founder')} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
          ) : (
            // Honest placeholder until the real portrait arrives: initials on a quiet field, no stock face.
            <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-6 text-center">
              {initials ? (
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-aubergine font-display text-2xl font-semibold text-on-dark">
                  {initials}
                </span>
              ) : (
                <Image src="/brand/mark-on-light.png" alt="" width={72} height={72} className="opacity-70" />
              )}
              <span className="t-caption text-muted">Portrait to follow</span>
            </div>
          )}
        </Reveal>

        <Reveal delay={0.1}>
          {block.title && <h2 className="t-h2">{block.title}</h2>}
          {paragraph && <p className={`t-body max-w-prose ${block.title ? 'mt-5' : ''}`}>{paragraph}</p>}
          {(name || founder?.jobTitle) && (
            <p className="mt-6 font-sans text-sm">
              {name && <span className="font-medium text-ink">{name}</span>}
              {name && founder?.jobTitle && <span className="text-muted">, </span>}
              {founder?.jobTitle && <span className="text-muted">{founder.jobTitle}</span>}
            </p>
          )}
          {licence && (
            <p className="t-small mt-1 text-muted">
              {ctx.settings.licence?.issuer || 'DET'} licence no. {licence}
            </p>
          )}
          <span className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            {block.cta?.label && block.cta?.href && (
              <Link href={block.cta.href} className="btn-link">
                {block.cta.label}
              </Link>
            )}
            {linkedin && (
              <a href={linkedin} target="_blank" rel="noopener noreferrer" className="btn-link">
                LinkedIn
              </a>
            )}
          </span>
        </Reveal>
      </div>
    </Section>
  )
}
