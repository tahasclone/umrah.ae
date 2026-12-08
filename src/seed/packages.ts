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
const airlines = [
  { name: 'Emirates' },
  { name: 'Etihad' },
  { name: 'Saudia' },
  { name: 'flydubai' },
  { name: 'Air Arabia' },
  { name: 'flynas' },
  { name: 'flyadeal' },
]

export async function seedPackages(payload: Payload, media: MediaMap): Promise<PackageIds> {
  const air = await payload.create({
    collection: 'packages',
    data: {
      name: 'Umrah by Air',
      slug: 'by-air',
      kind: 'air',
      order: 1,
      summary: 'Fly from Dubai, Sharjah or Abu Dhabi, stay close to the Haram, and let us handle visas, transfers and Ziyarat.',
      answerParagraph:
        'Umrah by Air is a complete package for pilgrims flying from the UAE: return flights, Umrah visa, hotels in Makkah and Madinah, private transfers and guided Ziyarat, planned around the number of nights you have. We book flights from Dubai International, Sharjah International and Abu Dhabi International. Makkah-first itineraries land at Jeddah or Taif; Madinah-first itineraries land at Madinah International. Tell us your preference when you enquire. Most air packages run from 5 to 10 nights and suit families, first-time pilgrims and anyone who wants the journey to be short and unhurried.',
      cardImage: media.cardAir,
      whatsappPrefill: PREFILL.air,
      cardHighlights: items('Return flights and visa handled', 'Hotels chosen by distance from the Haram', 'Private transfers, with Ziyarat available'),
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
          distanceMakkah: 'up to about 1.2 km from the Haram, with hotel shuttle',
          hotelMadinah: 'Three-star hotel',
          hotelMadinahStars: 3,
          distanceMadinah: 'within 700 m of Masjid an-Nabawi',
          transport: 'Shared coach transfers, hotel shuttle to the Haram',
          inclusions: items('Return flights', 'Umrah visa', 'Airport transfers', 'Group Ziyarat available on request', 'WhatsApp support throughout'),
          whatsappPrefill: 'Hello, I would like a quote for Umrah by Air from the UAE. Ref: Air-Economy',
        },
        {
          name: 'Standard',
          bestFor: 'The one most families choose: close to the Haram, quiet rooms, no rush.',
          hotelMakkah: 'Four-star hotel',
          hotelMakkahStars: 4,
          distanceMakkah: 'within 800 m of the Haram',
          hotelMadinah: 'Four-star hotel',
          hotelMadinahStars: 4,
          distanceMadinah: 'within 400 m of Masjid an-Nabawi',
          transport: 'Private transfers, walk to the Haram',
          inclusions: items('Return flights', 'Umrah visa', 'Private airport and inter-city transfers', 'Guided Ziyarat available on request', 'Daily breakfast', 'WhatsApp support throughout'),
          whatsappPrefill: 'Hello, I would like a quote for Umrah by Air from the UAE. Ref: Air-Standard',
        },
        {
          name: 'Premium',
          bestFor: 'For those who want to step out of the lobby and into the Haram.',
          hotelMakkah: 'Five-star hotel facing the Haram',
          hotelMakkahStars: 5,
          distanceMakkah: 'within 300 m of the Haram',
          hotelMadinah: 'Five-star hotel by the Prophet’s Mosque',
          hotelMadinahStars: 5,
          distanceMadinah: 'within 200 m of Masjid an-Nabawi',
          transport: 'Private car with driver, Haramain train between cities',
          inclusions: items('Return flights, business class on request', 'Umrah visa', 'Private transfers', 'Private Ziyarat with a guide', 'Half board', 'Meet and assist at Jeddah', 'WhatsApp support throughout'),
          whatsappPrefill: 'Hello, I would like a quote for Umrah by Air from the UAE. Ref: Air-Premium',
        },
      ],
      durations: [
        {
          nights: 5,
          label: 'Long weekend',
          split: '3 nights Makkah, 2 nights Madinah',
          note: 'Enough for Umrah, one full day of Ziyarat in each city, and time in the Haram without rushing.',
          itinerary: [
            { dayNumber: 1, title: 'Fly to Jeddah (Makkah-first) or Madinah (Madinah-first), transfer to your hotel', city: 'Makkah', description: 'Meet at the airport in the UAE, ihram before landing, private transfer to your hotel and, if you wish, your first Umrah that evening.' },
            { dayNumber: 2, title: 'Umrah and rest', city: 'Makkah', description: 'Complete Umrah with the group or on your own. The rest of the day is yours.' },
            { dayNumber: 3, title: 'Makkah Ziyarat', city: 'Makkah', description: 'Jabal al-Nour, Jabal Thawr, Mina, Arafat and Muzdalifah with a guide who explains what you are seeing.' },
            { dayNumber: 4, title: 'Travel to Madinah, Madinah Ziyarat', city: 'Madinah', description: 'Morning train or car to Madinah, then Masjid Quba, Masjid Qiblatain and Mount Uhud in the afternoon. Maghrib at the Prophet’s Mosque.' },
            { dayNumber: 5, title: 'Madinah', city: 'Madinah', description: 'Morning at Masjid an-Nabawi, the Rawdah for those with permits, and an unhurried afternoon in the city.' },
            { dayNumber: 6, title: 'Return home', city: 'Madinah', description: 'Fajr and a quiet morning at Masjid an-Nabawi, then transfer to Madinah airport and fly back to the UAE.' },
          ],
        },
        {
          nights: 7,
          label: 'The usual choice',
          split: '4 nights Makkah, 3 nights Madinah',
          note: 'A comfortable pace with a rest day in each city. Our most requested length.',
          itinerary: [
            { dayNumber: 1, title: 'Fly to Jeddah (Makkah-first) or Madinah (Madinah-first), transfer to your hotel', city: 'Makkah', description: 'Meet at the airport in the UAE, ihram before landing, private transfer to your hotel and, if you wish, your first Umrah that evening.' },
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
            { dayNumber: 1, title: 'Fly to Jeddah (Makkah-first) or Madinah (Madinah-first), transfer to your hotel', city: 'Makkah', description: 'Meet at the airport in the UAE, ihram before landing, private transfer to your hotel and, if you wish, your first Umrah that evening.' },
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
            { dayNumber: 1, title: 'Fly to Jeddah (Makkah-first) or Madinah (Madinah-first), transfer to your hotel', city: 'Makkah', description: 'Meet at the airport in the UAE, ihram before landing, private transfer to your hotel and, if you wish, your first Umrah that evening.' },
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
        'Return economy flights from Dubai, Sharjah or Abu Dhabi',
        'Umrah visa processing with WhatsApp status updates',
        'Hotels in Makkah and Madinah as described in your tier',
        'Airport and inter-city transfers',
        'Guided Ziyarat where included in your tier (Premium), or added on request',
        'A named contact on WhatsApp for the whole trip',
      ),
      exclusions: items('Meals unless stated in your tier', 'Personal spending and laundry', 'Travel insurance (we can arrange it)', 'Haramain train unless in Premium'),
      hotelPartners: todoHotels,
      airlines,
      // No fixed dates on the site (brief item 4): quotes and dates go through WhatsApp.
      departures: [],
    },
  })

  const road = await payload.create({
    collection: 'packages',
    data: {
      name: 'Umrah by Bus',
      slug: 'by-road',
      kind: 'road',
      order: 2,
      summary: 'One simple coach package from Sharjah, Dubai and Abu Dhabi: 8 nights, 6 in Makkah and 2 in Madinah.',
      answerParagraph:
        'Umrah by bus leaves from Sharjah, Dubai and Abu Dhabi by air-conditioned coach and reaches Makkah in about 36 hours, crossing into Saudi Arabia at Ghuwaifat\u2013Batha, with scheduled stops for prayer, meals and rest and a guide for the full journey. The package runs for 8 hotel nights, 6 in Makkah and 2 in Madinah, within an 11-day trip that includes two nights on the coach, and covers hotel accommodation, the Umrah visa, transfers and Ziyarat in both cities. It is one package. We have kept it simple because the bus journey has a natural rhythm: six nights in Makkah is enough to perform Umrah, rest and do Ziyarat properly, and two nights in Madinah allows for the Prophet\u2019s Mosque and the surrounding sites without a hurried departure.',
      cardImage: media.cardRoad,
      whatsappPrefill: PREFILL.road,
      cardHighlights: items('One coach, one hotel standard, one price', '8 nights: 6 in Makkah, 2 in Madinah', 'Rest and meal stops, and a guide on board'),
      variants: [
        { traveller: 'solo', summary: 'A sociable way to travel: you join a group of pilgrims from the first stop.' },
        { traveller: 'family', summary: 'Families sit together and we plan stops around children and older relatives.' },
      ],
      durations: [
        {
          nights: 8,
          label: 'The bus package',
          split: '6 nights Makkah, 2 nights Madinah',
          note: 'There are no tiers to choose between. The 8 nights are hotel nights within an 11-day trip, with two nights spent on the coach. The coach is comfortable, air-conditioned and equipped for a long journey. Everything listed below is included in the quote we send you on WhatsApp.',
          itinerary: [
            { dayNumber: 1, title: 'Depart the UAE by coach', city: 'Transit', description: 'Boarding in Sharjah, Dubai and Abu Dhabi. Overnight on the bus, with stops for prayer, meals and rest, and the border crossing at Ghuwaifat\u2013Batha.' },
            { dayNumber: 2, title: 'Arrive in Makkah', city: 'Transit', description: 'Evening arrival and hotel check-in. Perform Umrah that night with the guide, or rest and perform it in the morning.' },
            { dayNumber: 3, title: 'Umrah and rest', city: 'Makkah', description: 'Complete Umrah if you have not already. The rest of the day is yours.' },
            { dayNumber: 4, title: 'Makkah Ziyarat', city: 'Makkah', description: 'Jabal al-Nour, Jabal Thawr, Mina, Arafat and Muzdalifah, with a guide who explains what you are seeing.' },
            { dayNumber: 5, dayLabel: 'Days 5\u20137', title: 'Free days at the Haram', city: 'Makkah', description: 'Many pilgrims perform a second Umrah from Masjid Aisha.' },
            { dayNumber: 8, title: 'Coach to Madinah', city: 'Transit', description: 'Morning departure, then afternoon Ziyarat: Masjid Quba, Mount Uhud and Masjid Qiblatain. Maghrib at Masjid an-Nabawi.' },
            { dayNumber: 9, title: 'Madinah', city: 'Madinah', description: 'Morning at Masjid an-Nabawi. Rawdah visit for those who booked their permit in advance.' },
            { dayNumber: 10, dayLabel: 'Days 10\u201311', title: 'Return to the UAE', city: 'Transit', description: 'Coach home with the same stops along the way, arriving in your boarding city. Exact times depend on border processing.' },
          ],
        },
      ],
      inclusions: items(
        'Return coach travel from Sharjah, Dubai or Abu Dhabi, with scheduled rest and meal stops',
        'Umrah visa processing with WhatsApp status updates',
        'Hotel accommodation in Makkah and Madinah',
        'Coach transfer from Makkah to Madinah',
        'A guide for the full journey',
        'Guided Ziyarat in Makkah and Madinah',
        'A named contact on WhatsApp from departure to return',
      ),
      exclusions: items(
        'Meals during the coach journey are not included. We stop at convenient points along the way for rest and meals.',
        'Personal spending',
        'Travel insurance, available on request',
        'Rawdah visit permit: this must be booked by each passenger individually through the Saudi Ministry\u2019s official app before travel. We can answer questions about the process but cannot book it on your behalf.',
      ),
      hotelPartners: todoHotels,
      coachOperator: 'TODO: coach operator name',
      // Coaches run regularly; no fixed dates are published. The section's empty state
      // sends visitors to WhatsApp for the next open dates.
      departures: [],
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
        'Our family packages take either the air or bus journey and reshape it around who is travelling: connecting rooms or a quad room confirmed before departure, a cot where needed, shorter Ziyarat days, flexible prayer timings, and wheelchair or medical support for older relatives. Family rates are per room, not per head.',
      cardImage: media.heroFamily,
      whatsappPrefill: PREFILL.family,
      cardHighlights: items('Connecting rooms and cots arranged', 'Slower pace with rest built in', 'Support for elderly relatives'),
      hotelPartners: todoHotels,
      airlines,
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
        'Our ladies-only groups are for women travelling without a mahram, and for any woman who would rather travel in an all-women group. A female guide accompanies the group for the whole itinerary, accommodation is shared between women in the group and confirmed by name before departure, and there is a clear way for family at home to reach the group at any time.',
      cardImage: media.heroLadies,
      whatsappPrefill: PREFILL.ladies,
      cardHighlights: items('Female guide for the whole trip', 'Rooms confirmed by name before travel', 'Family contact protocol'),
      hotelPartners: todoHotels,
      airlines,
    },
  })

  const group = await payload.create({
    collection: 'packages',
    data: {
      name: 'Group & Custom',
      slug: 'group',
      kind: 'group',
      order: 5,
      summary: 'Corporate groups, associations and People of Determination. Your own dates, your own guide, your own pace.',
      answerParagraph:
        'We arrange tailored Umrah programmes for corporate groups and for associations supporting People of Determination, welfare societies and autism support organisations. Every group is different. We plan the itinerary, the logistics and the support around your group’s specific needs, then handle visas, transport, hotels and on-ground coordination from one point of contact. Group programmes start from 10 travellers.',
      cardImage: media.cardGroup,
      whatsappPrefill: PREFILL.group,
      cardHighlights: items('Private group with its own guide', 'Dates and pace set by you', 'One WhatsApp contact for the organiser'),
      variants: [
        { traveller: 'school', summary: 'A supervised school programme with safeguarding, first aid and a 24-hour group channel.' },
        { traveller: 'corporate', summary: 'A private itinerary for staff or clients, invoiced to the company.' },
      ],
      durations: [
        {
          nights: 5,
          label: 'The group sample package',
          split: '3 nights Makkah, 2 nights Madinah',
          note: 'Our most popular group itinerary. Compact enough for a corporate reward trip without extended leave, and paced carefully enough to suit groups with additional needs. No prices online: all group quotes are provided on WhatsApp based on group size, hotel tier and travel dates.',
          itinerary: [
            { dayNumber: 1, title: 'Depart the UAE', city: 'Transit', description: 'Fly from Dubai, Sharjah or Abu Dhabi to Jeddah or Madinah depending on your itinerary direction, then transfer to the hotel.' },
            { dayNumber: 2, title: 'Umrah in Makkah', city: 'Makkah', description: 'Umrah on the first evening or this morning, together with the guide. Rest and reflection in the afternoon.' },
            { dayNumber: 3, title: 'Makkah Ziyarat', city: 'Makkah', description: 'Guided visit to Jabal al-Nour, Jabal Thawr, Mina, Arafat and Muzdalifah, with the significance of each site explained.' },
            { dayNumber: 4, title: 'Transfer to Madinah', city: 'Madinah', description: 'Afternoon Ziyarat: Masjid Quba, Masjid Qiblatain and Mount Uhud. Maghrib at Masjid an-Nabawi.' },
            { dayNumber: 5, title: 'Madinah', city: 'Madinah', description: 'Morning at Masjid an-Nabawi, the Rawdah for those with permits, and an unhurried afternoon in the city.' },
            { dayNumber: 6, title: 'Return home', city: 'Madinah', description: 'A last morning at the mosque, then the return flight to the UAE.' },
          ],
        },
      ],
    },
  })

  payload.logger.info('Seeded 5 packages')
  return { air: air.id, road: road.id, family: family.id, ladies: ladies.id, group: group.id }
}
