import { Check, Minus } from '@phosphor-icons/react/dist/ssr'

import type { Package } from '@/payload-types'

export function InclusionsList({ pkg }: { pkg: Package }) {
  const inc = pkg.inclusions ?? []
  const exc = pkg.exclusions ?? []
  if (!inc.length && !exc.length) return null

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
      {inc.length > 0 && (
        <div>
          <h3 className="t-h3">Included</h3>
          <ul className="mt-4 space-y-2.5">
            {inc.map((item) => (
              <li key={item.id} className="t-body flex items-start gap-3">
                <Check size={18} weight="bold" className="mt-1.5 shrink-0 text-copper" aria-hidden />
                {item.text}
              </li>
            ))}
          </ul>
        </div>
      )}
      {exc.length > 0 && (
        <div>
          <h3 className="t-h3">Not included</h3>
          <ul className="mt-4 space-y-2.5">
            {exc.map((item) => (
              <li key={item.id} className="t-body flex items-start gap-3 text-muted">
                <Minus size={18} weight="bold" className="mt-1.5 shrink-0 text-line-strong" aria-hidden />
                {item.text}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
