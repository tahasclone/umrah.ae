import type { Payload } from 'payload'

import { items, type MediaMap, PREFILL } from './helpers'

export interface PackageIds {
  air: number
  road: number
  family: number
  ladies: number
  group: number
}

const todoHotels = [
  { name: 'TODO: Makkah hotel partner', city: 'Makkah' as const, stars: 5, note: 'confirm contracted rate' },
  { name: 'TODO: Madinah hotel partner', city: 'Madinah' as const, stars: 5, note: 'confirm contracted rate' },
]
const todoAirlines = [{ name: 'TODO: airline partner', note: 'confirm GSA relationship' }]

const nextDates = (offsets: number[]) =>
  offsets.map((days) => {
    const d = new Date()
    d.setDate(d.getDate() + days)
    d.setHours(0, 0, 0, 0)
    return d.toISOString()
  })

export async function seedPackages(payload: Payload, media: MediaMap): Promise<PackageIds> {
  const [d1, d2, d3, d4] = nextDates([21, 42, 63, 90])

  const air = await payload.create({
    collection: 'packages',
    data: {
      name: 'Umrah by Air',
      slug: 'by-air',
      kind: 'air',
      order: 1,
      summary: 'Fly from Dubai or Abu Dhabi, stay close to the Haram, and let us handle visas, transfers and Ziyarat.',
      answerParagraph:
        'Umrah by Air is a complete package for pilgrims flying from the UAE: return flights, Umrah visa, hotels in Makkah and Madinah, private transfers and guided Ziyarat, planned around the number of nights you have. Most air packages run from 5 to 10 nights and suit families, first-time pilgrims and anyone who wants the journey to be short and unhurried.',
      cardImage: media.cardAir,
      whatsappPrefill: PREFILL.air,
      cardHighlights: items('Return flights and visa handled', 'Hotels chosen by distance from the Haram', 'Private transfers and Ziyarat included'),
      variants: [
        { traveller: 'solo', summary: 'Travelling alone? We match you with a small group for Ziyarat and keep the rest of the trip yours.' },
        { traveller: 'family', summary: 'Flights timed for children, rooms confirmed by name, and a pace that leaves room to rest.' },
        { traveller: 'school', summary: 'For schools we run this as a supervised programme. See the school Umrah page for details.' },
        { traveller: 'corporate', summary: 'For companies we build a private group with its own guide and schedule.' },
      ],
      tiers: [
        {
          name: 'Economy',
          bestFor: 'A sound, simple journey with the essentials done properly.',
          hotelMakkah: 'Three-star hotel',
          hotelMakkahStars: 3,
          distanceMakkahM: 1200,
          hotelMadinah: 'Three-star hotel',
          hotelMadinahStars: 3,
          distanceMadinahM: 700,
          transport: 'Shared coach transfers, hotel shuttle to the Haram',
          inclusions: items('Return flights', 'Umrah visa', 'Airport transfers', 'Group Ziyarat in Makkah and Madinah', 'WhatsApp support throughout'),
        },
        {
          name: 'Standard',
          bestFor: 'The one most families choose: close to the Haram, quiet rooms, no rush.',
          hotelMakkah: 'Four-star hotel',
          hotelMakkahStars: 4,
          distanceMakkahM: 700,
          hotelMadinah: 'Four-star hotel',
          hotelMadinahStars: 4,
          distanceMadinahM: 400,
          transport: 'Private transfers, walk to the Haram',
          inclusions: items('Return flights', 'Umrah visa', 'Private airport and inter-city transfers', 'Guided Ziyarat', 'Daily breakfast', 'WhatsApp support throughout'),
        },
        {
          name: 'Premium',
          bestFor: 'For those who want to step out of the lobby and into the Haram.',
          hotelMakkah: 'Five-star hotel facing the Haram',
          hotelMakkahStars: 5,
          distanceMakkahM: 250,
          hotelMadinah: 'Five-star hotel by the Prophet’s Mosque',
          hotelMadinahStars: 5,
          distanceMadinahM: 150,
          transport: 'Private car with driver, Haramain train between cities',
          inclusions: items('Return flights, business class on request', 'Umrah visa', 'Private transfers', 'Private Ziyarat with a guide', 'Half board', 'Meet and assist at Jeddah', 'WhatsApp support throughout'),
        },
      ],
      durations: [
        {
          nights: 5,
          label: 'Long weekend',
          split: '3 nights Makkah, 2 nights Madinah',
          note: 'Enough for Umrah, one full day of Ziyarat in each city, and time in the Haram without rushing.',
          itinerary: [
            { dayNumber: 1, title: 'Fly to Jeddah, transfer to Makkah', city: 'Makkah', description: 'Meet at the airport in the UAE, ihram before landing, private transfer to your hotel and, if you wish, your first Umrah that evening.' },
            { dayNumber: 2, title: 'Umrah and rest', city: 'Makkah', description: 'Complete Umrah with the group or on your own. The rest of the day is yours.' },
            { dayNumber: 3, title: 'Makkah Ziyarat', city: 'Makkah', description: 'Jabal al-Nour, Jabal Thawr, Mina, Arafat and Muzdalifah with a guide who explains what you are seeing.' },
            { dayNumber: 4, title: 'Travel to Madinah, Madinah Ziyarat', city: 'Madinah', description: 'Morning train or car to Madinah, then Masjid Quba, Masjid Qiblatain and Mount Uhud in the afternoon. Maghrib at the Prophet’s Mosque.' },
            { dayNumber: 5, title: 'Return home', city: 'Madinah', description: 'Fajr and a quiet morning at Masjid an-Nabawi, then transfer to Madinah airport and fly back to the UAE.' },
          ],
        },
        {
          nights: 7,
          label: 'The usual choice',
          split: '4 nights Makkah, 3 nights Madinah',
          note: 'A comfortable pace with a rest day in each city. Our most requested length.',
          itinerary: [
            { dayNumber: 1, title: 'Fly to Jeddah, transfer to Makkah', city: 'Makkah', description: 'Meet at the airport in the UAE, ihram before landing, private transfer to your hotel and, if you wish, your first Umrah that evening.' },
            { dayNumber: 2, title: 'Umrah and rest', city: 'Makkah', description: 'Complete Umrah with the group or on your own. The rest of the day is yours.' },
            { dayNumber: 3, title: 'Makkah Ziyarat', city: 'Makkah', description: 'Jabal al-Nour, Jabal Thawr, Mina, Arafat and Muzdalifah with a guide who explains what you are seeing.' },
            { dayNumber: 4, title: 'Free day at the Haram', city: 'Makkah', description: 'No schedule. Many pilgrims perform a second Umrah from Masjid Aisha.' },
            { dayNumber: 5, title: 'Travel to Madinah', city: 'Transit', description: 'Haramain train or private car to Madinah, check in, and Maghrib at Masjid an-Nabawi.' },
            { dayNumber: 6, title: 'Madinah Ziyarat', city: 'Madinah', description: 'Masjid Quba, Masjid Qiblatain, Mount Uhud and the martyrs’ cemetery, then time in the Prophet’s Mosque.' },
            { dayNumber: 7, title: 'Return home', city: 'Madinah', description: 'Morning at the mosque, transfer to Madinah airport and fly back to the UAE.' },
          ],
        },
        {
          nights: 10,
          label: 'Room to breathe',
          split: '6 nights Makkah, 4 nights Madinah',
          note: 'Time for a second Umrah, unhurried Ziyarat, and quiet days at the Haram.',
          itinerary: [
            { dayNumber: 1, title: 'Fly to Jeddah, transfer to Makkah', city: 'Makkah', description: 'Meet at the airport in the UAE, ihram before landing, private transfer to your hotel and, if you wish, your first Umrah that evening.' },
            { dayNumber: 2, title: 'Umrah and rest', city: 'Makkah', description: 'Complete Umrah with the group or on your own. The rest of the day is yours.' },
            { dayNumber: 3, title: 'Makkah Ziyarat', city: 'Makkah', description: 'Jabal al-Nour, Jabal Thawr, Mina, Arafat and Muzdalifah with a guide who explains what you are seeing.' },
            { dayNumber: 4, title: 'Free day at the Haram', city: 'Makkah', description: 'No schedule. Time to settle into a rhythm around the prayers.' },
            { dayNumber: 5, title: 'Second Umrah from Masjid Aisha', city: 'Makkah', description: 'A short drive out to the miqat at Masjid Aisha, then a second Umrah at your own pace.' },
            { dayNumber: 6, title: 'Free day at the Haram', city: 'Makkah', description: 'A last unhurried day in Makkah before moving on.' },
            { dayNumber: 7, title: 'Travel to Madinah', city: 'Transit', description: 'Haramain train or private car to Madinah, check in, and Maghrib at Masjid an-Nabawi.' },
            { dayNumber: 8, title: 'Madinah Ziyarat', city: 'Madinah', description: 'Masjid Quba, Masjid Qiblatain, Mount Uhud and the martyrs’ cemetery, then time in the Prophet’s Mosque.' },
            { dayNumber: 9, title: 'Rawdah visit and free time', city: 'Madinah', description: 'Your booked Rawdah slot, then a free day in and around the Prophet’s Mosque.' },
            { dayNumber: 10, title: 'Return home', city: 'Madinah', description: 'Morning at the mosque, transfer to Madinah airport and fly back to the UAE.' },
          ],
        },
        {
          nights: 14,
          label: 'Two weeks',
          split: '8 nights Makkah, 6 nights Madinah',
          note: 'For pilgrims who want the journey to be the whole holiday.',
          itinerary: [
            { dayNumber: 1, title: 'Fly to Jeddah, transfer to Makkah', city: 'Makkah', description: 'Meet at the airport in the UAE, ihram before landing, private transfer to your hotel and, if you wish, your first Umrah that evening.' },
            { dayNumber: 2, title: 'Umrah and rest', city: 'Makkah', description: 'Complete Umrah with the group or on your own. The rest of the day is yours.' },
            { dayNumber: 3, title: 'Makkah Ziyarat', city: 'Makkah', description: 'Jabal al-Nour, Jabal Thawr, Mina, Arafat and Muzdalifah with a guide who explains what you are seeing.' },
            { dayNumber: 4, title: 'Free days at the Haram', city: 'Makkah', description: 'Days 4 to 6 are yours. Settle into the rhythm of the five prayers with nowhere else to be.' },
            { dayNumber: 7, title: 'Second Umrah from Masjid Aisha', city: 'Makkah', description: 'A short drive out to the miqat at Masjid Aisha, then a second Umrah at your own pace.' },
            { dayNumber: 8, title: 'A last day in Makkah', city: 'Makkah', description: 'Free day. Many pilgrims perform a farewell Tawaf in the evening.' },
            { dayNumber: 9, title: 'Travel to Madinah', city: 'Transit', description: 'Haramain train or private car to Madinah, check in, and Maghrib at Masjid an-Nabawi.' },
            { dayNumber: 10, title: 'Madinah Ziyarat', city: 'Madinah', description: 'Masjid Quba, Masjid Qiblatain, Mount Uhud and the martyrs’ cemetery, then time in the Prophet’s Mosque.' },
            { dayNumber: 11, title: 'Rawdah visit', city: 'Madinah', description: 'Your booked Rawdah slot, then a free day in and around the Prophet’s Mosque.' },
            { dayNumber: 12, title: 'The date farms and free time', city: 'Madinah', description: 'A gentle morning at the farms on the city’s edge, then the afternoon at the mosque.' },
            { dayNumber: 13, title: 'Free day in Madinah', city: 'Madinah', description: 'No schedule. A day to be still before heading home.' },
            { dayNumber: 14, title: 'Return home', city: 'Madinah', description: 'Morning at the mosque, transfer to Madinah airport and fly back to the UAE.' },
          ],
        },
      ],
      inclusions: items(
        'Return economy flights from Dubai or Abu Dhabi',
        'Umrah visa processing with WhatsApp status updates',
        'Hotels in Makkah and Madinah as described in your tier',
        'Airport and inter-city transfers',
        'Guided Ziyarat in both cities',
        'A named contact on WhatsApp for the whole trip',
      ),
      exclusions: items('Meals unless stated in your tier', 'Personal spending and laundry', 'Travel insurance (we can arrange it)', 'Haramain train unless in Premium'),
      hotelPartners: todoHotels,
      airlines: todoAirlines,
      departures: [
        { date: d1, label: 'Weekend departure', urgencyNote: 'Filling up', status: 'filling' },
        { date: d2, label: 'Midweek departure', status: 'open' },
        { date: d3, label: 'School holiday group', urgencyNote: 'Limited seats', status: 'open' },
        { date: d4, label: 'Ten-night group', status: 'open' },
      ],
    },
  })

  const road = await payload.create({
    collection: 'packages',
    data: {
      name: 'Umrah by Road',
      slug: 'by-road',
      kind: 'road',
      order: 2,
      summary: 'Travel by modern coach from Dubai with rest stops, meals and a guide on board. The most affordable way to go.',
      answerParagraph:
        'Umrah by Road is a coach package from the UAE to Makkah and Madinah: an overnight drive of around 20 to 24 hours with rest stops, then hotels, Ziyarat and the return journey, all arranged. It suits pilgrims who prefer to keep costs down, travel as a family or group, and are comfortable with a longer journey in exchange for a simpler one.',
      cardImage: media.cardRoad,
      whatsappPrefill: PREFILL.road,
      cardHighlights: items('Modern coaches with rest stops', 'Border and visa formalities handled', 'Meals and onboard guidance included'),
      variants: [
        { traveller: 'solo', summary: 'A sociable way to travel: you join a group of pilgrims from the first stop.' },
        { traveller: 'family', summary: 'Families sit together and we plan stops around children and older relatives.' },
        { traveller: 'school', summary: 'A popular choice for schools. See the school Umrah page for the supervised programme.' },
        { traveller: 'corporate', summary: 'A private coach for your group with its own schedule and guide.' },
      ],
      tiers: [
        {
          name: 'Economy',
          bestFor: 'The essentials, done properly, at the lowest cost.',
          hotelMakkah: 'Three-star hotel',
          hotelMakkahStars: 3,
          distanceMakkahM: 1200,
          hotelMadinah: 'Three-star hotel',
          hotelMadinahStars: 3,
          distanceMadinahM: 700,
          transport: 'Shared coach throughout',
          inclusions: items('Return coach', 'Umrah visa', 'Meals on the road', 'Group Ziyarat', 'WhatsApp support throughout'),
        },
        {
          name: 'Standard',
          bestFor: 'Closer hotels and a smaller group on the coach.',
          hotelMakkah: 'Four-star hotel',
          hotelMakkahStars: 4,
          distanceMakkahM: 700,
          hotelMadinah: 'Four-star hotel',
          hotelMadinahStars: 4,
          distanceMadinahM: 400,
          transport: 'Coach with wider seats, fewer passengers',
          inclusions: items('Return coach', 'Umrah visa', 'Meals on the road', 'Daily breakfast', 'Guided Ziyarat', 'WhatsApp support throughout'),
        },
        {
          name: 'Premium',
          bestFor: 'A private group coach and the best hotels.',
          hotelMakkah: 'Five-star hotel facing the Haram',
          hotelMakkahStars: 5,
          distanceMakkahM: 250,
          hotelMadinah: 'Five-star hotel by the Prophet’s Mosque',
          hotelMadinahStars: 5,
          distanceMadinahM: 150,
          transport: 'Private coach for your group',
          inclusions: items('Private return coach', 'Umrah visa', 'All meals on the road', 'Half board in hotels', 'Private Ziyarat', 'WhatsApp support throughout'),
        },
      ],
      durations: [
        {
          nights: 7,
          label: 'The usual choice',
          split: '2 nights on the road, 3 nights Makkah, 2 nights Madinah',
          note: 'Long enough that the drive is a small part of the trip.',
          itinerary: [
            { dayNumber: 1, title: 'Depart Dubai in the evening', city: 'Transit', description: 'Board in Dubai, ihram at the miqat, prayers and rest stops through the night.' },
            { dayNumber: 2, title: 'Arrive Makkah', city: 'Makkah', description: 'Check in, rest, and perform Umrah with the group in the evening.' },
            { dayNumber: 3, title: 'Makkah Ziyarat', city: 'Makkah', description: 'Jabal al-Nour, Mina, Arafat and Muzdalifah with a guide.' },
            { dayNumber: 4, title: 'Free day at the Haram', city: 'Makkah' },
            { dayNumber: 5, title: 'Coach to Madinah', city: 'Transit', description: 'A five to six hour drive with a rest stop, arriving in time for Maghrib.' },
            { dayNumber: 6, title: 'Madinah Ziyarat', city: 'Madinah', description: 'Masjid Quba, Masjid Qiblatain, Mount Uhud and time in the Prophet’s Mosque.' },
            { dayNumber: 7, title: 'Depart for Dubai', city: 'Transit', description: 'Morning at the mosque, then the overnight coach home.' },
          ],
        },
        {
          nights: 10,
          label: 'Room to breathe',
          split: '2 nights on the road, 5 nights Makkah, 3 nights Madinah',
          note: 'A rest day in each city and time for a second Umrah.',
          itinerary: [
            { dayNumber: 1, title: 'Depart Dubai in the evening', city: 'Transit', description: 'Board in Dubai, ihram at the miqat, prayers and rest stops through the night.' },
            { dayNumber: 2, title: 'Arrive Makkah', city: 'Makkah', description: 'Check in, rest, and perform Umrah with the group in the evening.' },
            { dayNumber: 3, title: 'Makkah Ziyarat', city: 'Makkah', description: 'Jabal al-Nour, Mina, Arafat and Muzdalifah with a guide.' },
            { dayNumber: 4, title: 'Free day at the Haram', city: 'Makkah' },
            { dayNumber: 5, title: 'Second Umrah from Masjid Aisha', city: 'Makkah', description: 'A short drive to the miqat, then a second Umrah at your own pace.' },
            { dayNumber: 6, title: 'A last day in Makkah', city: 'Makkah', description: 'Free day. Many pilgrims perform a farewell Tawaf in the evening.' },
            { dayNumber: 7, title: 'Coach to Madinah', city: 'Transit', description: 'A five to six hour drive with a rest stop, arriving in time for Maghrib.' },
            { dayNumber: 8, title: 'Madinah Ziyarat', city: 'Madinah', description: 'Masjid Quba, Masjid Qiblatain, Mount Uhud and time in the Prophet’s Mosque.' },
            { dayNumber: 9, title: 'Rawdah visit and free time', city: 'Madinah', description: 'Your booked Rawdah slot, then a free day around the Prophet’s Mosque.' },
            { dayNumber: 10, title: 'Depart for Dubai', city: 'Transit', description: 'Morning at the mosque, then the overnight coach home.' },
          ],
        },
        {
          nights: 14,
          label: 'Two weeks',
          split: '2 nights on the road, 7 nights Makkah, 5 nights Madinah',
          note: 'For pilgrims with time and no wish to hurry.',
          itinerary: [
            { dayNumber: 1, title: 'Depart Dubai in the evening', city: 'Transit', description: 'Board in Dubai, ihram at the miqat, prayers and rest stops through the night.' },
            { dayNumber: 2, title: 'Arrive Makkah', city: 'Makkah', description: 'Check in, rest, and perform Umrah with the group in the evening.' },
            { dayNumber: 3, title: 'Makkah Ziyarat', city: 'Makkah', description: 'Jabal al-Nour, Mina, Arafat and Muzdalifah with a guide.' },
            { dayNumber: 4, title: 'Free days at the Haram', city: 'Makkah', description: 'Days 4 to 6 are yours. Settle into the rhythm of the prayers with nowhere else to be.' },
            { dayNumber: 7, title: 'Second Umrah from Masjid Aisha', city: 'Makkah', description: 'A short drive to the miqat, then a second Umrah at your own pace.' },
            { dayNumber: 8, title: 'A last day in Makkah', city: 'Makkah', description: 'Free day. Many pilgrims perform a farewell Tawaf in the evening.' },
            { dayNumber: 9, title: 'Coach to Madinah', city: 'Transit', description: 'A five to six hour drive with a rest stop, arriving in time for Maghrib.' },
            { dayNumber: 10, title: 'Madinah Ziyarat', city: 'Madinah', description: 'Masjid Quba, Masjid Qiblatain, Mount Uhud and time in the Prophet’s Mosque.' },
            { dayNumber: 11, title: 'Rawdah visit', city: 'Madinah', description: 'Your booked Rawdah slot, then a free day around the Prophet’s Mosque.' },
            { dayNumber: 12, title: 'The date farms and free time', city: 'Madinah', description: 'A gentle morning at the farms on the city’s edge, then the afternoon at the mosque.' },
            { dayNumber: 13, title: 'Free day in Madinah', city: 'Madinah', description: 'No schedule. A day to be still before heading home.' },
            { dayNumber: 14, title: 'Depart for Dubai', city: 'Transit', description: 'Morning at the mosque, then the overnight coach home.' },
          ],
        },
      ],
      inclusions: items(
        'Return coach travel from Dubai',
        'Umrah visa processing with WhatsApp status updates',
        'Meals and refreshments during the drive',
        'Hotels in Makkah and Madinah as described in your tier',
        'Guided Ziyarat in both cities',
        'A guide on board and a named WhatsApp contact',
      ),
      exclusions: items('Meals in hotels unless stated', 'Personal spending', 'Travel insurance (we can arrange it)', 'Single room supplements'),
      hotelPartners: todoHotels,
      coachOperator: 'TODO: coach operator name',
      departures: [
        { date: d1, label: 'Evening departure from Dubai', status: 'open' },
        { date: d3, label: 'School holiday group', urgencyNote: 'Limited seats', status: 'filling' },
      ],
    },
  })

  const family = await payload.create({
    collection: 'packages',
    data: {
      name: 'Family Umrah',
      slug: 'family',
      kind: 'family',
      order: 3,
      summary: 'Rooms confirmed by name, a gentler pace, and support for children and older relatives.',
      answerParagraph:
        'Our family packages take either the air or road journey and reshape it around who is travelling: connecting rooms or a quad room confirmed before departure, a cot where needed, shorter Ziyarat days, flexible prayer timings, and wheelchair or medical support for older relatives. Family rates are per room, not per head.',
      cardImage: media.heroFamily,
      whatsappPrefill: PREFILL.family,
      cardHighlights: items('Connecting rooms and cots arranged', 'Slower pace with rest built in', 'Support for elderly relatives'),
      hotelPartners: todoHotels,
      airlines: todoAirlines,
    },
  })

  const ladies = await payload.create({
    collection: 'packages',
    data: {
      name: 'Ladies-Only Group',
      slug: 'ladies-group',
      kind: 'ladies',
      order: 4,
      summary: 'Travel with other women and a female guide, with rooms and logistics settled before you leave.',
      answerParagraph:
        'Our ladies-only groups are for women travelling without a mahram, which current Saudi rules allow. A female guide accompanies the group for the whole itinerary, accommodation is shared between women in the group and confirmed by name before departure, and there is a clear way for family at home to reach the group at any time.',
      cardImage: media.heroLadies,
      whatsappPrefill: PREFILL.ladies,
      cardHighlights: items('Female guide for the whole trip', 'Rooms confirmed by name before travel', 'Family contact protocol'),
      hotelPartners: todoHotels,
      airlines: todoAirlines,
    },
  })

  const group = await payload.create({
    collection: 'packages',
    data: {
      name: 'Group & Custom',
      slug: 'group',
      kind: 'group',
      order: 5,
      summary: 'Schools, companies, mosques and extended families. Your own dates, your own guide, your own pace.',
      answerParagraph:
        'For groups of ten or more we build the trip from scratch: dates, hotels, transport and Ziyarat to suit the group, a dedicated guide, and one point of contact on WhatsApp for the organiser.',
      cardImage: media.cardGroup,
      whatsappPrefill: PREFILL.group,
      cardHighlights: items('Private group with its own guide', 'Dates and pace set by you', 'One WhatsApp contact for the organiser'),
      variants: [
        { traveller: 'school', summary: 'A supervised school programme with safeguarding, first aid and a 24-hour group channel.' },
        { traveller: 'corporate', summary: 'A private itinerary for staff or clients, invoiced to the company.' },
      ],
    },
  })

  payload.logger.info('Seeded 5 packages')
  return { air: air.id, road: road.id, family: family.id, ladies: ladies.id, group: group.id }
}
