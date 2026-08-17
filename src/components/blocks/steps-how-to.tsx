import { FileText } from '@phosphor-icons/react/dist/ssr'

import { Reveal } from '@/components/motion/reveal'
import { JsonLd } from '@/components/seo/json-ld'
import { Icon } from '@/components/ui/icon'
import { Section } from '@/components/ui/section'
import { SectionHeading } from '@/components/ui/section-heading'
import { WhatsAppLink } from '@/components/whatsapp/whatsapp-link'
import { howToSchema } from '@/lib/schema'
import { resolvePrefill } from '@/lib/whatsapp'
import type { StepsHowToBlock } from '@/payload-types'

import type { BlockContext } from './block-context'

export function StepsHowTo({ block, ctx }: { block: StepsHowToBlock; ctx: BlockContext }) {
  const steps = block.steps ?? []
  const documents = block.documents ?? []
  const prefill = resolvePrefill(block.whatsappCta?.prefill, ctx.pagePrefill)

  return (
    <Section tone="sunken" id="how-it-works">
      {block.emitHowToSchema !== false && steps.length > 1 && (
        <JsonLd
          data={howToSchema({
            name: block.title || ctx.page?.title || 'How it works',
            description: block.intro,
            totalTime: block.totalTime,
            steps: steps.map((s) => ({ title: s.title, text: s.text })),
            supplies: documents.map((d) => d.text),
          })}
        />
      )}
      <SectionHeading eyebrow={block.eyebrow} title={block.title} intro={block.intro} divider={!block.eyebrow} />

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
        <ol className="space-y-6">
          {steps.map((step, index) => (
            <Reveal key={step.id || step.title} delay={index * 0.06} as="li" className="flex gap-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-aubergine text-on-dark">
                {step.icon ? <Icon name={step.icon} size={22} weight="light" /> : <span className="font-display font-semibold">{index + 1}</span>}
              </span>
              <div className="pt-1.5">
                <h3 className="t-h3">{step.title}</h3>
                <p className="t-body mt-2 max-w-prose">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>

        <div className="lg:pt-1.5">
          {documents.length > 0 && (
            <div className="rounded-lg border border-line bg-surface-raised p-6">
              <h3 className="t-h3 flex items-center gap-2.5">
                <FileText size={22} weight="light" className="text-copper" aria-hidden />
                {block.documentsTitle || 'What we need from you'}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {documents.map((doc) => (
                  <li key={doc.id} className="t-body flex items-start gap-3">
                    <span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-copper" aria-hidden />
                    {doc.text}
                  </li>
                ))}
              </ul>
              {block.totalTime && <p className="t-small mt-5 text-muted">Typical processing time: {block.totalTime}</p>}
            </div>
          )}
          <WhatsAppLink location="steps" text={prefill} className="btn-whatsapp mt-6 w-full lg:w-auto">
            {block.whatsappCta?.label || 'Start on WhatsApp'}
          </WhatsAppLink>
        </div>
      </div>
    </Section>
  )
}
