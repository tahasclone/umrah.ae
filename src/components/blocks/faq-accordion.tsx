'use client'

import { CaretDown } from '@phosphor-icons/react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'

import type { Faq } from '@/payload-types'

/** Client accordion. One open at a time; first open by default. */
export function FaqAccordion({ faqs, openFirst = true }: { faqs: Faq[]; openFirst?: boolean }) {
  const [openId, setOpenId] = useState<number | null>(openFirst ? (faqs[0]?.id ?? null) : null)
  const reduceMotion = useReducedMotion()

  return (
    <ul className="divide-y divide-line border-y border-line">
      {faqs.map((faq) => {
        const isOpen = openId === faq.id
        return (
          <li key={faq.id}>
            <h3>
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                aria-expanded={isOpen}
                aria-controls={`faq-${faq.id}`}
                className="flex min-h-14 w-full items-center justify-between gap-6 py-4 text-left font-display text-base font-semibold text-ink transition-colors hover:text-copper md:text-lg"
              >
                {faq.question}
                <CaretDown
                  size={18}
                  weight="bold"
                  className={`shrink-0 text-copper transition-transform duration-[var(--duration-fast)] ${isOpen ? 'rotate-180' : ''}`}
                  aria-hidden
                />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-${faq.id}`}
                  initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: [0.22, 0.61, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="t-body max-w-prose pb-5">{faq.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        )
      })}
    </ul>
  )
}
