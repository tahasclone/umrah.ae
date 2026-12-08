import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

const nextConfig: NextConfig = {
  // Serve metadata in the initial HTML (not streamed) for link-preview crawlers,
  // so pasting a URL into WhatsApp or Facebook always gets the OG tags.
  htmlLimitedBots:
    /WhatsApp|facebookexternalhit|Facebot|Twitterbot|LinkedInBot|Slackbot|TelegramBot|Discordbot|Pinterest|vkShare|Googlebot|Bingbot|DuckDuckBot|YandexBot|Applebot|GPTBot|ClaudeBot|PerplexityBot/i,
  // Old site (WordPress + phase-1) URLs → new information architecture
  redirects: async () => [
    // The Vercel production aliases must not serve as duplicate hosts of www.umrah.ae.
    // Exact hostnames only, so unique preview-deployment URLs keep working.
    {
      source: '/:path*',
      has: [{ type: 'host', value: 'umrahae.vercel.app' }],
      destination: 'https://www.umrah.ae/:path*',
      permanent: true,
    },
    {
      source: '/:path*',
      has: [{ type: 'host', value: 'umrah-new.vercel.app' }],
      destination: 'https://www.umrah.ae/:path*',
      permanent: true,
    },
    // /services and /packages are hub pages now (previously redirects)
    { source: '/packages/by-road', destination: '/packages/by-bus', permanent: true },
    { source: '/educational-programs', destination: '/services/school-umrah', permanent: true },
    { source: '/sacred-sites', destination: '/services/ziyarat', permanent: true },
    { source: '/blog', destination: '/insights', permanent: true },
    { source: '/category/blog', destination: '/insights', permanent: true },
    { source: '/category/blog/:path*', destination: '/insights', permanent: true },
    { source: '/blog/:slug', destination: '/insights/:slug', permanent: true },
    { source: '/contact-us', destination: '/contact', permanent: true },
    { source: '/appointment', destination: '/contact', permanent: true },
    // These two WordPress-era articles have no equivalent post on the new site,
    // so they land on the Insights hub rather than a 404.
    {
      source: '/the-spiritual-of-umrah-understanding-the-rituals-and-their-meaning',
      destination: '/insights',
      permanent: true,
    },
    {
      source: '/essential-tips-for-first-time-umrah-pilgrims',
      destination: '/insights',
      permanent: true,
    },
  ],
  images: {
    localPatterns: [
      {
        pathname: '/api/media/file/**',
      },
      {
        pathname: '/brand/**',
      },
      {
        pathname: '/media/**',
      },
    ],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.public.blob.vercel-storage.com',
      },
    ],
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
  turbopack: {
    root: path.resolve(dirname),
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
