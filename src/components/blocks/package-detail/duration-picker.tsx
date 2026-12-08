'use client'

import { useState } from 'react'

import { WhatsAppLink } from '@/components/whatsapp/whatsapp-link'
import { track } from '@/lib/analytics'
import type { Package } from '@/payload-types'

interface DurationPickerProps {
  pkg: Package
  fallbackPrefill: string
}

/**
 * "How long are you staying?" Pick a number of nights and the panel below shows the
 * split between cities plus that length's day-by-day sample itinerary. One component,
 * one piece of state, so the two always agree.
 */
export function DurationPicker({ pkg, fallbackPrefill }: DurationPickerProps) {
  const durations = [...(pkg.durations ?? [])].sort((a, b) => a.nights - b.nights)
  const [index, setIndex] = useState(0)
  if (!durations.length) return null
  const active = durations[index]
  const days = [...(active.itinerary ?? [])].sort((a, b) => a.dayNumber - b.dayNumber)
  // A full stop separates the Ref tag from the appended sentence.
  const message = `${(pkg.whatsappPrefill || fallbackPrefill).replace(/\.?\s*$/, '')}. I am thinking of ${active.nights} nights.`

  return (
    <div>
      <div role="tablist" aria-label="Number of nights" className={durations.length > 1 ? 'flex flex-wrap gap-2' : 'hidden'}>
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

      <div role="tabpanel" className="mt-6 rounded-lg border border-line bg-surface-raised p-6 md:p-8">
        <p className="t-h3">
          {active.nights} nights{active.label ? `: ${active.label}` : ''}
        </p>
        {active.split && <p className="t-small mt-2 font-medium text-ink">{active.split}</p>}
        {active.note && <p className="t-body mt-3 text-body">{active.note}</p>}

        {days.length > 0 && (
          <div className="mt-8 border-t border-line pt-8">
            <p className="t-small mb-6 font-medium text-ink">A sample itinerary for {active.nights} nights</p>
            <ol className="relative space-y-6 border-l border-line pl-6 md:pl-8">
              {days.map((day) => (
                <li key={day.id || day.dayNumber} className="relative">
                  <span
                    aria-hidden
                    className="absolute top-1.5 -left-[calc(1.5rem+5px)] h-2.5 w-2.5 rounded-full bg-copper ring-4 ring-surface-raised md:-left-[calc(2rem+5px)]"
                  />
                  <p className="t-small font-medium text-copper">
                    {day.dayLabel || `Day ${day.dayNumber}`}
                    {day.city ? ` · ${day.city}` : ''}
                  </p>
                  <h3 className="t-h3 mt-1 text-lg md:text-xl">{day.title}</h3>
                  {day.description && <p className="t-body mt-1.5 max-w-2xl">{day.description}</p>}
                </li>
              ))}
            </ol>
            <p className="t-caption mt-6 text-muted">A typical shape for the journey. Yours will follow the dates and pace you choose.</p>
          </div>
        )}

        <WhatsAppLink location="inline" context={`${pkg.kind}:${active.nights}n`} text={message} className="btn-link mt-6" iconSize={18}>
          Ask about {active.nights} nights on WhatsApp
        </WhatsAppLink>
      </div>
    </div>
  )
}
