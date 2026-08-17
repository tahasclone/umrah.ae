import type { CollectionConfig } from 'payload'

export const Testimonials: CollectionConfig = {
  slug: 'testimonials',
  admin: {
    useAsTitle: 'name',
    group: 'Content',
    defaultColumns: ['name', 'emirate', 'tripKind', 'approved', 'date'],
    description: 'Real reviews only. Nothing renders on the site until "approved" is ticked.',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true, admin: { width: '50%' } },
        { name: 'emirate', type: 'text', admin: { width: '50%' } },
      ],
    },
    { name: 'text', type: 'textarea', required: true },
    {
      type: 'row',
      fields: [
        {
          name: 'tripKind',
          type: 'select',
          options: ['air', 'road', 'family', 'ladies', 'school', 'other'],
          admin: { width: '34%' },
        },
        {
          name: 'source',
          type: 'select',
          options: [
            { label: 'Google review', value: 'google' },
            { label: 'WhatsApp', value: 'whatsapp' },
            { label: 'Email', value: 'email' },
            { label: 'In person', value: 'inperson' },
          ],
          admin: { width: '33%' },
        },
        { name: 'rating', type: 'number', min: 1, max: 5, admin: { width: '33%' } },
      ],
    },
    { name: 'date', type: 'date', admin: { position: 'sidebar' } },
    { name: 'approved', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
  ],
}
