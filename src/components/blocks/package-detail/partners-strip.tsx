import type { Package } from '@/payload-types'

const isTodo = (v?: string | null) => !v || /todo/i.test(v)

function Chip({ children }: { children: React.ReactNode }) {
  return <li className="t-small rounded-md border border-line bg-surface-raised px-3 py-1.5 text-ink">{children}</li>
}

/** Named hotel and airline partners as plain chips. Hides rows still marked TODO. */
export function PartnersStrip({ pkg }: { pkg: Package }) {
  const hotels = (pkg.hotelPartners ?? []).filter((h) => !isTodo(h.name))
  const airlines = (pkg.airlines ?? []).filter((a) => !isTodo(a.name))
  const coach = !isTodo(pkg.coachOperator) ? pkg.coachOperator : null
  if (!hotels.length && !airlines.length && !coach) return null

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
      {hotels.length > 0 && (
        <div>
          <h3 className="t-h3">Hotels we work with</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {hotels.map((h) => (
              <Chip key={h.id}>
                {h.name}
                {h.city ? `, ${h.city}` : ''}
                {h.stars ? ` ${'★'.repeat(h.stars)}` : ''}
              </Chip>
            ))}
          </ul>
        </div>
      )}
      {(airlines.length > 0 || coach) && (
        <div>
          <h3 className="t-h3">{airlines.length ? 'Airlines' : 'Coach operator'}</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {airlines.map((a) => (
              <Chip key={a.id}>
                {a.name}
                {a.note ? `, ${a.note}` : ''}
              </Chip>
            ))}
            {coach && <Chip>{coach}</Chip>}
          </ul>
        </div>
      )}
    </div>
  )
}
