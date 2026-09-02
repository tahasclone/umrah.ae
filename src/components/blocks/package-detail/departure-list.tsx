import { CalendarBlank } from '@phosphor-icons/react/dist/ssr'

import { WhatsAppLink } from '@/components/whatsapp/whatsapp-link'
import type { Package } from '@/payload-types'

const STATUS_LABEL: Record<string, string> = { open: 'Open', filling: 'Filling up', closed: 'Closed' }

export function DepartureList({ pkg, fallbackPrefill }: { pkg: Package; fallbackPrefill: string }) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const departures = [...(pkg.departures ?? [])]
    .filter((d) => new Date(d.date) >= today)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

  if (!departures.length) {
    return (
      <div className="rounded-lg border border-line bg-surface-raised p-6">
        <p className="t-body">
          Dates are confirmed a few weeks ahead of each season. Tell us roughly when you would like to travel and we will
          send you what is open.
        </p>
        <WhatsAppLink
          location="inline"
          context={`${pkg.kind}:dates`}
          text={`${pkg.whatsappPrefill || fallbackPrefill} Which departure dates are open?`}
          className="btn-link mt-4"
          iconSize={18}
        >
          Ask about dates on WhatsApp
        </WhatsAppLink>
      </div>
    )
  }

  const format = (iso: string) =>
    new Date(iso).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' })

  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {departures.map((d) => {
        const closed = d.status === 'closed'
        return (
          <li
            key={d.id || d.date}
            className={`flex items-start gap-3 rounded-lg border p-4 ${closed ? 'border-line opacity-60' : 'border-line bg-surface-raised'}`}
          >
            <CalendarBlank size={22} weight="light" className="mt-0.5 shrink-0 text-copper" aria-hidden />
            <div className="min-w-0">
              <p className="t-small font-medium text-ink">{format(d.date)}</p>
              {d.label && <p className="t-small text-body">{d.label}</p>}
              <p className="mt-1.5 flex flex-wrap items-center gap-1.5">
                {d.status === 'filling' && !closed ? (
                  <span className="inline-flex items-center rounded-pill bg-copper px-2.5 py-0.5 text-xs font-medium text-white">
                    {STATUS_LABEL.filling}
                  </span>
                ) : (
                  <span className="t-small text-muted">{STATUS_LABEL[d.status || 'open']}</span>
                )}
                {d.urgencyNote && !closed && d.urgencyNote !== STATUS_LABEL[d.status || 'open'] && (
                  <span className="inline-flex items-center rounded-pill border border-copper/40 bg-copper-tint px-2.5 py-0.5 text-xs font-medium text-copper-deep">
                    {d.urgencyNote}
                  </span>
                )}
              </p>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
