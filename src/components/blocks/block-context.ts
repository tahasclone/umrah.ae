import type { Page, SiteSetting } from '@/payload-types'

/** Everything a block may need beyond its own fields. */
export interface BlockContext {
  settings: SiteSetting
  page?: Page | null
  /** Resolved page-level WhatsApp message (page → site default). */
  pagePrefill: string
}
