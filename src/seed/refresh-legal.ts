/**
 * One-off, targeted refresh of the two legal pages (privacy-policy, terms-of-service).
 * Deletes and re-creates ONLY those pages from the corrected seed-assets texts, with
 * meta descriptions. Deliberately not a full re-seed: everything else in the live DB
 * (including any admin-panel edits) is left untouched.
 *
 * Usage: DATABASE_URI=... npx tsx src/seed/refresh-legal.ts
 */
import 'dotenv/config'

import fs from 'fs'
import path from 'path'
import { getPayload } from 'payload'
import { fileURLToPath } from 'url'

import config from '../payload.config'
import { parseMarkedText } from './lexical'
import { wa } from './helpers'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const assets = path.resolve(dirname, '../../seed-assets')

async function run() {
  const payload = await getPayload({ config })

  await payload.delete({ collection: 'pages', where: { slug: { in: ['privacy-policy', 'terms-of-service'] } } })

  const privacy = fs.readFileSync(path.join(assets, 'privacy.txt'), 'utf8').replace(/^@@H2@@ Privacy Policy\s*/, '')
  await payload.create({
    collection: 'pages',
    data: {
      title: 'Privacy Policy',
      slug: 'privacy-policy',
      pageKey: 'legal',
      meta: {
        title: 'Privacy Policy | umrah.ae',
        description:
          'How umrah.ae (Across Gulf Voyages Travel and Tourism LLC) collects, uses and protects your personal information when you enquire or book Umrah travel from the UAE.',
      },
      layout: [
        { blockType: 'hero', variant: 'page', headline: 'Privacy policy', sub: 'How we collect, use and protect your information.', whatsappCta: wa('Ask a privacy question') },
        { blockType: 'richText', content: parseMarkedText(privacy), width: 'prose' },
      ],
    },
  })

  const terms = fs.readFileSync(path.join(assets, 'terms.txt'), 'utf8').replace(/^@@H2@@ Terms of Service\s*/, '')
  await payload.create({
    collection: 'pages',
    data: {
      title: 'Terms of Service',
      slug: 'terms-of-service',
      pageKey: 'legal',
      meta: {
        title: 'Terms of Service | umrah.ae',
        description:
          'The terms that apply when you use umrah.ae or book Umrah travel with Across Gulf Voyages Travel and Tourism LLC: bookings, payments, cancellations, visas and liability.',
      },
      layout: [
        { blockType: 'hero', variant: 'page', headline: 'Terms of service', sub: 'The terms that apply when you use this site or book with us.', whatsappCta: wa('Ask about our terms') },
        { blockType: 'richText', content: parseMarkedText(terms), width: 'prose' },
      ],
    },
  })

  payload.logger.info('Legal pages refreshed')
  process.exit(0)
}

run().catch((e) => {
  console.error(e)
  process.exit(1)
})
