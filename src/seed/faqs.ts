import type { Payload } from 'payload'

import type { PageKey } from '../lib/page-keys'

type FaqCategory = 'visas' | 'booking' | 'air' | 'bus' | 'families' | 'ladies' | 'schools' | 'groups' | 'assistance' | 'contact'

interface FaqSeed {
  q: string
  a: string
  pages: PageKey[]
  cat: FaqCategory
  featured?: boolean
}

// 2026 guidance. Reviewed against the brief; keep current in the CMS as rules change.
const FAQS: FaqSeed[] = [
  {
    q: 'How long does an Umrah visa take from the UAE?',
    cat: 'visas',
    a: 'Usually 3 to 5 working days once we have your documents. The visa is now valid for a year with multiple entries, so apply as soon as you know you will travel.',
    pages: ['home', 'services-umrah-visa', 'packages-by-air', 'faqs'],
    featured: true,
  },
  {
    q: 'How early should I book my Umrah?',
    cat: 'booking',
    a: 'Three to four weeks ahead is comfortable for most dates. For Ramadan, Eid and school holidays, book six to eight weeks ahead: hotels near the Haram fill early and prices rise.',
    pages: ['home', 'packages-by-air', 'packages-by-road', 'faqs'],
    featured: true,
  },
  {
    q: 'Can a woman perform Umrah without a mahram from the UAE?',
    cat: 'ladies',
    a: 'Yes. Under current Saudi rules women may travel for Umrah without a mahram. Many choose our ladies-only group, which travels with a female guide and confirmed shared accommodation.',
    pages: ['home', 'packages-ladies-group', 'services-umrah-visa', 'faqs'],
    featured: true,
  },
  {
    q: 'Do you publish prices?',
    cat: 'booking',
    a: 'No. Prices move with dates, hotels and group size, so a fixed number online is usually wrong by the time you read it. Message us on WhatsApp with your dates and who is travelling, and we send a clear written quote the same day.',
    pages: ['home', 'packages-by-air', 'packages-by-road', 'faqs'],
    featured: true,
  },
  {
    q: 'What is included in a package?',
    cat: 'booking',
    a: 'Every package lists exactly what is in and what is not on its own page. As a rule: visa processing, hotels and transfers are included; flights are included on air packages; Ziyarat is included on the bus package and can be added to any other package. Meals and personal spending are not included unless stated.',
    pages: ['home', 'faqs'],
    featured: true,
  },
  {
    q: 'Can I combine tourism with Umrah?',
    cat: 'visas',
    a: 'Yes, on a Saudi tourist visa. It is multiple-entry, valid for a year with stays of up to 90 days, and lets you visit other Saudi cities before or after Umrah. We arrange it alongside your package.',
    pages: ['home', 'services-saudi-visa', 'faqs'],
    featured: true,
  },
  {
    q: 'Which airports do you fly from?',
    cat: 'air',
    a: 'Dubai, Sharjah and Abu Dhabi are all standard departure options. Flights land in Jeddah or Taif for Makkah-first itineraries, or Madinah for Madinah-first ones.',
    pages: ['packages-by-air', 'faqs'],
  },
  {
    q: 'How far are the hotels from the Haram?',
    cat: 'air',
    a: 'It depends on the tier. Premium hotels are within 300 metres of the Haram, Standard within 800 metres, and Economy hotels up to about 1.2 km away with a hotel shuttle. Your quotation names the hotel and its distance.',
    pages: ['packages-by-air', 'faqs'],
  },
  {
    q: 'Do you book the Haramain high-speed train?',
    cat: 'air',
    a: 'Yes. We can add Haramain train tickets between Jeddah, Makkah and Madinah to any package. It is faster and calmer than the road, and we handle the booking and seat allocation.',
    pages: ['packages-by-air', 'services-ziyarat', 'faqs'],
  },
  {
    q: 'How long is the bus journey from Dubai to Makkah?',
    cat: 'bus',
    a: 'About 36 hours each way, crossing into Saudi Arabia at Ghuwaifat–Batha, with scheduled stops for prayer, meals and rest. Exact timing depends on border processing on the day.',
    pages: ['packages-by-road', 'faqs'],
  },
  {
    q: 'Is the coach air-conditioned?',
    cat: 'bus',
    a: 'Yes. The coach is fully air-conditioned with comfortable seating for a long journey.',
    pages: ['packages-by-road'],
  },
  {
    q: 'What documents do I need for Umrah by bus?',
    cat: 'bus',
    a: 'A passport valid for at least six months, your UAE residence visa, an Emirates ID copy front and back, and a passport photo. Some nationalities also need a vaccination record.',
    pages: ['packages-by-road', 'services-umrah-visa', 'faqs'],
  },
  {
    q: 'Is the bus package suitable for elderly travellers?',
    cat: 'bus',
    a: 'It can be, though the length of the journey is worth discussing with us first if anyone in your group has mobility or health considerations. We are happy to talk through whether bus or air suits your family better.',
    pages: ['packages-by-road', 'services-special-assistance', 'faqs'],
  },
  {
    q: 'Do you stop for prayer and meals during the journey?',
    cat: 'bus',
    a: 'Meals during the coach journey are not included. We stop at convenient points along the way for rest and meals, scheduled around prayer times.',
    pages: ['packages-by-road'],
  },
  {
    q: 'Can I add Ziyarat or a Rawdah permit to the bus package?',
    cat: 'bus',
    a: 'Ziyarat is included. The Rawdah visit permit is different: it must be booked by each passenger individually through the Saudi Ministry’s official app before they travel. We cannot book it on your behalf, but if you have questions about the process we are happy to help on WhatsApp.',
    pages: ['packages-by-road'],
  },
  {
    q: 'How are family rates calculated?',
    cat: 'families',
    a: 'Per room, not per head. A family of four sharing a quad room pays for the room plus visas and, on air packages, flights. Children under two share a bed and are charged for visa and airfare only.',
    pages: ['packages-family', 'faqs'],
  },
  {
    q: 'Can you arrange connecting rooms or a cot?',
    cat: 'families',
    a: 'Yes, subject to the hotel. Tell us the ages of your children when you enquire and we will confirm connecting rooms, extra beds or a cot in writing before you pay a deposit.',
    pages: ['packages-family', 'faqs'],
  },
  {
    q: 'Who leads the ladies-only group?',
    cat: 'ladies',
    a: 'A female guide travels with the group for the whole itinerary, from the airport in the UAE to the return. She handles check-ins, leads the Ziyarat and is the first point of contact for anything at all.',
    pages: ['packages-ladies-group', 'faqs'],
  },
  {
    q: 'How is accommodation arranged in the ladies-only group?',
    cat: 'ladies',
    a: 'Rooms are shared between women in the group and confirmed by name before departure, not on arrival. Single rooms are available at a supplement.',
    pages: ['packages-ladies-group', 'faqs'],
  },
  {
    q: 'How long is the Umrah visa valid?',
    cat: 'visas',
    a: 'The Umrah visa is valid for one year from the date of issue and allows multiple entries. You can stay up to 90 days in total across all your visits. Each visit needs its own Umrah package and permit, which we arrange for you. The visa can’t be used during the Hajj season, from 1 Dhul Qadah to 13 Dhul Hijjah. Saudi visa rules change often, sometimes at short notice, so please message us on WhatsApp or call us on +971 4 280 7374 for the latest rules before you plan your trip.',
    pages: ['services-umrah-visa', 'faqs'],
  },
  {
    q: 'Can I get an Umrah visa without booking a package?',
    cat: 'visas',
    a: 'Yes. We process standalone Umrah visas for UAE residents who have arranged their own flights and hotels. You will get status updates by WhatsApp at each stage.',
    pages: ['services-umrah-visa', 'faqs'],
  },
  {
    q: 'Do I need a permit to visit the Rawdah?',
    cat: 'visas',
    a: 'Yes. Visits to the Rawdah at Masjid an-Nabawi require a digital permit booked in advance through the Saudi Ministry’s official app, by each pilgrim in their own account. We advise arranging it before you leave the UAE, and we are happy to answer questions about the process on WhatsApp.',
    pages: ['services-ziyarat', 'faqs'],
  },
  {
    q: 'What is the difference between an Umrah visa and a Saudi tourist visa?',
    cat: 'visas',
    a: 'Both are now valid for a year with multiple entries. The Umrah visa is for Umrah and Ziyarat, with up to 90 days in total across your visits, and each visit needs its own package and permit, which we arrange. The tourist visa also lets you travel elsewhere in Saudi Arabia, with stays of up to 90 days each time. Saudi visa rules change often, so check with us before you plan.',
    pages: ['services-saudi-visa', 'services-umrah-visa', 'faqs'],
  },
  {
    q: 'What supervision is in place on a school Umrah?',
    cat: 'schools',
    a: 'Experienced guides, male and female supervisors in the ratios your school specifies, first-aid support, and a group WhatsApp channel that stays open around the clock. We share the safeguarding plan with the school before any deposit is paid.',
    pages: ['services-school-umrah', 'faqs'],
  },
  {
    q: 'What age groups is the school programme suitable for?',
    cat: 'schools',
    a: 'We work with secondary school age and above and adapt the itinerary’s pace and guiding accordingly.',
    pages: ['services-school-umrah'],
  },
  {
    q: 'How do you handle medical information for students?',
    cat: 'schools',
    a: 'Through a separate confidential declaration form, stored securely and not transmitted in plain email.',
    pages: ['services-school-umrah'],
  },
  {
    q: 'Can the programme be linked to our Islamic Studies curriculum?',
    cat: 'schools',
    a: 'Yes. Tell us what themes you want the trip to reinforce and we will build the guiding sessions around them.',
    pages: ['services-school-umrah'],
  },
  {
    q: 'Can we split a corporate group across multiple departure dates?',
    cat: 'groups',
    a: 'Yes. For larger programmes we often recommend two or three cohorts, which also reduces operational risk.',
    pages: ['services-group-programmes'],
  },
  {
    q: 'Do you handle visa paperwork for all employees?',
    cat: 'groups',
    a: 'Yes. We collect documents through a coordinated process and submit in bulk. HR receives one status update covering the whole group.',
    pages: ['services-group-programmes'],
  },
  {
    q: 'Do you issue a single invoice for a corporate group?',
    cat: 'groups',
    a: 'Yes. One invoice, one payment, one contact throughout.',
    pages: ['services-group-programmes'],
  },
  {
    q: 'Do you arrange Umrah for participants who use wheelchairs?',
    cat: 'groups',
    a: 'Yes. Accessible transport, ground-floor rooms and assistance during Tawaf and Ziyarat are all arranged in advance. Please share mobility needs as early as possible.',
    pages: ['services-group-programmes'],
  },
  {
    q: 'Can you accommodate participants with autism?',
    cat: 'groups',
    a: 'We plan with sensory considerations in mind: quieter visiting times, shorter sessions, more predictable scheduling. Talk to us about your group’s specific profile and we will tell you honestly what we can arrange.',
    pages: ['services-group-programmes'],
  },
  {
    q: 'Can you coordinate medical appointments including dialysis during a group trip?',
    cat: 'groups',
    a: 'We arrange the logistics with licensed local providers: appointment timing, transport and a companion where needed. We do not provide medical care ourselves. Arrangements must be confirmed before departure, not on arrival.',
    pages: ['services-group-programmes'],
  },
  {
    q: 'Do families receive updates during a group trip?',
    cat: 'groups',
    a: 'Yes. We provide regular WhatsApp updates to a designated family contact throughout the journey.',
    pages: ['services-group-programmes'],
  },
  {
    q: 'Can you coordinate dialysis or other medical appointments in Makkah and Madinah?',
    cat: 'assistance',
    a: 'We arrange the logistics with licensed local providers: appointment timing, transport and a companion where needed. We do not provide medical care ourselves, and we ask for a short medical declaration so the arrangements are right.',
    pages: ['services-special-assistance', 'faqs'],
  },
  {
    q: 'Do you provide wheelchairs and airport assistance?',
    cat: 'assistance',
    a: 'Yes. We arrange wheelchair support at Dubai, Jeddah and Madinah airports, in the hotels and for Tawaf, plus meet-and-assist on arrival. Tell us what is needed and we will confirm it in writing.',
    pages: ['services-special-assistance', 'packages-family', 'faqs'],
  },
  {
    q: 'What is the fastest way to reach you?',
    cat: 'contact',
    a: 'WhatsApp. A member of the team replies, usually within the hour during the day. The number is at the top of every page.',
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
        category: faq.cat,
        featured: Boolean(faq.featured),
        order: order++,
      },
    })
  }
  payload.logger.info(`Seeded ${FAQS.length} FAQs`)
}
