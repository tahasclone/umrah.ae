import type { GlobalConfig } from 'payload'

/**
 * Editorial controls for the Insights hub and its four section pages.
 * The hub's featured story and seasonal row come from flags on each article;
 * this global holds the hand-picked planning row and the section introductions.
 */
export const InsightsHub: GlobalConfig = {
  slug: 'insightsHub',
  label: 'Insights hub',
  admin: { group: 'Content' },
  access: { read: () => true },
  fields: [
    {
      name: 'planningPicks',
      type: 'relationship',
      relationTo: 'posts',
      hasMany: true,
      maxRows: 4,
      admin: { description: 'The four hand-picked cards in "Planning your Umrah", in the order set here.' },
    },
    {
      type: 'collapsible',
      label: 'Section introductions',
      fields: [
        { name: 'madinahIntro', type: 'richText', admin: { description: 'Introduction at the top of /insights/madinah.' } },
        { name: 'makkahIntro', type: 'richText', admin: { description: 'Introduction at the top of /insights/makkah.' } },
        { name: 'planningIntro', type: 'richText', admin: { description: 'Introduction at the top of /insights/planning.' } },
        { name: 'beyondIntro', type: 'richText', admin: { description: 'Introduction at the top of /insights/beyond.' } },
      ],
    },
  ],
}
