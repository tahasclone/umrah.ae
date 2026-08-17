import type { Crumb } from '@/components/ui/breadcrumbs'
import type { Page } from '@/payload-types'

import type { BlockContext } from './block-context'
import { ContactSection } from './contact-section'
import { CtaBand } from './cta-band'
import { FaqList } from './faq-list'
import { FeatureList } from './feature-list'
import { FounderBlock } from './founder-block'
import { Hero } from './hero'
import { InsightsTeaser } from './insights-teaser'
import { PackageCards } from './package-cards'
import { PackageDetail } from './package-detail'
import { RichTextBlock } from './rich-text-block'
import { SiteList } from './site-list'
import { SplitFeature } from './split-feature'
import { StepsHowTo } from './steps-how-to'
import { Testimonials } from './testimonials'
import { TravellerSelector } from './traveller-selector'
import { TrustStrip } from './trust-strip'

type LayoutBlock = NonNullable<Page['layout']>[number]

interface RenderBlocksProps {
  blocks: Page['layout']
  ctx: BlockContext
  crumbs?: Crumb[]
}

export function RenderBlocks({ blocks, ctx, crumbs = [] }: RenderBlocksProps) {
  if (!blocks?.length) return null

  return (
    <>
      {blocks.map((block: LayoutBlock, index: number) => {
        const key = block.id ?? `${block.blockType}-${index}`
        switch (block.blockType) {
          case 'hero':
            return <Hero key={key} block={block} ctx={ctx} crumbs={crumbs} />
          case 'travellerSelector':
            return <TravellerSelector key={key} block={block} />
          case 'packageCards':
            return <PackageCards key={key} block={block} ctx={ctx} />
          case 'packageDetail':
            return <PackageDetail key={key} block={block} ctx={ctx} />
          case 'trustStrip':
            return <TrustStrip key={key} block={block} ctx={ctx} />
          case 'founderBlock':
            return <FounderBlock key={key} block={block} ctx={ctx} />
          case 'testimonials':
            return <Testimonials key={key} block={block} ctx={ctx} />
          case 'faqList':
            return <FaqList key={key} block={block} ctx={ctx} />
          case 'insightsTeaser':
            return <InsightsTeaser key={key} block={block} />
          case 'stepsHowTo':
            return <StepsHowTo key={key} block={block} ctx={ctx} />
          case 'siteList':
            return <SiteList key={key} block={block} />
          case 'splitFeature':
            return <SplitFeature key={key} block={block} ctx={ctx} />
          case 'featureList':
            return <FeatureList key={key} block={block} />
          case 'ctaBand':
            return <CtaBand key={key} block={block} ctx={ctx} />
          case 'richText':
            return <RichTextBlock key={key} block={block} />
          case 'contactSection':
            return <ContactSection key={key} block={block} ctx={ctx} />
          default:
            return null
        }
      })}
    </>
  )
}
