/**
 * Single source of truth for the site's public origin (canonicals, OG URLs,
 * sitemap, robots, JSON-LD, llms.txt).
 *
 * The canonical production origin is https://www.umrah.ae. A *.vercel.app value
 * (a stale project env var or Vercel's own deployment URL) must never become the
 * canonical origin: Google then treats the Vercel subdomain as the authoritative
 * site. NEXT_PUBLIC_SITE_URL still wins for any real domain, and local
 * development falls back to localhost.
 */
const PRODUCTION_URL = 'https://www.umrah.ae'

const raw = (process.env.NEXT_PUBLIC_SITE_URL || '').replace(/\/+$/, '')

export const SITE_URL =
  raw && !raw.includes('.vercel.app')
    ? raw
    : process.env.NODE_ENV === 'development'
      ? 'http://localhost:3000'
      : PRODUCTION_URL
