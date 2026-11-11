import type { CollectionConfig } from 'payload'

const textRow = (name: string, label?: string) => ({
  name,
  type: 'text' as const,
  required: true,
  ...(label ? { label } : {}),
})

export const Packages: CollectionConfig = {
  slug: 'packages',
  admin: {
    useAsTitle: 'name',
    group: 'Content',
    defaultColumns: ['name', 'kind', 'order', 'updatedAt'],
    description:
      'Structured package data (tiers, itinerary, departures). Each package is shown on a Page via the "Package detail" block.',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true, admin: { width: '50%' } },
        { name: 'slug', type: 'text', required: true, unique: true, admin: { width: '25%' } },
        {
          name: 'kind',
          type: 'select',
          required: true,
          options: [
            { label: 'By Air', value: 'air' },
            { label: 'By Road', value: 'road' },
            { label: 'Family', value: 'family' },
            { label: 'Ladies-Only Group', value: 'ladies' },
            { label: 'Group & Custom', value: 'group' },
          ],
          admin: { width: '25%' },
        },
      ],
    },
    { name: 'order', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
    {
      name: 'summary',
      type: 'textarea',
      admin: { description: 'One or two sentences for the package card (max ~160 characters).' },
    },
    {
      name: 'answerParagraph',
      type: 'textarea',
      admin: {
        description:
          'Opening paragraph on the package page: what it is, who it is for, how long it takes. Written as a complete answer.',
      },
    },
    { name: 'cardImage', type: 'upload', relationTo: 'media' },
    {
      name: 'whatsappPrefill',
      type: 'textarea',
      admin: { description: 'WhatsApp message pre-filled from this package’s CTAs.' },
    },
    {
      name: 'cardHighlights',
      type: 'array',
      maxRows: 4,
      fields: [textRow('text')],
      admin: { description: 'Three short bullets shown on the card.' },
    },
    {
      name: 'variants',
      type: 'array',
      admin: { description: 'Optional card copy per traveller type (used by the "Who is travelling?" selector).' },
      fields: [
        {
          name: 'traveller',
          type: 'select',
          required: true,
          options: ['solo', 'family', 'ladies', 'school', 'corporate'],
        },
        { name: 'summary', type: 'textarea', required: true },
      ],
    },
    {
      type: 'collapsible',
      label: 'Tiers',
      fields: [
        {
          name: 'tiers',
          type: 'array',
          maxRows: 3,
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'name',
                  type: 'select',
                  required: true,
                  options: ['Economy', 'Standard', 'Premium'],
                  admin: { width: '34%' },
                },
                { name: 'bestFor', type: 'text', admin: { width: '66%' } },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'hotelMakkah', type: 'text', admin: { width: '50%' } },
                { name: 'hotelMakkahStars', type: 'number', min: 1, max: 5, admin: { width: '25%' } },
                {
                  name: 'distanceMakkah',
                  type: 'text',
                  label: 'Distance line (Makkah)',
                  admin: { width: '25%', description: 'e.g. "within 800 m of the Haram". Ranges, not exact metres.' },
                },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'hotelMadinah', type: 'text', admin: { width: '50%' } },
                { name: 'hotelMadinahStars', type: 'number', min: 1, max: 5, admin: { width: '25%' } },
                {
                  name: 'distanceMadinah',
                  type: 'text',
                  label: 'Distance line (Madinah)',
                  admin: { width: '25%', description: 'e.g. "within 400 m of Masjid an-Nabawi".' },
                },
              ],
            },
            { name: 'transport', type: 'text' },
            { name: 'inclusions', type: 'array', fields: [textRow('text')] },
            { name: 'whatsappPrefill', type: 'textarea', admin: { description: 'Optional tier-specific message.' } },
          ],
        },
      ],
    },
    {
      type: 'collapsible',
      label: 'Durations and itineraries ("How long are you staying?")',
      fields: [
        {
          name: 'durations',
          type: 'array',
          admin: {
            description:
              'One entry per stay length. Each carries its own day-by-day sample itinerary, shown when the visitor picks that number of nights.',
          },
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'nights', type: 'number', required: true, admin: { width: '20%' } },
                { name: 'label', type: 'text', admin: { width: '40%' } },
                { name: 'split', type: 'text', admin: { width: '40%', description: 'e.g. 3 nights Makkah, 2 nights Madinah' } },
              ],
            },
            { name: 'note', type: 'textarea' },
            {
              name: 'itinerary',
              type: 'array',
              label: 'Sample itinerary for this length',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'dayNumber', type: 'number', required: true, admin: { width: '10%' } },
                    {
                      name: 'dayLabel',
                      type: 'text',
                      admin: { width: '15%', description: 'Overrides "Day N", e.g. "Days 5–7".' },
                    },
                    { name: 'title', type: 'text', required: true, admin: { width: '45%' } },
                    {
                      name: 'city',
                      type: 'select',
                      options: ['Makkah', 'Madinah', 'Transit', 'Jeddah'],
                      admin: { width: '30%' },
                    },
                  ],
                },
                { name: 'description', type: 'textarea' },
              ],
            },
          ],
        },
      ],
    },
    {
      type: 'collapsible',
      label: 'Inclusions & exclusions',
      fields: [
        { name: 'inclusions', type: 'array', fields: [textRow('text')] },
        { name: 'exclusions', type: 'array', fields: [textRow('text')] },
      ],
    },
    {
      type: 'collapsible',
      label: 'Partners',
      fields: [
        {
          name: 'hotelPartners',
          type: 'array',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'name', type: 'text', required: true, admin: { width: '40%' } },
                { name: 'city', type: 'select', options: ['Makkah', 'Madinah'], admin: { width: '20%' } },
                { name: 'stars', type: 'number', min: 1, max: 5, admin: { width: '15%' } },
                { name: 'note', type: 'text', admin: { width: '25%' } },
              ],
            },
          ],
        },
        {
          name: 'airlines',
          type: 'array',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'name', type: 'text', required: true, admin: { width: '50%' } },
                { name: 'note', type: 'text', admin: { width: '50%' } },
              ],
            },
          ],
        },
        { name: 'coachOperator', type: 'text' },
      ],
    },
    {
      type: 'collapsible',
      label: 'Departure dates',
      fields: [
        {
          name: 'departures',
          type: 'array',
          admin: { description: 'No prices. Adding or removing a date updates the page’s modified date.' },
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'date', type: 'date', required: true, admin: { width: '30%', date: { pickerAppearance: 'dayOnly' } } },
                { name: 'label', type: 'text', admin: { width: '35%' } },
                { name: 'urgencyNote', type: 'text', admin: { width: '35%' } },
              ],
            },
            {
              name: 'status',
              type: 'select',
              defaultValue: 'open',
              options: [
                { label: 'Open', value: 'open' },
                { label: 'Filling', value: 'filling' },
                { label: 'Closed', value: 'closed' },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'crossLinks',
      type: 'relationship',
      relationTo: 'pages',
      hasMany: true,
      admin: { description: 'Related pages shown at the end of the package page.' },
    },
  ],
}
