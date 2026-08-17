import type { CollectionConfig } from 'payload'

import { PAGE_KEYS } from '../lib/page-keys'

export const Faqs: CollectionConfig = {
  slug: 'faqs',
  admin: {
    useAsTitle: 'question',
    group: 'Content',
    defaultColumns: ['question', 'pageKeys', 'featured', 'order'],
    description:
      'One entry per question. Pick the pages each FAQ appears on; the /faqs page shows all of them.',
  },
  access: {
    read: () => true,
  },
  fields: [
    { name: 'question', type: 'text', required: true },
    { name: 'answer', type: 'textarea', required: true },
    {
      name: 'pageKeys',
      type: 'select',
      hasMany: true,
      options: [...PAGE_KEYS],
      admin: { position: 'sidebar' },
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'Show in the homepage top-six.' },
    },
    { name: 'order', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
  ],
}
