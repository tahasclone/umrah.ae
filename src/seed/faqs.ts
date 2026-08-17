import type { Payload } from 'payload'

import type { PageKey } from '../lib/page-keys'

interface FaqSeed {
  q: string
  a: string
  pages: PageKey[]
  featured?: boolean
}

// 2026 guidance. Reviewed against the brief; keep current in the CMS as rules change.
const FAQS: FaqSeed[] = [
  {
    q: 'How long does an Umrah visa take from the UAE?',
    a: 'Usually 3 to 5 working days once we have your documents. We recommend applying about three weeks before you travel so there is room for any query from the Saudi side.',
    pages: ['home', 'services-umrah-visa', 'packages-by-air', 'faqs'],
    featured: true,
  },
  {
    q: 'How early should I book my Umrah?',
    a: 'Three to four weeks ahead is comfortable for most dates. For Ramadan, Eid and school holidays, book six to eight weeks ahead: hotels near the Haram fill early and prices rise.',
    pages: ['home', 'packages-by-air', 'packages-by-road', 'faqs'],
    featured: true,
  },
  {
    q: 'Can a woman perform Umrah without a mahram from the UAE?',
    a: 'Yes. Under current Saudi rules women may travel for Umrah without a mahram. Many choose our ladies-only group, which travels with a female guide and confirmed shared accommodation.',
    pages: ['home', 'packages-ladies-group', 'services-umrah-visa', 'faqs'],
    featured: true,
  },
  {
    q: 'Do you publish prices?',
    a: 'No. Prices move with dates, hotels and group size, so a fixed number online is usually wrong by the time you read it. Message us on WhatsApp with your dates and who is travelling, and we send a clear written quote the same day.',
    pages: ['home', 'packages-by-air', 'packages-by-road', 'faqs'],
    featured: true,
  },
  {
    q: 'What is included in a package?',
    a: 'Every package lists exactly what is in and what is not on its own page. As a rule: visa processing, hotels, transfers and Ziyarat are included; flights are included on air packages; meals and personal spending are not unless stated.',
    pages: ['home', 'faqs'],
    featured: true,
  },
  {
    q: 'Can I combine tourism with Umrah?',
    a: 'Yes, on a Saudi tourist visa. It is multiple-entry, valid for a year with stays of up to 90 days, and lets you visit other Saudi cities before or after Umrah. We arrange it alongside your package.',
    pages: ['home', 'services-saudi-visa', 'faqs'],
    featured: true,
  },
  {
    q: 'Which airports do you fly from?',
    a: 'Dubai and Abu Dhabi are the usual departure points, with Sharjah on request. Flights land in Jeddah for Makkah-first itineraries or Madinah for Madinah-first ones.',
    pages: ['packages-by-air', 'faqs'],
  },
  {
    q: 'How far are the hotels from the Haram?',
    a: 'It depends on the tier. Premium hotels are within about 300 metres of the Haram, Standard within roughly 800 metres, and Economy hotels are a short shuttle or 15 minute walk away. Each tier states the distance on the package page.',
    pages: ['packages-by-air', 'packages-by-road', 'faqs'],
  },
  {
    q: 'Do you book the Haramain high-speed train?',
    a: 'Yes. We can add Haramain train tickets between Jeddah, Makkah and Madinah to any package. It is faster and calmer than the road, and we handle the booking and seat allocation.',
    pages: ['packages-by-air', 'services-ziyarat', 'faqs'],
  },
  {
    q: 'How long is the coach journey from Dubai to Makkah?',
    a: 'Around 20 to 24 hours including border formalities and rest stops. Coaches leave in the evening so most of the drive is overnight, and we stop for prayers and meals along the way.',
    pages: ['packages-by-road', 'faqs'],
  },
  {
    q: 'What documents do I need for Umrah by road?',
    a: 'A passport valid for at least six months, your UAE residence visa, an Emirates ID copy front and back, a passport photo, and the Saudi visa we arrange for you. Some nationalities also need a vaccination record.',
    pages: ['packages-by-road', 'services-umrah-visa', 'faqs'],
  },
  {
    q: 'Are the coaches comfortable for older travellers?',
    a: 'Yes. We use modern coaches with reclining seats, air conditioning and a toilet on board, and we plan rest stops every three to four hours. If someone in your group has mobility needs, tell us and we will arrange the right seat and support.',
    pages: ['packages-by-road', 'services-special-assistance', 'faqs'],
  },
  {
    q: 'How are family rates calculated?',
    a: 'Per room, not per head. A family of four sharing a quad room pays for the room plus visas and, on air packages, flights. Children under two share a bed and are charged for visa and airfare only.',
    pages: ['packages-family', 'faqs'],
  },
  {
    q: 'Can you arrange connecting rooms or a cot?',
    a: 'Yes, subject to the hotel. Tell us the ages of your children when you enquire and we will confirm connecting rooms, extra beds or a cot in writing before you pay anything.',
    pages: ['packages-family', 'faqs'],
  },
  {
    q: 'Who leads the ladies-only group?',
    a: 'A female guide travels with the group for the whole itinerary, from the airport in the UAE to the return. She handles check-ins, leads the Ziyarat and is the first point of contact for anything at all.',
    pages: ['packages-ladies-group', 'faqs'],
  },
  {
    q: 'How is accommodation arranged in the ladies-only group?',
    a: 'Rooms are shared between women in the group and confirmed by name before departure, not on arrival. Single rooms are available at a supplement.',
    pages: ['packages-ladies-group', 'faqs'],
  },
  {
    q: 'What is the 30-day entry window on the Umrah visa?',
    a: 'Once your Umrah visa is issued you must enter Saudi Arabia within 30 days. That is why we time the application to your departure rather than applying as early as possible.',
    pages: ['services-umrah-visa', 'faqs'],
  },
  {
    q: 'Can I get an Umrah visa without booking a package?',
    a: 'Yes. We process standalone Umrah visas for UAE residents who have arranged their own flights and hotels. You will get status updates by WhatsApp at each stage.',
    pages: ['services-umrah-visa', 'faqs'],
  },
  {
    q: 'Do I need a permit to visit the Rawdah?',
    a: 'Yes. Visits to the Rawdah at Masjid an-Nabawi require a digital permit booked in advance through the official Nusuk app. We advise arranging it before you leave the UAE and are happy to walk you through it on WhatsApp.',
    pages: ['services-ziyarat', 'faqs'],
  },
  {
    q: 'What is the difference between an Umrah visa and a Saudi tourist visa?',
    a: 'The Umrah visa is single-purpose and valid for 30 days from entry. The tourist visa is multiple-entry, valid for a year with stays of up to 90 days, and lets you perform Umrah as well as travel elsewhere in the country.',
    pages: ['services-saudi-visa', 'services-umrah-visa', 'faqs'],
  },
  {
    q: 'What supervision is in place on a school Umrah?',
    a: 'Licensed guides, male and female supervisors in the ratios your school specifies, first-aid support, and a group WhatsApp channel that stays open around the clock. We share the safeguarding plan with the school before any deposit is paid.',
    pages: ['services-school-umrah', 'faqs'],
  },
  {
    q: 'Can you coordinate dialysis or other medical appointments in Makkah and Madinah?',
    a: 'We arrange the logistics with licensed local providers: appointment timing, transport and a companion where needed. We do not provide medical care ourselves, and we ask for a short medical declaration so the arrangements are right.',
    pages: ['services-special-assistance', 'faqs'],
  },
  {
    q: 'Do you provide wheelchairs and airport assistance?',
    a: 'Yes. We arrange wheelchair support at Dubai, Jeddah and Madinah airports, in the hotels and for Tawaf, plus meet-and-assist on arrival. Tell us what is needed and we will confirm it in writing.',
    pages: ['services-special-assistance', 'packages-family', 'faqs'],
  },
  {
    q: 'What is the fastest way to reach you?',
    a: 'WhatsApp. A member of the team replies, usually within the hour during the day. The number is at the top of every page and on the floating button.',
    pages: ['contact', 'faqs'],
  },
]

export async function seedFaqs(payload: Payload) {
  let order = 0
  for (const faq of FAQS) {
    await payload.create({
      collection: 'faqs',
      data: {
        question: faq.q,
        answer: faq.a,
        pageKeys: faq.pages,
        featured: Boolean(faq.featured),
        order: order++,
      },
    })
  }
  payload.logger.info(`Seeded ${FAQS.length} FAQs`)
}
