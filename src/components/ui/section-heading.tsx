interface SectionHeadingProps {
  title?: string | null
  eyebrow?: string | null
  intro?: string | null
  align?: 'left' | 'center'
  divider?: boolean
  as?: 'h1' | 'h2' | 'h3'
  className?: string
}

/**
 * Title + optional eyebrow/intro. Eyebrows are rationed to one per three sections,
 * so most sections should pass `divider` instead of `eyebrow`.
 */
export function SectionHeading({
  title,
  eyebrow,
  intro,
  align = 'left',
  divider = false,
  as: Tag = 'h2',
  className = '',
}: SectionHeadingProps) {
  if (!title && !eyebrow && !intro) return null
  const centered = align === 'center'

  return (
    <div className={`${centered ? 'mx-auto text-center' : ''} max-w-2xl ${className}`}>
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      {divider && !eyebrow && <div className={`divider-copper mb-5 ${centered ? 'mx-auto' : ''}`} aria-hidden />}
      {title && <Tag className={Tag === 'h1' ? 't-h1' : Tag === 'h3' ? 't-h3' : 't-h2'}>{title}</Tag>}
      {intro && <p className={`t-body mt-4 ${centered ? 'mx-auto' : ''}`}>{intro}</p>}
    </div>
  )
}
