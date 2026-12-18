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

  const mobileImageUrl = mediaUrl(block.mobileImage)

  if (isHome) {
    return (
      <section className="relative flex min-h-[calc(100svh-64px)] items-end overflow-hidden bg-aubergine-deep md:min-h-[calc(100svh-72px)]">
        {imageUrl && (
          <Image
            src={imageUrl}
            alt={mediaAlt(block.image, '')}
            fill
            priority
            sizes="100vw"
            className={mobileImageUrl ? 'hidden object-cover md:block' : 'object-cover'}
          />
        )}
        {mobileImageUrl && (
          <div className="absolute inset-x-0 top-0 h-[62%] md:hidden" aria-hidden={false}>
            <Image
              src={mobileImageUrl}
              alt={mediaAlt(block.mobileImage, '')}
              fill
              priority
              sizes="100vw"
              className="object-cover object-top"
            />
            {/* Fade the image into the section background so the headline sits on solid colour */}
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_55%,rgb(26_15_46)_98%)]"
            />
          </div>
        )}
        {/* Lower-third scrim so the headline reads against any image */}
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_top,rgb(26_15_46/0.88)_0%,rgb(26_15_46/0.62)_28%,rgb(26_15_46/0.18)_55%,transparent_75%)]"
        />
        <div className="container-site relative w-full pt-32 pb-12 md:pb-16">
          <div className="max-w-2xl">
            <h1 className="t-display text-balance text-on-dark">{block.headline}</h1>
            {block.sub && <p className="t-body mt-5 max-w-lg text-on-dark-muted">{block.sub}</p>}
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
              <WhatsAppLink location="hero" text={prefill} className="btn-whatsapp min-h-14 px-8 text-base shadow-2" iconSize={22}>
                {block.whatsappCta?.label || 'Chat on WhatsApp'}
              </WhatsAppLink>
              {primary && (
                <Link
                  href={primary.href!}
                  className="inline-flex min-h-11 items-center text-[15px] font-medium text-on-dark underline decoration-copper decoration-2 underline-offset-8 transition-colors hover:text-copper"
                >
                  {primary.label}
                </Link>
              )}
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
