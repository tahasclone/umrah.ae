import type { Metadata } from 'next'
import { Poppins, Sora } from 'next/font/google'
import { headers } from 'next/headers'
import React from 'react'

import { Analytics } from '@/components/consent/analytics'
import { ConsentBanner } from '@/components/consent/consent-banner'
import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { JsonLd } from '@/components/seo/json-ld'
import { FloatingWhatsApp } from '@/components/whatsapp/floating-whatsapp'
import { WhatsAppProvider } from '@/components/whatsapp/whatsapp-provider'
import { getPayload } from '@/lib/payload'
import { organizationSchema, personSchema } from '@/lib/schema'
import { normaliseNumber } from '@/lib/whatsapp'

import './globals.css'
import { SITE_URL } from '@/lib/site-url'

// Everything renders from the CMS per request: edits go live immediately
// and the Docker image builds without a database connection.
export const dynamic = 'force-dynamic'

const sora = Sora({
  subsets: ['latin'],
  weight: ['300', '400', '600', '700'],
  variable: '--font-sora',
  display: 'swap',
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-poppins',
  display: 'swap',
})

export async function generateMetadata(): Promise<Metadata> {
  const payload = await getPayload()
  const settings = await payload.findGlobal({ slug: 'siteSettings' })
  const siteUrl = SITE_URL
  // Vercel preview/alias hosts must never be indexed; only www.umrah.ae is.
  const host = (await headers()).get('host') || ''
  const noindex = host.endsWith('.vercel.app')
  const languages = Object.fromEntries((settings.hreflang ?? []).map((h) => [h.locale, h.url]))

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: settings.defaultSEO?.title || 'umrah.ae',
      template: '%s | umrah.ae',
    },
    description: settings.defaultSEO?.description || undefined,
    alternates: Object.keys(languages).length ? { languages } : undefined,
    openGraph: {
      siteName: settings.brandName || 'umrah.ae',
      type: 'website',
      locale: 'en_AE',
      images: [{ url: '/og-default.png', width: 1200, height: 630, alt: settings.brandName || 'umrah.ae' }],
    },
    twitter: { card: 'summary_large_image', images: ['/og-default.png'] },
    // Carries over the Search Console verification from the previous site so the
    // existing property does not lapse.
    verification: { google: 'ub3mhlDxD2QuEtEf2fvHNI06Phrk34yYVef2YZnHYO8' },
    robots: noindex ? { index: false, follow: false } : undefined,
  }
}

export default async function FrontendLayout(props: { children: React.ReactNode }) {
  const { children } = props
  const payload = await getPayload()
  const [header, footer, settings] = await Promise.all([
    payload.findGlobal({ slug: 'header' }),
    payload.findGlobal({ slug: 'footer' }),
    payload.findGlobal({ slug: 'siteSettings' }),
  ])

  const whatsappNumber = normaliseNumber(settings.whatsapp?.number) || normaliseNumber(process.env.NEXT_WHATSAPP_NUMBER)
  const defaultPrefill = settings.whatsapp?.defaultPrefill || 'Hello, I would like to enquire about Umrah from the UAE.'
  const ga4Id = settings.ga4Id || process.env.NEXT_PUBLIC_GA4_ID

  return (
    <html lang="en" className={`${sora.variable} ${poppins.variable}`}>
      <body>
        <WhatsAppProvider number={whatsappNumber} defaultPrefill={defaultPrefill}>
          <SiteHeader header={header} settings={settings} />
          <main id="main">{children}</main>
          <SiteFooter footer={footer} settings={settings} />
          <FloatingWhatsApp displayNumber={settings.whatsapp?.displayNumber} />
          {settings.consent?.enabled !== false && <ConsentBanner text={settings.consent?.text} />}
          <Analytics ga4Id={ga4Id} />
        </WhatsAppProvider>
        <JsonLd data={[organizationSchema(settings), personSchema(settings)]} />
      </body>
    </html>
  )
}
