import { Reveal } from '@/components/motion/reveal'
import type { Package } from '@/payload-types'

export function ItineraryTimeline({ pkg }: { pkg: Package }) {
  const days = [...(pkg.itinerary ?? [])].sort((a, b) => a.dayNumber - b.dayNumber)
  if (!days.length) return null

  return (
    <ol className="relative space-y-6 border-l border-line pl-6 md:pl-8">
      {days.map((day, index) => (
        <Reveal key={day.id || day.dayNumber} delay={index * 0.05} as="li" className="relative">
          <span
            aria-hidden
            className="absolute top-1.5 -left-[calc(1.5rem+5px)] h-2.5 w-2.5 rounded-full bg-copper ring-4 ring-surface md:-left-[calc(2rem+5px)]"
          />
          <p className="t-small font-medium text-copper">
            Day {day.dayNumber}
            {day.city ? ` · ${day.city}` : ''}
          </p>
          <h3 className="t-h3 mt-1">{day.title}</h3>
          {day.description && <p className="t-body mt-2 max-w-2xl">{day.description}</p>}
        </Reveal>
      ))}
    </ol>
  )
}
