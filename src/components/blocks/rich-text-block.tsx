import { RichText } from '@payloadcms/richtext-lexical/react'

import { Section } from '@/components/ui/section'
import type { RichTextBlock as RichTextBlockType } from '@/payload-types'

export function RichTextBlock({ block }: { block: RichTextBlockType }) {
  return (
    <Section>
      <div className={`rich-text ${block.width === 'wide' ? 'max-w-4xl' : 'container-prose'}`}>
        <RichText data={block.content} />
      </div>
    </Section>
  )
}
