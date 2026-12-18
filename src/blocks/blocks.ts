import type { Block, Field } from 'payload'

import { ICON_OPTIONS, PAGE_KEYS } from '../lib/page-keys'

/* ---------- shared field helpers ---------- */

const link = (name: string, label?: string): Field => ({
  name,
  type: 'group',
  label,
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'label', type: 'text', admin: { width: '40%' } },
        { name: 'href', type: 'text', admin: { width: '60%' } },
      ],
    },
  ],
})

const whatsappCta = (name = 'whatsappCta'): Field => ({
  name,
  type: 'group',
  label: 'WhatsApp CTA',
  fields: [
    { name: 'label', type: 'text', defaultValue: 'Chat on WhatsApp' },
    {
      name: 'prefill',
      type: 'textarea',
      admin: { description: 'Optional. Falls back to the page message, then the site default.' },
    },
  ],
})

const iconField: Field = {
  name: 'icon',
  type: 'select',
  options: [...ICON_OPTIONS],
}

const textItems = (name: string, label?: string): Field => ({
  name,
  type: 'array',
  label,
  fields: [{ name: 'text', type: 'text', required: true }],
})

const eyebrowTitleIntro: Field[] = [
  {
    name: 'eyebrow',
    type: 'text',
    admin: { description: 'Small label above the title. Use sparingly: at most one in every three sections.' },
  },
  { name: 'title', type: 'text' },
  { name: 'intro', type: 'textarea' },
]

/* ---------- blocks ---------- */

export const Hero: Block = {
  slug: 'hero',
  interfaceName: 'HeroBlock',
  fields: [
    {
      name: 'variant',
      type: 'select',
      defaultValue: 'page',
      options: [
        { label: 'Home (large, split)', value: 'home' },
        { label: 'Page (compact)', value: 'page' },
      ],
    },
    { name: 'headline', type: 'text', required: true },
    {
      name: 'sub',
      type: 'textarea',
      admin: { description: 'Max 20 words.' },
      validate: (value: unknown) =>
        typeof value !== 'string' || value.trim().split(/\s+/).length <= 24 ? true : 'Keep the sub-headline under 20 words.',
    },
    { name: 'image', type: 'upload', relationTo: 'media' },
    {
      name: 'mobileImage',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Optional portrait image shown on phones instead of the main image.' },
    },
    link('primaryCta', 'Primary CTA'),
    whatsappCta(),
    { name: 'showBreadcrumb', type: 'checkbox', defaultValue: true },
  ],
}

export const TravellerSelector: Block = {
  slug: 'travellerSelector',
  interfaceName: 'TravellerSelectorBlock',
  fields: [
    { name: 'title', type: 'text', defaultValue: 'Who is travelling?' },
    { name: 'intro', type: 'textarea' },
    {
      name: 'options',
      type: 'array',
      minRows: 2,
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'key',
              type: 'select',
              required: true,
              options: ['solo', 'family', 'ladies', 'school', 'corporate'],
              admin: { width: '25%' },
            },
            { name: 'label', type: 'text', required: true, admin: { width: '35%' } },
            { ...iconField, admin: { width: '40%' } },
          ],
        },
        {
          name: 'mode',
          type: 'select',
          required: true,
          defaultValue: 'prefill',
          options: [
            { label: 'Go to a page', value: 'link' },
            { label: 'Pre-fill WhatsApp', value: 'prefill' },
          ],
        },
        { name: 'href', type: 'text', admin: { condition: (_, s) => s?.mode === 'link' } },
        { name: 'prefill', type: 'textarea', admin: { condition: (_, s) => s?.mode === 'prefill' } },
        { name: 'note', type: 'text', admin: { description: 'One line shown after selecting, e.g. "Family rates are per room, not per head."' } },
      ],
    },
  ],
}

export const PackageCards: Block = {
  slug: 'packageCards',
  interfaceName: 'PackageCardsBlock',
  fields: [
    ...eyebrowTitleIntro,
    { name: 'packages', type: 'relationship', relationTo: 'packages', hasMany: true, required: true },
    { name: 'ctaLabel', type: 'text', defaultValue: 'Get a quote on WhatsApp' },
  ],
}

