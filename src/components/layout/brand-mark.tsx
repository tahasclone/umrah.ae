import Image from 'next/image'
import Link from 'next/link'

interface BrandMarkProps {
  onDark?: boolean
  size?: number
  showText?: boolean
  className?: string
}

/** Umrah Nation icon mark + "umrah.ae" set in the display face. Domain is the wordmark. */
export function BrandMark({ onDark = true, size = 36, showText = true, className = '' }: BrandMarkProps) {
  return (
    <Link href="/" aria-label="umrah.ae home" className={`inline-flex items-center gap-2.5 ${className}`}>
      <Image
        src={onDark ? '/brand/mark-on-dark.png' : '/brand/mark-on-light.png'}
        alt=""
        width={size}
        height={size}
        priority
        className="shrink-0"
      />
      {showText && (
        <span
          className={`font-display text-[1.25rem] leading-none font-semibold tracking-tight ${onDark ? 'text-on-dark' : 'text-ink'}`}
        >
          umrah.ae
        </span>
      )}
    </Link>
  )
}
