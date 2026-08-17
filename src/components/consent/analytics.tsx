'use client'

import Script from 'next/script'
import { useEffect } from 'react'

import { useConsent } from './use-consent'

/**
 * Loads GA4 only after the visitor grants analytics consent.
 * Consent Mode defaults are set to denied before any tag loads.
 */
export function Analytics({ ga4Id }: { ga4Id?: string | null }) {
  const consent = useConsent()

  useEffect(() => {
    if (consent === 'granted' && window.gtag) {
      window.gtag('consent', 'update', { analytics_storage: 'granted' })
    }
  }, [consent])

  if (!ga4Id || consent !== 'granted') return null

  return (
    <>
      <Script id="ga4-consent-default" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
gtag('consent','update',{analytics_storage:'granted'});
gtag('js', new Date());
gtag('config', '${ga4Id}', { send_page_view: true });`}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`} strategy="afterInteractive" />
    </>
  )
}
