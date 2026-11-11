import type { CollectionConfig } from 'payload'

export const FormSubmissions: CollectionConfig = {
  slug: 'formSubmissions',
  admin: {
    useAsTitle: 'email',
    group: 'Admin',
    defaultColumns: ['type', 'firstName', 'lastName', 'email', 'travellerType', 'service', 'createdAt'],
  },
  access: {
    // Created via server action (local API); only admins may read/manage.
    create: () => false,
    read: ({ req }) => Boolean(req.user),
    update: () => false,
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      name: 'type',
      type: 'select',
      required: true,
      options: ['contact', 'quote'],
    },
    { name: 'firstName', type: 'text', required: true },
    { name: 'lastName', type: 'text' },
    { name: 'email', type: 'email', required: true },
    { name: 'phone', type: 'text', required: true },
    { name: 'travellerType', type: 'text' },
    { name: 'service', type: 'text' },
    { name: 'travelMonth', type: 'text' },
    { name: 'travellers', type: 'number' },
    { name: 'boardingCity', type: 'text' },
    { name: 'message', type: 'textarea' },
    { name: 'consent', type: 'checkbox', defaultValue: false },
    { name: 'sourcePage', type: 'text' },
  ],
  timestamps: true,
}
