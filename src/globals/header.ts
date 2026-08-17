import type { GlobalConfig } from 'payload'

export const Header: GlobalConfig = {
  slug: 'header',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'navItems',
      type: 'array',
      admin: { description: 'Top-level items. Add children to make a dropdown.' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'label', type: 'text', required: true, admin: { width: '50%' } },
            { name: 'href', type: 'text', admin: { width: '50%', description: 'Leave empty for dropdown-only items.' } },
          ],
        },
        {
          name: 'children',
          type: 'array',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'label', type: 'text', required: true, admin: { width: '40%' } },
                { name: 'href', type: 'text', required: true, admin: { width: '60%' } },
              ],
            },
            { name: 'description', type: 'text' },
          ],
        },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'ctaLabel', type: 'text', defaultValue: 'Contact', admin: { width: '50%' } },
        { name: 'ctaHref', type: 'text', defaultValue: '/contact', admin: { width: '50%' } },
      ],
    },
    { name: 'showWhatsAppInBar', type: 'checkbox', defaultValue: true },
  ],
}
