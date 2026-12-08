import path from 'path'
import { fileURLToPath } from 'url'

import { cloudStoragePlugin } from '@payloadcms/plugin-cloud-storage'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { buildConfig, type Plugin } from 'payload'
import sharp from 'sharp'

import { Authors } from './collections/authors'
import { FormSubmissions } from './collections/form-submissions'
import { Faqs } from './collections/faqs'
import { Media } from './collections/media'
import { Packages } from './collections/packages'
import { Pages } from './collections/pages'
import { Posts } from './collections/posts'
import { Testimonials } from './collections/testimonials'
import { Users } from './collections/users'
import { Footer } from './globals/footer'
import { Header } from './globals/header'
import { localMediaAdapter } from './lib/local-media-adapter'
import { InsightsHub } from './globals/insights-hub'
import { SiteSettings } from './globals/site-settings'
import { SITE_URL } from '@/lib/site-url'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const siteUrl = SITE_URL

const plugins: Plugin[] = [
  seoPlugin({
    collections: ['pages', 'posts'],
    uploadsCollection: 'media',
    generateTitle: ({ doc }) => (doc?.title ? `${doc.title} - umrah.ae` : 'umrah.ae'),
    generateURL: ({ doc, collectionSlug }) => {
      if (collectionSlug === 'posts') return `${siteUrl}/insights/${doc?.slug}`
      return doc?.slug === 'home' ? siteUrl : `${siteUrl}/${doc?.slug}`
    },
  }),
]

// Media is served from public/media (committed to the repo, works on serverless hosts
// with no writable filesystem) by default. Set S3_BUCKET (+ creds) to swap to real S3/R2 -
// worth doing once editors need to upload new images from a deployed admin panel.
if (process.env.BLOB_READ_WRITE_TOKEN) {
  plugins.push(
    vercelBlobStorage({
      collections: { media: true },
      token: process.env.BLOB_READ_WRITE_TOKEN,
    }),
  )
} else if (process.env.S3_BUCKET) {
  plugins.push(
    s3Storage({
      collections: { media: true },
      bucket: process.env.S3_BUCKET,
      config: {
        region: process.env.S3_REGION,
        endpoint: process.env.S3_ENDPOINT || undefined,
        credentials: {
          accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
          secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
        },
      },
    }),
  )
} else {
  plugins.push(
    cloudStoragePlugin({
      collections: {
        // disablePayloadAccessControl: without it, the plugin's afterRead hook only calls
        // generateURL when access control is disabled, and otherwise leaves Payload's
        // default /api/media/file/:filename URL in place.
        media: { adapter: localMediaAdapter, disablePayloadAccessControl: true },
      },
    }),
  )
}

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [
    Pages,
    Packages,
    Posts,
    Authors,
    Faqs,
    Testimonials,
    Media,
    FormSubmissions,
    Users,
  ],
  globals: [Header, Footer, SiteSettings, InsightsHub],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || '',
    },
  }),
  email: process.env.SMTP_HOST
    ? nodemailerAdapter({
        defaultFromAddress: process.env.SMTP_FROM || 'noreply@umrah.ae',
        defaultFromName: 'umrah.ae',
        transportOptions: {
          host: process.env.SMTP_HOST,
          port: Number(process.env.SMTP_PORT || 587),
          secure: process.env.SMTP_SECURE === 'true',
          auth: process.env.SMTP_USER
            ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
            : undefined,
        },
      })
    : undefined,
  sharp,
  plugins,
})
