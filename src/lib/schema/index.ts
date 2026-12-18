import type { Faq, Media, Package, Post, SiteSetting } from '@/payload-types'

import { mediaUrl } from '../media'
import { SITE_URL } from '@/lib/site-url'

type JsonLd = Record<string, unknown>

const siteUrl = () => SITE_URL
const abs = (path: string) => (path.startsWith('http') ? path : `${siteUrl()}${path.startsWith('/') ? '' : '/'}${path}`)

export const ORG_ID = () => `${siteUrl()}/#organization`
export const FOUNDER_ID = () => `${siteUrl()}/#founder`
export const WEBSITE_ID = () => `${siteUrl()}/#website`

const compact = (obj: JsonLd): JsonLd =>
  Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== undefined && v !== null && v !== '' && !(Array.isArray(v) && v.length === 0)),
  )

const isTodo = (value?: string | null) => !value || /todo/i.test(value)

function socialLinks(settings: SiteSetting): string[] {
  const s = settings.socials
  return [s?.facebook, s?.instagram, s?.x, s?.youtube, s?.linkedin, ...(settings.sameAs?.map((x) => x.url) ?? [])].filter(
    (u): u is string => Boolean(u),
  )
}

export function organizationSchema(settings: SiteSetting): JsonLd {
  const hours = (settings.openingHours ?? [])
    .filter((h) => h.days?.length && h.opens && h.closes)
    .map((h) =>
      compact({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: h.days,
        opens: h.opens,
        closes: h.closes,
      }),
    )
  const founderName = settings.founder?.name

  return compact({
    '@context': 'https://schema.org',
    '@type': ['TravelAgency', 'LocalBusiness', 'Organization'],
    '@id': ORG_ID(),
    name: settings.legalName || settings.brandName || 'umrah.ae',
    alternateName: settings.legalName ? settings.brandName || 'umrah.ae' : undefined,
    legalName: settings.legalName,
    url: siteUrl(),
    logo: abs('/brand/mark-on-light.png'),
    image: abs('/opengraph-image'),
    description: settings.defaultSEO?.description,
    telephone: settings.phone,
    email: settings.email,
    address: settings.address
      ? compact({
          '@type': 'PostalAddress',
          streetAddress: settings.address.split('\n').slice(0, -1).join(', '),
          addressLocality: 'Dubai',
          addressCountry: 'AE',
        })
      : undefined,
    areaServed: { '@type': 'Country', name: 'United Arab Emirates' },
    hasMap: settings.googleMapsUrl || undefined,
    geo:
      settings.latitude != null && settings.longitude != null
        ? { '@type': 'GeoCoordinates', latitude: settings.latitude, longitude: settings.longitude }
        : undefined,
    availableLanguage: settings.languages?.map((l) => l.code),
    knowsAbout: settings.knowsAbout?.map((k) => k.topic),
    sameAs: socialLinks(settings),
    openingHoursSpecification: hours,
    identifier: !isTodo(settings.licence?.number)
      ? compact({ '@type': 'PropertyValue', name: 'DET trade licence', value: settings.licence?.number })
      : undefined,
    founder: !isTodo(founderName) ? { '@id': FOUNDER_ID() } : undefined,
  })
}

export function personSchema(settings: SiteSetting): JsonLd | null {
  const f = settings.founder
  if (isTodo(f?.name)) return null
  return compact({
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': FOUNDER_ID(),
    name: f?.name,
    jobTitle: f?.jobTitle,
    description: f?.shortBio,
    image: mediaUrl(f?.photo) ? abs(mediaUrl(f?.photo)!) : undefined,
    worksFor: { '@id': ORG_ID() },
    knowsAbout: settings.knowsAbout?.map((k) => k.topic),
    sameAs: f?.sameAs?.map((s) => s.url),
  })
}

export function websiteSchema(settings: SiteSetting): JsonLd {
  return compact({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID(),
    url: siteUrl(),
    name: settings.brandName || 'umrah.ae',
    publisher: { '@id': ORG_ID() },
    inLanguage: 'en',
  })
}

export function breadcrumbSchema(crumbs: Array<{ label: string; href: string }>): JsonLd | null {
  if (crumbs.length < 2) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      item: abs(c.href),
    })),
  }
}

export function faqSchema(faqs: { question: string; answer: string }[]): JsonLd | null {
  const seen = new Set<string>()
  const items = faqs.filter((f) => {
    const key = f.question.trim().toLowerCase()
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
  if (!items.length) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  }
}

export function serviceSchema(pkg: Package, pageUrl: string): JsonLd {
  return compact({
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${abs(pageUrl)}#service`,
    name: pkg.name,
    serviceType: 'Umrah travel package',
    description: pkg.answerParagraph || pkg.summary,
    url: abs(pageUrl),
    provider: { '@id': ORG_ID() },
    areaServed: { '@type': 'Country', name: 'United Arab Emirates' },
    hasOfferCatalog: pkg.tiers?.length
      ? {
          '@type': 'OfferCatalog',
          name: `${pkg.name} tiers`,
          itemListElement: pkg.tiers.map((t) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: `${pkg.name}: ${t.name}` },
          })),
        }
      : undefined,
  })
}

export function howToSchema(args: {
  name: string
  description?: string | null
  steps: Array<{ title: string; text: string }>
  totalTime?: string | null
  supplies?: string[]
}): JsonLd {
  return compact({
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: args.name,
    description: args.description,
    totalTime: args.totalTime,
    supply: args.supplies?.map((s) => ({ '@type': 'HowToSupply', name: s })),
    step: args.steps.map((s, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: s.title,
      text: s.text,
    })),
  })
}

export function blogPostingSchema(post: Post, settings: SiteSetting, pageUrl: string): JsonLd {
  const image = post.featuredImage
  const sizes = typeof image === 'object' && image ? (image as Media).sizes : undefined
  const images = [sizes?.og16x9?.url, sizes?.four3?.url, sizes?.square?.url, mediaUrl(image)]
    .filter((u): u is string => Boolean(u))
    .map(abs)
  const useFounder = post.authorIsFounder !== false && !isTodo(settings.founder?.name)
  const author = typeof post.author === 'object' && post.author ? post.author : null
  const reviewer = typeof post.reviewer === 'object' && post.reviewer ? post.reviewer : null
  const personRef = (a: NonNullable<typeof author>) =>
    compact({ '@type': 'Person', name: a.name, url: abs(`/insights/authors/${a.slug}`), sameAs: a.linkedin ? [a.linkedin] : undefined })

  return compact({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${abs(pageUrl)}#article`,
    headline: post.title,
    description: post.excerpt,
    image: images,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: author ? personRef(author) : useFounder ? { '@id': FOUNDER_ID() } : { '@type': 'Organization', '@id': ORG_ID() },
    contributor: reviewer ? personRef(reviewer) : undefined,
    publisher: { '@id': ORG_ID() },
    mainEntityOfPage: abs(pageUrl),
    inLanguage: 'en',
  })
}

/** Place schema for holy-site articles, from the visiting panel's coordinates. */
export function placeSchema(post: Post): JsonLd | null {
  const v = post.visiting
  if (!v?.lat || !v?.lng) return null
  return compact({
    '@context': 'https://schema.org',
    '@type': 'Place',
    name: post.title,
    address: v.where || undefined,
    geo: { '@type': 'GeoCoordinates', latitude: v.lat, longitude: v.lng },
  })
}
