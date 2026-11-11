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
      name: 'standfirst',
      type: 'textarea',
      admin: { description: 'One or two sentences shown under the headline, larger and italic.' },
    },
    {
      name: 'excerpt',
      type: 'textarea',
      admin: { description: 'The one-line standfirst on cards. Also the meta description if none is set.' },
    },
    { name: 'body', type: 'richText', required: true },
    { name: 'featuredImage', type: 'upload', relationTo: 'media' },
    {
      name: 'section',
      type: 'select',
      required: true,
      defaultValue: 'planning',
      options: [
        { label: 'Planning', value: 'planning' },
        { label: 'Madinah', value: 'madinah' },
        { label: 'Makkah', value: 'makkah' },
        { label: 'Beyond the Holy Cities', value: 'beyond' },
      ],
      admin: { position: 'sidebar', description: 'One section per article. Articles can move sections without a redirect.' },
    },
    {
      name: 'sortOrder',
      type: 'number',
      defaultValue: 0,
      admin: { position: 'sidebar', description: 'Order within the section (lowest first), e.g. the order pilgrims visit the sites.' },
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'Show as the featured story at the top of /insights.' },
    },
    {
      name: 'seasonal',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'Show in the "In season" row on /insights (Ramadan, winter and so on).' },
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: { position: 'sidebar', description: 'Articles with a future date stay hidden until that date.' },
    },
    { name: 'readingMinutes', type: 'number', admin: { position: 'sidebar', readOnly: true } },
    {
      name: 'author',
      type: 'relationship',
      relationTo: 'authors',
      admin: { position: 'sidebar' },
    },
    {
      name: 'reviewer',
      type: 'relationship',
      relationTo: 'authors',
      admin: { position: 'sidebar', description: 'Religious reviewer, shown as "Reviewed by".' },
    },
    {
      name: 'authorIsFounder',
      type: 'checkbox',
      defaultValue: true,
      admin: { position: 'sidebar', description: 'Fallback byline when no author is picked: attribute to the founder.' },
    },
    {
      type: 'collapsible',
      label: 'Visiting panel (place articles only)',
      admin: { description: 'Fill in "Where" to show the visiting panel. Planning articles leave it empty.' },
      fields: [
        {
          name: 'visiting',
          type: 'group',
          fields: [
            { name: 'where', type: 'text', label: 'Where' },
            { name: 'gettingThere', type: 'text', label: 'Getting there' },
            { name: 'bestTime', type: 'text', label: 'Best time' },
            { name: 'timeNeeded', type: 'text', label: 'Time needed' },
            { name: 'goodToKnow', type: 'textarea', label: 'Good to know' },
            {
              type: 'row',
              fields: [
                { name: 'lat', type: 'number', label: 'Latitude', admin: { width: '50%', description: 'For Place structured data.' } },
                { name: 'lng', type: 'number', label: 'Longitude', admin: { width: '50%' } },
              ],
            },
            {
              name: 'packagesNote',
              type: 'textarea',
              label: 'How the visit fits our packages',
              admin: { description: 'Short paragraph above the WhatsApp button.' },
            },
          ],
        },
      ],
    },
    {
      name: 'articleFaqs',
      type: 'array',
      label: 'Questions (accordion + FAQ structured data)',
      fields: [
        { name: 'question', type: 'text', required: true },
        { name: 'answer', type: 'textarea', required: true },
      ],
    },
    {
      name: 'related',
      type: 'relationship',
      relationTo: 'posts',
      hasMany: true,
      maxRows: 3,
      admin: { description: 'Related reading, chosen by hand. Falls back to the section order.' },
    },
    {
      name: 'whatsappPrefill',
      type: 'textarea',
      admin: { description: 'WhatsApp message for this article. Leave empty for the automatic per-article message with its Ref code.' },
    },
  ],
}
