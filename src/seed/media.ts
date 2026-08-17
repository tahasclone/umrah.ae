import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

import type { Payload } from 'payload'

import type { MediaMap } from './helpers'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const assets = path.resolve(dirname, '../../seed-assets')

/** key → [relative file, alt text]. Generated images live in seed-assets/img. */
const FILES: Record<string, [string, string]> = {
  heroHome: ['img/hero-home.jpg', 'A pilgrim in ihram walking through a shaded marble colonnade in early morning light'],
  heroByAir: ['img/hero-by-air.jpg', 'Dawn light on an aircraft wing seen from a window seat, a hand resting on a small book'],
  heroByRoad: ['img/hero-by-road.jpg', 'A modern white coach on a quiet desert highway at golden hour'],
  heroFamily: ['img/hero-family.jpg', 'A family with a young child, seen from behind, walking through a calm hotel lobby'],
  heroLadies: ['img/hero-ladies.jpg', 'A small group of women in abayas walking together across a quiet marble plaza'],
  heroUmrahVisa: ['img/hero-umrah-visa.jpg', 'Passport, ID card, itinerary and phone laid out on beige linen'],
  heroSaudiVisa: ['img/hero-saudi-visa.jpg', 'A passport with a boarding pass, a cup of coffee and a folded map on a desk'],
  heroZiyarat: ['img/hero-ziyarat.jpg', 'A date palm grove in Madinah at dawn with low white garden walls'],
  heroSchool: ['img/hero-school.jpg', 'Students in uniform boarding a white coach in the morning'],
  heroAssistance: ['img/hero-special-assistance.jpg', 'An elderly pilgrim in a wheelchair being pushed along smooth marble by an attendant'],
  heroAbout: ['img/hero-about.jpg', 'A desk with an open notebook, a map of the Hijaz, a glass of tea and reading glasses'],
  heroContact: ['img/hero-contact.jpg', 'A phone showing a messaging app beside a string of prayer beads'],
  cardAir: ['img/card-air.jpg', 'An aircraft wing tip above soft cloud at first light'],
  cardRoad: ['img/card-road.jpg', 'The side of a white coach at a quiet desert rest stop at dawn'],
  cardGroup: ['img/card-group.jpg', 'A row of matching copper leather luggage tags on pale stone'],
  ziyaratQuba: ['img/ziyarat-quba.jpg', 'White pointed arches and a shaded arcade in morning light'],
  ziyaratUhud: ['img/ziyarat-uhud.jpg', 'The reddish slopes of Mount Uhud in early morning haze'],
  ziyaratQiblatain: ['img/ziyarat-qiblatain.jpg', 'A whitewashed courtyard with geometric lattice screens at dawn'],
  ziyaratDates: ['img/ziyarat-dates.jpg', 'A wooden crate of fresh dates under palm shade'],
  ziyaratHira: ['img/ziyarat-hira.jpg', 'A stone footpath winding up a rocky mountain at first light'],
  ziyaratTrain: ['img/ziyarat-train.jpg', 'A high-speed train at rest under a glass canopy in warm morning light'],
  insightIhram: ['img/insight-ihram.jpg', 'Two folded white ihram cloths on a hotel bed beside a document wallet'],
  insightChecklist: ['img/insight-checklist.jpg', 'An open notebook with a blank checklist, a pen and a passport corner on linen'],
  insightPermit: ['img/insight-permit.jpg', 'Hands holding a phone showing a map screen, prayer beads around the wrist'],
  office: ['img/office.jpg', 'A quiet, tidy travel office reception with a copper-toned counter'],
  // Real photographs from the previous site that still fit the quiet tone
  nabawiPlaza: ['nabawi-plaza.jpg', 'The courtyard of Masjid an-Nabawi in Madinah'],
  haramainTrain: ['haramain-train.jpg', 'A Haramain high-speed train at the platform'],
}

export async function uploadMedia(payload: Payload): Promise<MediaMap> {
  const media: MediaMap = {}
  for (const [key, [file, alt]] of Object.entries(FILES)) {
    const filePath = path.join(assets, file)
    if (!fs.existsSync(filePath)) {
      payload.logger.warn(`Seed asset missing, skipping: ${file}`)
      continue
    }
    const doc = await payload.create({ collection: 'media', filePath, data: { alt } })
    media[key] = doc.id
  }
  payload.logger.info(`Uploaded ${Object.keys(media).length} media files`)
  return media
}
