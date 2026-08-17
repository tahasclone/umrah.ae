'use client'

import { useState } from 'react'

import { WhatsAppLink } from '@/components/whatsapp/whatsapp-link'
import { track } from '@/lib/analytics'
import type { Package } from '@/payload-types'

interface DurationPickerProps {
  pkg: Package
  fallbackPrefill: string
}

/** "How long are you staying?" maps nights to an itinerary shape. Client-side only for the toggle state. */
export function DurationPicker({ pkg, fallbackPrefill }: DurationPickerProps) {
  const durations = [...(pkg.durations ?? [])].sort((a, b) => a.nights - b.nights)
  const [index, setIndex] = useState(0)
  if (!durations.length) return null
  const active = durations[index]
  const message = `${pkg.whatsappPrefill || fallbackPrefill} I am thinking of ${active.nights} nights.`

  return (
    <div>
      <div role="tablist" aria-label="Number of nights" className="flex flex-wrap gap-2">
        {durations.map((d, i) => {
          const selected = i === index
          return (
            <button
              key={d.id || d.nights}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => {
                setIndex(i)
                track('duration_select', { nights: d.nights, package: pkg.slug })
              }}
              className={`min-h-11 rounded-md border px-4 font-sans text-[15px] transition-colors ${
                selected
                  ? 'border-aubergine bg-aubergine text-on-dark'
                  : 'border-line-strong bg-surface-raised text-ink hover:border-copper hover:text-copper'
              }`}
            >
              {d.nights} nights
            </button>
          )
        })}
      </div>

      <div role="tabpanel" className="mt-6 rounded-lg border border-line bg-surface-raised p-6">
        <p className="t-h3">
          {active.nights} nights{active.label ? `: ${active.label}` : ''}
        </p>
        {active.split && <p className="t-small mt-2 font-medium text-ink">{active.split}</p>}
        {active.note && <p className="t-body mt-3 text-body">{active.note}</p>}
        <WhatsAppLink location="inline" context={`${pkg.kind}:${active.nights}n`} text={message} className="btn-link mt-5" iconSize={18}>
          Ask about {active.nights} nights on WhatsApp
        </WhatsAppLink>
      </div>
    </div>
  )
}
