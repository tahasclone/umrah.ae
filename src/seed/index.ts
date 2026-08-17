/**
 * Seed: loads the full umrah.ae site into Payload so a fresh database renders
 * every page, package, FAQ, insight and global.
 *
 * Usage: npm run seed   (idempotent: wipes and re-creates the content it owns)
 */
import 'dotenv/config'

import { getPayload } from 'payload'

import config from '../payload.config'
import { seedFaqs } from './faqs'
import { seedGlobals } from './globals'
import { ensureAdmin, wipe } from './helpers'
import { uploadMedia } from './media'
import { seedPackages } from './packages'
import { seedHome } from './pages/home'
import { seedOtherPages } from './pages/other'
import { seedPackagePages } from './pages/packages'
import { seedServicePages } from './pages/services'
import { seedPosts } from './posts'

async function run() {
  const payload = await getPayload({ config })

  await wipe(payload)
  await ensureAdmin(payload)
  const media = await uploadMedia(payload)

  await seedFaqs(payload)
  const pkgs = await seedPackages(payload, media)
  await seedPosts(payload, media)

  await seedHome(payload, media, pkgs)
  const packagePages = await seedPackagePages(payload, media, pkgs)
  await seedServicePages(payload, media, pkgs)
  await seedOtherPages(payload, media)

  // Cross-links between package pages now that all pages exist
  const pages = await payload.find({ collection: 'pages', limit: 100, depth: 0 })
  const bySlug = Object.fromEntries(pages.docs.map((p) => [p.slug, p.id]))
  const crossFor = (slugs: string[]) => slugs.map((s) => bySlug[s]).filter(Boolean)

  await payload.update({
    collection: 'packages',
    id: pkgs.air,
    data: { crossLinks: crossFor(['services/umrah-visa', 'services/ziyarat', 'services/special-assistance', 'packages/family', 'packages/by-road']) },
  })
  await payload.update({
    collection: 'packages',
    id: pkgs.road,
    data: { crossLinks: crossFor(['services/umrah-visa', 'services/ziyarat', 'services/special-assistance', 'packages/family', 'packages/by-air']) },
  })
  await payload.update({
    collection: 'packages',
    id: pkgs.family,
    data: { crossLinks: crossFor(['services/special-assistance', 'packages/by-air', 'packages/by-road']) },
  })
  await payload.update({
    collection: 'packages',
    id: pkgs.ladies,
    data: { crossLinks: crossFor(['services/umrah-visa', 'faqs']) },
  })
  void packagePages

  await seedGlobals(payload, media)

  payload.logger.info('Seed complete')
  payload.logger.warn(
    'Pre-launch TODOs remain in Site Settings: founder name/photo/bio, DET licence number, real WhatsApp mobile, hotel and airline partners, GA4 id.',
  )
  process.exit(0)
}

run().catch((error) => {
  console.error(error)
  process.exit(1)
})
