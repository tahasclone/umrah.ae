import type { CollectionConfig } from 'payload'

/**
 * Authors and religious reviewers for Insights articles. Each gets a public
 * page at /insights/authors/{slug}, linked from article bylines and JSON-LD.
 */
export const Authors: CollectionConfig = {
  slug: 'authors',
  admin: {
    useAsTitle: 'name',
    group: 'Content',
    defaultColumns: ['name', 'role', 'updatedAt'],
    description: 'Article authors and religious reviewers. Linked from every Insights byline.',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true, admin: { width: '50%' } },
        { name: 'slug', type: 'text', required: true, unique: true, index: true, admin: { width: '50%' } },
      ],
    },
    {
      name: 'role',
      type: 'text',
      admin: { description: 'Shown under the name, e.g. "Founder, umrah.ae" or "Religious reviewer".' },
    },
    { name: 'photo', type: 'upload', relationTo: 'media' },
    { name: 'bio', type: 'textarea' },
    {
      name: 'credentials',
      type: 'textarea',
      admin: { description: 'Qualifications and experience, shown on the author page.' },
    },
    {
      name: 'linkedin',
      type: 'text',
      admin: { description: 'Optional profile URL, used in the byline schema.' },
    },
  ],
}
