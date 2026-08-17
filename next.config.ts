import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

const nextConfig: NextConfig = {
  // Old site (WordPress + phase-1) URLs → new information architecture
  redirects: async () => [
    { source: '/services', destination: '/', permanent: true },
    { source: '/educational-programs', destination: '/services/school-umrah', permanent: true },
    { source: '/sacred-sites', destination: '/services/ziyarat', permanent: true },
    { source: '/blog', destination: '/insights', permanent: true },
    { source: '/blog/:slug', destination: '/insights/:slug', permanent: true },
    { source: '/contact-us', destination: '/contact', permanent: true },
    { source: '/appointment', destination: '/contact', permanent: true },
    { source: '/packages', destination: '/packages/by-air', permanent: true },
    {
      source: '/the-spiritual-of-umrah-understanding-the-rituals-and-their-meaning',
      destination: '/insights/the-spiritual-of-umrah-understanding-the-rituals-and-their-meaning',
      permanent: true,
    },
    {
      source: '/essential-tips-for-first-time-umrah-pilgrims',
      destination: '/insights/essential-tips-for-first-time-umrah-pilgrims',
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
