import type { ReactNode } from 'react'

export type SectionTone = 'light' | 'sunken' | 'dark'

interface SectionProps {
  children: ReactNode
  tone?: SectionTone
  pattern?: boolean
  tight?: boolean
  id?: string
  className?: string
}

const toneClass: Record<SectionTone, string> = {
  light: 'bg-surface',
  sunken: 'section-sunken',
  dark: 'section-dark',
}

export function Section({ children, tone = 'light', pattern = false, tight = false, id, className = '' }: SectionProps) {
  return (
    <section
      id={id}
      className={`${tight ? 'section-tight' : 'section'} ${toneClass[tone]} ${pattern ? 'pattern-girih' : ''} ${className}`}
    >
      <div className="container-site">{children}</div>
    </section>
  )
}
