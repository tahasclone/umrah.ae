'use client'

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'

interface WhatsAppContextValue {
  number: string
  /** Current effective prefill: page default, possibly overridden by a visitor choice */
  prefill: string
  pagePrefill: string
  setPagePrefill: (text: string) => void
  setVisitorPrefill: (text: string | null) => void
}

const WhatsAppContext = createContext<WhatsAppContextValue | null>(null)

const STORAGE_KEY = 'umrah.visitorPrefill'

export function WhatsAppProvider({
  number,
  defaultPrefill,
  children,
}: {
  number: string
  defaultPrefill: string
  children: ReactNode
}) {
  const [pagePrefill, setPagePrefillState] = useState(defaultPrefill)
  const [visitorPrefill, setVisitorPrefillState] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null
    try {
      return window.sessionStorage.getItem(STORAGE_KEY)
    } catch {
      return null
    }
  })

  const setPagePrefill = useCallback((text: string) => {
    setPagePrefillState(text || defaultPrefill)
  }, [defaultPrefill])

  const setVisitorPrefill = useCallback((text: string | null) => {
    setVisitorPrefillState(text)
    try {
      if (text) window.sessionStorage.setItem(STORAGE_KEY, text)
      else window.sessionStorage.removeItem(STORAGE_KEY)
    } catch {
      /* private mode */
    }
  }, [])

  const value = useMemo<WhatsAppContextValue>(
    () => ({
      number,
      prefill: visitorPrefill || pagePrefill,
      pagePrefill,
      setPagePrefill,
      setVisitorPrefill,
    }),
    [number, visitorPrefill, pagePrefill, setPagePrefill, setVisitorPrefill],
  )

  return <WhatsAppContext.Provider value={value}>{children}</WhatsAppContext.Provider>
}

export function useWhatsApp() {
  const ctx = useContext(WhatsAppContext)
  if (!ctx) throw new Error('useWhatsApp must be used inside <WhatsAppProvider>')
  return ctx
}
