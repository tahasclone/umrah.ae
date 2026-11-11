import type { Payload } from 'payload'

export type MediaMap = Record<string, number>

export const link = (label: string, href: string) => ({ label, href })
export const wa = (label: string, prefill?: string) => ({ label, prefill })
export const items = (...texts: string[]) => texts.map((text) => ({ text }))

/**
 * Shared WhatsApp openers. Every message ends with a short Ref code so the team
 * can see which page an enquiry came from (brief item 14).
 */
export const PREFILL = {
  default: 'Hello, I would like to enquire about Umrah from the UAE. Ref: General',
  air: 'Hello, I would like a quote for Umrah by Air from the UAE. Ref: Air',
  road: 'Hello, I would like a quote for Umrah by Bus from the UAE. Ref: Bus',
  family: 'Hello, I would like a quote for a family Umrah package from the UAE. Ref: Family',
  ladies: 'Hello, I would like to enquire about a ladies-only Umrah group from the UAE. Ref: Ladies',
  group: 'Hello, I would like to arrange Umrah for a group. Ref: Group',
  school: 'Hello, I would like to enquire about an Umrah programme for our school. Ref: School',
  corporate: 'Hello, I would like to discuss an Umrah incentive programme for our company. Ref: Group',
  groupOrg: 'Hello, I represent an organisation and would like to discuss an Umrah programme for our group. Ref: Group',
  solo: 'Hello, I am travelling alone and would like a quote for Umrah from the UAE. Ref: General',
  visa: 'Hello, I would like help with an Umrah visa from the UAE. Ref: Visa-Umrah',
  saudiVisa: 'Hello, I would like help with a Saudi tourist visa. Ref: Visa-Tourist',
  ziyarat: 'Hello, I would like to add guided Ziyarat to my Umrah. Ref: Ziyarat',
  assistance: 'Hello, I have a query about special assistance for my Umrah trip. Ref: Assist',
  about: 'Hello, I read about your team and would like to talk about planning Umrah. Ref: General',
  contact: 'Hello, I would like to speak to someone about Umrah from the UAE. Ref: General',
  faqs: 'Hello, I have a question that is not covered in your FAQs. Ref: General',
}

export async function wipe(payload: Payload) {
  for (const collection of ['pages', 'packages', 'posts', 'authors', 'faqs', 'testimonials', 'media'] as const) {
    await payload.delete({ collection, where: { id: { exists: true } } })
  }
  payload.logger.info('Existing content wiped')
}

export async function ensureAdmin(payload: Payload) {
  const existing = await payload.find({ collection: 'users', limit: 1 })
  if (existing.totalDocs > 0) return
  const password = process.env.SEED_ADMIN_PASSWORD || 'umrah-admin-2026'
  await payload.create({
    collection: 'users',
    data: { email: 'admin@umrah.ae', password, name: 'Admin' },
  })
  payload.logger.info(`Admin user created: admin@umrah.ae / ${password}. Change this password.`)
}