export const PackageDetail: Block = {
  slug: 'packageDetail',
  interfaceName: 'PackageDetailBlock',
  fields: [
    { name: 'package', type: 'relationship', relationTo: 'packages', required: true },
    {
      type: 'row',
      fields: [
        { name: 'showTiers', type: 'checkbox', defaultValue: true, admin: { width: '25%' } },
        { name: 'showDurations', type: 'checkbox', defaultValue: true, admin: { width: '25%' } },
        { name: 'showInclusions', type: 'checkbox', defaultValue: true, admin: { width: '25%' } },
        { name: 'showPartners', type: 'checkbox', defaultValue: true, admin: { width: '25%' } },
      ],
    },
    { name: 'showDepartures', type: 'checkbox', defaultValue: true },
    { name: 'tierCtaLabel', type: 'text', defaultValue: 'Get a tailored quote on WhatsApp' },
  ],
}

export const TrustStrip: Block = {
  slug: 'trustStrip',
  interfaceName: 'TrustStripBlock',
  fields: [
    { name: 'title', type: 'text' },
    {
      name: 'claims',
      type: 'array',
      maxRows: 6,
      admin: { description: 'Leave empty to use the six claims from Site Settings.' },
      fields: [
        {
          type: 'row',
          fields: [
            { ...iconField, admin: { width: '30%' } },
            { name: 'text', type: 'text', required: true, admin: { width: '70%' } },
          ],
        },
      ],
    },
  ],
}

export const FounderBlock: Block = {
  slug: 'founderBlock',
  interfaceName: 'FounderBlockType',
  fields: [
    { name: 'title', type: 'text' },
    {
      name: 'paragraph',
      type: 'textarea',
      admin: { description: 'Leave empty to use the founder short bio from Site Settings.' },
    },
    { name: 'image', type: 'upload', relationTo: 'media', admin: { description: 'Overrides the founder photo from Site Settings.' } },
    link('cta', 'Link'),
  ],
}

export const Testimonials: Block = {
  slug: 'testimonials',
  interfaceName: 'TestimonialsBlock',
  fields: [
    { name: 'title', type: 'text', defaultValue: 'Reviews from pilgrims' },
    { name: 'limit', type: 'number', defaultValue: 4 },
    {
      name: 'emptyHeadline',
      type: 'text',
      defaultValue: 'We are a young company. Reviews will appear here as pilgrims return.',
    },
    {
      name: 'emptyText',
      type: 'textarea',
      defaultValue:
        'Until then, ask us for references on WhatsApp and we will put you in touch with families who have travelled with us.',
    },
    whatsappCta('emptyWhatsapp'),
  ],
}

export const FaqList: Block = {
  slug: 'faqList',
  interfaceName: 'FaqListBlock',
  fields: [
    ...eyebrowTitleIntro,
    {
      name: 'mode',
      type: 'select',
      defaultValue: 'auto',
      options: [
        { label: 'Automatic (by page key)', value: 'auto' },
        { label: 'Manual selection', value: 'manual' },
        { label: 'All FAQs', value: 'all' },
      ],
    },
    {
      name: 'pageKey',
      type: 'select',
      options: [...PAGE_KEYS],
      admin: { condition: (_, s) => s?.mode === 'auto', description: 'Defaults to the page’s own key.' },
    },
    {
      name: 'faqs',
      type: 'relationship',
      relationTo: 'faqs',
      hasMany: true,
      admin: { condition: (_, s) => s?.mode === 'manual' },
    },
    { name: 'limit', type: 'number', admin: { description: 'Leave empty for no limit.' } },
    { name: 'showLinkToAll', type: 'checkbox', defaultValue: true },
  ],
}

export const InsightsTeaser: Block = {
  slug: 'insightsTeaser',
  interfaceName: 'InsightsTeaserBlock',
  fields: [
    ...eyebrowTitleIntro,
    { name: 'limit', type: 'number', defaultValue: 3 },
    { name: 'section', type: 'select', options: ['planning', 'madinah', 'makkah', 'beyond'] },
  ],
}

export const StepsHowTo: Block = {
  slug: 'stepsHowTo',
  interfaceName: 'StepsHowToBlock',
  fields: [
    ...eyebrowTitleIntro,
    {
      name: 'steps',
      type: 'array',
      minRows: 2,
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'title', type: 'text', required: true, admin: { width: '70%' } },
            { ...iconField, admin: { width: '30%' } },
          ],
        },
        { name: 'text', type: 'textarea', required: true },
      ],
    },
    { name: 'documentsTitle', type: 'text', defaultValue: 'What we need from you' },
    textItems('documents', 'Documents'),
    { name: 'totalTime', type: 'text', admin: { description: 'e.g. 3 to 5 working days (used in HowTo schema)' } },
    { name: 'emitHowToSchema', type: 'checkbox', defaultValue: true },
    whatsappCta(),
  ],
}

