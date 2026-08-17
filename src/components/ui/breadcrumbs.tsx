import { CaretRight } from '@phosphor-icons/react/dist/ssr'
import Link from 'next/link'

export interface Crumb {
  label: string
  href: string
}

interface BreadcrumbsProps {
  crumbs: Crumb[]
  onDark?: boolean
  className?: string
}

export function Breadcrumbs({ crumbs, onDark = false, className = '' }: BreadcrumbsProps) {
  if (crumbs.length < 2) return null
  const base = onDark ? 'text-on-dark-muted' : 'text-muted'
  const active = onDark ? 'text-on-dark' : 'text-ink'

  return (
    <nav aria-label="Breadcrumb" className={`t-small ${base} ${className}`}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {crumbs.map((crumb, index) => {
          const isLast = index === crumbs.length - 1
          return (
            <li key={`${index}-${crumb.href}`} className="flex items-center gap-1.5">
              {index > 0 && <CaretRight size={12} weight="regular" aria-hidden />}
              {isLast ? (
                <span className={active} aria-current="page">
                  {crumb.label}
                </span>
              ) : (
                <Link href={crumb.href} className="transition-colors hover:text-copper">
                  {crumb.label}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
