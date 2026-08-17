import type { CollectionConfig } from 'payload'

function estimateReadingMinutes(body: unknown): number {
  const words = JSON.stringify(body ?? '')
    .match(/"text":"([^"]*)"/g)
    ?.map((m) => m.slice(8, -1))
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length
  return Math.max(1, Math.round((words ?? 0) / 220))
}

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: { singular: 'Insight', plural: 'Insights' },
  admin: {
    useAsTitle: 'title',
    group: 'Content',
    defaultColumns: ['title', 'category', 'publishedAt', 'readingMinutes'],
  },
  access: {
    read: () => true,
  },
  hooks: {
    beforeChange: [
      ({ data }) => {
        if (data?.body) data.readingMinutes = estimateReadingMinutes(data.body)
        return data
      },
    ],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
    {
      name: 'excerpt',
      type: 'textarea',
      admin: { description: 'One or two sentences. Also used as the meta description if none is set.' },
    },
    { name: 'body', type: 'richText', required: true },
    { name: 'featuredImage', type: 'upload', relationTo: 'media' },
    {
      name: 'category',
      type: 'select',
      options: [
        { label: 'Guides', value: 'guides' },
        { label: 'Visa', value: 'visa' },
        { label: 'Planning', value: 'planning' },
        { label: 'Spiritual', value: 'spiritual' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'publishedAt', type: 'date', admin: { position: 'sidebar' } },
    { name: 'readingMinutes', type: 'number', admin: { position: 'sidebar', readOnly: true } },
    {
      name: 'authorIsFounder',
      type: 'checkbox',
      defaultValue: true,
      admin: { position: 'sidebar', description: 'Attribute to the founder (from Site Settings).' },
    },
    {
      name: 'whatsappPrefill',
      type: 'textarea',
      admin: { description: 'WhatsApp message for the CTA at the end of this article.' },
    },
  ],
}
