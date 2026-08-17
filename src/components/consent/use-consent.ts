'use client'

import { useSyncExternalStore } from 'react'

import { CONSENT_KEY, type ConsentState } from './consent-banner'

/** Hydration-safe consent state: null on the server and until the client store is read. */
function subscribe(callback: () => void) {
  window.addEventListener('umrah:consent', callback)
  window.addEventListener('storage', callback)
  return () => {
    window.removeEventListener('umrah:consent', callback)
    window.removeEventListener('storage', callback)
  }
}

function getSnapshot(): ConsentState | 'unset' {
  try {
    const v = window.localStorage.getItem(CONSENT_KEY)
    return v === 'granted' || v === 'denied' ? v : 'unset'
  } catch {
    return 'unset'
  }
}

const getServerSnapshot = (): ConsentState | 'unset' | 'pending' => 'pending'

export function useConsent() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
