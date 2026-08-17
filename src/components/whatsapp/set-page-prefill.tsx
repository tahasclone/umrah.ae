'use client'

import { useEffect } from 'react'

import { useWhatsApp } from './whatsapp-provider'

/** Rendered once per page: tells the floating button which message this page uses. */
export function SetPagePrefill({ text }: { text: string }) {
  const { setPagePrefill } = useWhatsApp()
  useEffect(() => {
    setPagePrefill(text)
  }, [text, setPagePrefill])
  return null
}
