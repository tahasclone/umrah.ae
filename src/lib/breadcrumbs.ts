import type { Crumb } from '@/components/ui/breadcrumbs'
import type { Page } from '@/payload-types'

const SEGMENT_LABELS: Record<string, string> = {
  packages: 'Packages',
  services: 'Services',
  insights: 'Insights',
}

/** Home > Section > Page. Middle segments without their own page are labelled, not linked to 404s. */
export function crumbsForPage(page: Page): Crumb[] {
  if (page.slug === 'home') return [{ label: 'Home', href: '/' }]
  const parts = page.slug.split('/')
  const crumbs: Crumb[] = [{ label: 'Home', href: '/' }]
  if (parts.length > 1) {
    const section = parts[0]
    // /packages and /services redirect to real pages; link them there
    const href = section === 'packages' ? '/packages/by-air' : section === 'services' ? '/services/umrah-visa' : `/${section}`
    crumbs.push({ label: SEGMENT_LABELS[section] || section, href })
  }
  crumbs.push({ label: page.breadcrumbLabel || page.title, href: `/${page.slug}` })
  return crumbs
}