export const SiteList: Block = {
  slug: 'siteList',
  interfaceName: 'SiteListBlock',
  fields: [
    ...eyebrowTitleIntro,
    {
      name: 'sites',
      type: 'array',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'name', type: 'text', required: true, admin: { width: '60%' } },
            { name: 'city', type: 'select', options: ['Makkah', 'Madinah'], admin: { width: '40%' } },
          ],
        },
        { name: 'significance', type: 'textarea', required: true },
        { name: 'image', type: 'upload', relationTo: 'media' },
        { name: 'note', type: 'text', admin: { description: 'Practical note, e.g. permit required.' } },
      ],
    },
  ],
}

export const SplitFeature: Block = {
  slug: 'splitFeature',
  interfaceName: 'SplitFeatureBlock',
  fields: [
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', type: 'text', required: true },
    { name: 'body', type: 'richText' },
    { name: 'image', type: 'upload', relationTo: 'media' },
    {
      type: 'row',
      fields: [
        {
          name: 'imageSide',
          type: 'select',
          defaultValue: 'right',
          options: ['left', 'right'],
          admin: { width: '50%' },
        },
        {
          name: 'tone',
          type: 'select',
          defaultValue: 'light',
          options: ['light', 'sunken', 'dark'],
          admin: { width: '50%' },
        },
      ],
    },
    link('cta', 'Link'),
    whatsappCta(),
  ],
}

export const FeatureList: Block = {
  slug: 'featureList',
  interfaceName: 'FeatureListBlock',
  fields: [
    ...eyebrowTitleIntro,
    {
      name: 'layout',
      type: 'select',
      defaultValue: 'list',
      options: [
        { label: 'Stacked list', value: 'list' },
        { label: 'Two columns', value: 'twoCol' },
      ],
    },
    {
      name: 'items',
      type: 'array',
      minRows: 1,
      fields: [
        {
          type: 'row',
          fields: [
            { ...iconField, admin: { width: '30%' } },
            { name: 'title', type: 'text', required: true, admin: { width: '70%' } },
          ],
        },
        { name: 'text', type: 'textarea', required: true },
        { name: 'href', type: 'text', admin: { description: 'Optional: makes the item a link (used on the hub pages).' } },
      ],
    },
    { name: 'footnote', type: 'textarea', admin: { description: 'e.g. the medical-coordination disclaimer.' } },
  ],
}

export const CtaBand: Block = {
  slug: 'ctaBand',
  interfaceName: 'CtaBandBlock',
  fields: [
    { name: 'heading', type: 'text', required: true },
    { name: 'text', type: 'textarea' },
    whatsappCta(),
    link('secondaryCta', 'Secondary link'),
    {
      type: 'row',
      fields: [
        { name: 'dark', type: 'checkbox', defaultValue: true, admin: { width: '50%' } },
        { name: 'pattern', type: 'checkbox', defaultValue: false, admin: { width: '50%' } },
      ],
    },
  ],
}

export const RichTextBlock: Block = {
  slug: 'richText',
  interfaceName: 'RichTextBlock',
  fields: [
    { name: 'content', type: 'richText', required: true },
    { name: 'width', type: 'select', defaultValue: 'prose', options: ['prose', 'wide'] },
  ],
}

export const ContactSection: Block = {
  slug: 'contactSection',
  interfaceName: 'ContactSectionBlock',
  fields: [
    { name: 'title', type: 'text' },
    { name: 'intro', type: 'textarea' },
    whatsappCta(),
    {
      type: 'row',
      fields: [
        { name: 'showForm', type: 'checkbox', defaultValue: true, admin: { width: '34%' } },
        { name: 'showMap', type: 'checkbox', defaultValue: true, admin: { width: '33%' } },
        { name: 'showHours', type: 'checkbox', defaultValue: true, admin: { width: '33%' } },
      ],
    },
    { name: 'formTitle', type: 'text', defaultValue: 'Prefer email? Send us the details.' },
    { name: 'submitLabel', type: 'text', defaultValue: 'Send enquiry' },
  ],
}

export const allBlocks: Block[] = [
  Hero,
  TravellerSelector,
  PackageCards,
  PackageDetail,
  TrustStrip,
  FounderBlock,
  Testimonials,
  FaqList,
  InsightsTeaser,
  StepsHowTo,
  SiteList,
  SplitFeature,
  FeatureList,
  CtaBand,
  RichTextBlock,
  ContactSection,
]
