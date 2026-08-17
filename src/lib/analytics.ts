/**
 * Thin GA4 wrapper. gtag only exists after the visitor accepts analytics cookies,
 * so every call is a no-op until then.
 */
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    dataLayer?: unknown[]
  }
}

export type AnalyticsEvent = 'whatsapp_click' | 'form_submit' | 'traveller_select' | 'duration_select'

export function track(event: AnalyticsEvent, params: Record<string, string | number | undefined> = {}) {
  if (typeof window === 'undefined') return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event, ...params })
  window.gtag?.('event', event, params)
}
