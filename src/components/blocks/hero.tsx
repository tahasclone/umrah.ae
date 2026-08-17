import Image from 'next/image'
import Link from 'next/link'

import { Breadcrumbs, type Crumb } from '@/components/ui/breadcrumbs'
import { WhatsAppLink } from '@/components/whatsapp/whatsapp-link'
import { mediaAlt, mediaUrl } from '@/lib/media'
import { resolvePrefill } from '@/lib/whatsapp'
import type { HeroBlock } from '@/payload-types'

import type { BlockContext } from './block-context'

interface HeroProps {
  block: HeroBlock
  ctx: BlockContext
  crumbs?: Crumb[]
}

export function Hero({ block, ctx, crumbs = [] }: HeroProps) {
  const imageUrl = mediaUrl(block.image)
  const prefill = resolvePrefill(block.whatsappCta?.prefill, ctx.pagePrefill)
  const isHome = block.variant === 'home'
  const primary = block.primaryCta?.label && block.primaryCta?.href ? block.primaryCta : null
  const showCrumbs = block.showBreadcrumb !== false && crumbs.length > 1

  if (isHome) {
    return (
      <section className="bg-surface">
        <div className="container-site grid grid-cols-1 items-center gap-10 py-10 md:grid-cols-[1.1fr_1fr] md:gap-14 md:py-16 lg:min-h-[calc(100dvh-72px)] lg:max-h-[760px]">
          {imageUrl && (
            <div className="relative order-first aspect-[4/5] overflow-hidden rounded-lg sm:aspect-[3/2] md:order-last md:aspect-[4/5] md:max-h-[600px]">
              <Image
                src={imageUrl}
                alt={mediaAlt(block.image, '')}
                fill
                priority
                sizes="(min-width: 768px) 48vw, 100vw"
                className="object-cover"
              />
            </div>
          )}
          <div className="max-w-2xl">
            <h1 className="t-display text-balance">{block.headline}</h1>
            {block.sub && <p className="t-body mt-5 max-w-lg text-body">{block.sub}</p>}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {primary && (
                <Link href={primary.href!} className="btn-primary">
                  {primary.label}
                </Link>
              )}
              <WhatsAppLink location="hero" text={prefill}>
                {block.whatsappCta?.label || 'Chat on WhatsApp'}
              </WhatsAppLink>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="bg-surface">
      <div className="container-site grid grid-cols-1 items-center gap-8 pt-8 pb-10 md:grid-cols-[1.1fr_1fr] md:gap-12 md:pt-10 md:pb-14">
        <div>
          {showCrumbs && <Breadcrumbs crumbs={crumbs} className="mb-6" />}
          <h1 className="t-h1 max-w-2xl">{block.headline}</h1>
          {block.sub && <p className="t-body mt-4 max-w-xl">{block.sub}</p>}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <WhatsAppLink location="hero" text={prefill}>
              {block.whatsappCta?.label || 'Chat on WhatsApp'}
            </WhatsAppLink>
            {primary && (
              <Link href={primary.href!} className="btn-secondary">
                {primary.label}
              </Link>
            )}
          </div>
        </div>
        {imageUrl && (
          <div className="relative aspect-[3/2] overflow-hidden rounded-lg md:aspect-[4/3]">
            <Image
              src={imageUrl}
              alt={mediaAlt(block.image, '')}
              fill
              priority
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        )}
      </div>
    </section>
  )
}
