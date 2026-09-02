/**
 * Stable keys for the 13 site pages (+ legal). Used by FAQ targeting,
 * WhatsApp prefill context, breadcrumbs and analytics.
 */
export const PAGE_KEYS = [
  { label: 'Home', value: 'home' },
  { label: 'Packages: Umrah by Air', value: 'packages-by-air' },
  { label: 'Packages: Umrah by Road', value: 'packages-by-road' },
  { label: 'Packages: Family', value: 'packages-family' },
  { label: 'Packages: Ladies-Only Group', value: 'packages-ladies-group' },
  { label: 'Services: Umrah Visa', value: 'services-umrah-visa' },
  { label: 'Services: Saudi Tourist Visa', value: 'services-saudi-visa' },
  { label: 'Services: Ziyarat', value: 'services-ziyarat' },
  { label: 'Services: School Umrah', value: 'services-school-umrah' },
  { label: 'Services: Group Programmes', value: 'services-group-programmes' },
  { label: 'Services: Special Assistance', value: 'services-special-assistance' },
  { label: 'About', value: 'about' },
  { label: 'FAQs', value: 'faqs' },
  { label: 'Contact', value: 'contact' },
  { label: 'Legal', value: 'legal' },
] as const

export type PageKey = (typeof PAGE_KEYS)[number]['value']

/** Phosphor icon names editors can pick from in the CMS. */
export const ICON_OPTIONS = [
  'Airplane',
  'Bus',
  'Users',
  'UsersThree',
  'User',
  'UserFocus',
  'Student',
  'Buildings',
  'ShieldCheck',
  'Clock',
  'WhatsappLogo',
  'IdentificationCard',
  'Wheelchair',
  'FirstAid',
  'Car',
  'HandHeart',
  'Passport',
  'MapPin',
  'CalendarCheck',
  'Certificate',
  'ChatCircleText',
  'Bed',
  'Bank',
  'Train',
  'Compass',
  'Heart',
  'Phone',
  'Envelope',
  'CheckCircle',
  'Info',
  'Sparkle',
  'Suitcase',
  'FileText',
  'Timer',
  'Baby',
  'Mosque',
] as const

export type IconName = (typeof ICON_OPTIONS)[number]
