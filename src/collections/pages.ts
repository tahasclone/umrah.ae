import type { CollectionConfig } from 'payload'

import { allBlocks } from '../blocks/blocks'
import { PAGE_KEYS } from '../lib/page-keys'

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'pageKey', 'updatedAt'],
    group: 'Content',
  },
  access: {
    read: () => true,
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      validate: (value: unknown) =>
        typeof value === 'string' && /^[a-z0-9-]+(\/[a-z0-9-]+)*$/.test(value)
          ? true
          : 'Use lowercase letters, numbers and hyphens; nest with "/" e.g. packages/by-air',
      admin: { description: 'URL path. Use "home" for the homepage, "packages/by-air" for nested pages.' },
    },
    {
      name: 'pageKey',
      type: 'select',
      options: [...PAGE_KEYS],
      admin: {
        position: 'sidebar',
        description: 'Identifies the page for FAQ targeting, breadcrumbs and analytics.',
      },
    },
    {
      name: 'breadcrumbLabel',
      type: 'text',
      admin: { position: 'sidebar', description: 'Short label for breadcrumbs (defaults to title).' },
    },
    {
      name: 'whatsappPrefill',
      type: 'textarea',
      admin: {
        description:
          'Default WhatsApp message for this page. Used by the floating button and any CTA on this page without its own text.',
      },
    },
    {
      name: 'layout',
      type: 'blocks',
      blocks: allBlocks,
    },
  ],
}
