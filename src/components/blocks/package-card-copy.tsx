'use client'

import { useEffect, useState } from 'react'

interface Variant {
  traveller: string
  summary: string
}

interface PackageCardCopyProps {
  summary: string
  variants?: Variant[] | null
}

/** Swaps the card summary when the visitor picks a traveller type on the homepage. */
export function PackageCardCopy({ summary, variants }: PackageCardCopyProps) {
  const [traveller, setTraveller] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null
    try {
      return window.sessionStorage.getItem('umrah.traveller')
    } catch {
      return null
    }
  })

  useEffect(() => {
    const onChange = (event: Event) => setTraveller((event as CustomEvent<string | null>).detail)
    window.addEventListener('umrah:traveller', onChange)
    return () => window.removeEventListener('umrah:traveller', onChange)
  }, [])

  const text = variants?.find((v) => v.traveller === traveller)?.summary || summary
  return <p className="t-small mt-2 text-body">{text}</p>
}
