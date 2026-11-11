import { CaretDown } from '@phosphor-icons/react/dist/ssr'

interface AccordionFaq {
  id?: string | number | null
  question: string
  answer: string
}

/**
 * Server-rendered accordion built on native <details>/<summary>, so answers open
 * and close with no JavaScript at all: on a slow phone the first answer is already
 * visible and every question still works before (or without) hydration.
 * The shared `name` keeps one item open at a time in browsers that support it.
 */
export function FaqAccordion({ faqs, openFirst = true }: { faqs: AccordionFaq[]; openFirst?: boolean }) {
  const group = `faq-${faqs[0]?.id ?? 'list'}`

  return (
    <ul className="divide-y divide-line border-y border-line">
      {faqs.map((faq, index) => (
        <li key={faq.id ?? faq.question}>
          <details name={group} open={openFirst && index === 0} className="group">
            <summary className="flex min-h-14 w-full cursor-pointer list-none items-center justify-between gap-6 py-4 text-left font-display text-base font-semibold text-ink transition-colors hover:text-copper md:text-lg [&::-webkit-details-marker]:hidden">
              {faq.question}
              <CaretDown
                size={18}
                weight="bold"
                className="shrink-0 text-copper transition-transform duration-[var(--duration-fast)] group-open:rotate-180"
                aria-hidden
              />
            </summary>
            <p className="t-body max-w-prose pb-5">{faq.answer}</p>
          </details>
        </li>
      ))}
    </ul>
  )
}
