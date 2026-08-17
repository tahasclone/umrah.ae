'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

import { useConsent } from './use-consent'

export const CONSENT_KEY = 'umrah.consent.analytics'
export type ConsentState = 'granted' | 'denied'

export function readConsent(): ConsentState | null {
  try {
    const v = window.localStorage.getItem(CONSENT_KEY)
    return v === 'granted' || v === 'denied' ? v : null
  } catch {
    return null
  }
}

export function writeConsent(state: ConsentState) {
  try {
    window.localStorage.setItem(CONSENT_KEY, state)
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new CustomEvent<ConsentState>('umrah:consent', { detail: state }))
}

interface ConsentBannerProps {
  text?: string | null
  enabled?: boolean | null
}

export function ConsentBanner({ text, enabled = true }: ConsentBannerProps) {
  const consent = useConsent()
  const [reopened, setReopened] = useState(false)

  useEffect(() => {
    const reopen = () => setReopened(true)
    window.addEventListener('umrah:consent-open', reopen)
    return () => window.removeEventListener('umrah:consent-open', reopen)
  }, [])

  // Show when: enabled, client has hydrated, and no decision yet (or footer link reopened it)
  const open = enabled !== false && consent !== 'pending' && (consent === 'unset' || reopened)
  if (!open) return null

  const decide = (state: ConsentState) => {
    writeConsent(state)
    setReopened(false)
  }

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie preferences"
      className="fixed inset-x-4 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-40 rounded-lg border border-line bg-surface-raised p-4 shadow-3 md:inset-x-auto md:bottom-6 md:left-6 md:max-w-sm"
    >
      <p className="t-small text-body">
        {text ||
          'We use one analytics cookie to see which pages help pilgrims most. Nothing is shared with advertisers.'}{' '}
        <Link href="/privacy-policy" className="link-copper">
          Privacy policy
        </Link>
      </p>
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={() => decide('denied')} className="btn-secondary min-h-10 flex-1 px-4 text-sm">
          Decline
        </button>
        <button type="button" onClick={() => decide('granted')} className="btn-primary min-h-10 flex-1 px-4 text-sm">
          Allow
        </button>
      </div>
    </div>
  )
}
