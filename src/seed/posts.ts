import type { Payload } from 'payload'

import { PREFILL, type MediaMap } from './helpers'
import { bulletList, heading, paragraph, richTextRoot, type LexicalNode } from './lexical'

/** Paragraph with one inline link. Keeps the Lexical shape minimal. */
function paragraphWithLink(before: string, linkText: string, href: string, after: string): LexicalNode {
  const text = (t: string) => ({ type: 'text', text: t, version: 1, format: 0, style: '', mode: 'normal', detail: 0 })
  return {
    type: 'paragraph',
    version: 1,
    format: '',
    indent: 0,
    direction: 'ltr',
    textFormat: 0,
    textStyle: '',
    children: [
      text(before),
      {
        type: 'link',
        version: 3,
        format: '',
        indent: 0,
        direction: 'ltr',
        fields: { linkType: 'custom', url: href, newTab: false },
        children: [text(linkText)],
      },
      text(after),
    ],
  }
}

export async function seedPosts(payload: Payload, media: MediaMap) {
  const posts = [
    {
      title: 'Umrah Visa Rules 2026: What UAE Residents Need to Know',
      slug: 'umrah-visa-rules-2026-uae-residents',
      excerpt:
        'The Umrah visa for UAE residents now carries a 30-day entry window and is best applied for about three weeks before you fly. Here is what changed and what to prepare.',
      image: media.insightIhram,
      whatsappPrefill: 'Hello, I read your 2026 visa rules guide and would like help with my Umrah visa. Ref: Insights-umrah-visa-rules-2026-uae-residents',
      body: richTextRoot([
        paragraph(
          'If you are a UAE resident planning Umrah in 2026, three things matter most: your Umrah visa must be used to enter Saudi Arabia within 30 days of issue, applications should be made roughly three weeks before departure, and you will need a copy of your Emirates ID (front and back) alongside your passport. Processing takes 3 to 5 working days. Everything else is detail, and it follows below.',
        ),
        heading('What changed for 2026'),
        paragraph(
          'The main change, in force since early November 2025, is timing. In earlier years agencies applied for visas as soon as a booking was made, sometimes months ahead. Under current guidance the visa is tied to a 30-day entry window, so applying early no longer helps and can cause a visa to lapse before travel. We now apply about three weeks before your departure date, which leaves room for any query from the Saudi side without risking the window.',
        ),
        paragraph(
          'The second change is documentation. The Emirates ID copy is now requested for UAE residents alongside the passport and residence visa. It is a small thing, and it is the item most often missing from the first set of documents people send us.',
        ),
        heading('Documents you will need'),
        bulletList([
          'Passport with at least six months validity from your travel date',
          'UAE residence visa page',
          'Emirates ID, front and back',
          'One passport photograph on a white background',
          'Vaccination record where required for your nationality',
        ]),
        heading('How long it takes'),
        paragraph(
          'From the moment we have a complete set of documents, an Umrah visa is usually issued within 3 to 5 working days. We send a WhatsApp update when the application is submitted, when it is approved, and when the visa document is ready. If anything is queried, you hear about it the same day.',
        ),
        heading('Umrah visa or tourist visa?'),
        paragraphWithLink(
          'If you want to combine Umrah with time elsewhere in Saudi Arabia, or you may travel more than once in the year, a ',
          'Saudi tourist visa',
          '/services/saudi-visa',
          ' can be the better choice. It is multiple-entry and valid for a year with stays of up to 90 days. For a single, focused trip the Umrah visa is simpler and cheaper.',
        ),
        heading('Travelling as a woman without a mahram'),
        paragraphWithLink(
          'Current rules allow women to perform Umrah without a mahram. Nothing extra is needed on the visa application. Many women prefer to travel in our ',
          'ladies-only group',
          '/packages/ladies-group',
          ', which has a female guide and shared rooms confirmed before departure.',
        ),
        heading('What we do'),
        paragraphWithLink(
          'We process standalone Umrah visas as well as visas within packages. If you already have flights and hotels, send us your documents on WhatsApp and we will take it from there. Details are on the ',
          'Umrah visa page',
          '/services/umrah-visa',
          '.',
        ),
      ]),
    },
    {
      title: 'Complete Umrah Checklist for UAE Residents',
      slug: 'umrah-checklist-uae-residents',
      excerpt:
        'A practical checklist for pilgrims leaving from the UAE: what to sort three weeks out, one week out, the night before, and what to pack.',
      image: media.insightChecklist,
      whatsappPrefill: 'Hello, I am working through your Umrah checklist and would like a quote. Ref: Insights-umrah-checklist-uae-residents',
      body: richTextRoot([
        paragraph(
          'The short version: three weeks before you travel, have your visa in progress and your hotel and transport confirmed in writing. Book your Rawdah permit as soon as slots open for your Madinah dates. One week before, pack ihram, medication and copies of documents. The night before, charge your phone, check your Rawdah permit is saved on it, and sleep. The full checklist follows.',
        ),
        heading('Three weeks before'),
        bulletList([
          'Send passport, residence visa and Emirates ID copies for the visa application',
          'Confirm your dates, hotel names and distances from the Haram in writing',
          'Check vaccinations required for your nationality',
          'Arrange travel insurance, or ask us to',
        ]),
        heading('One week before'),
        bulletList([
          'Book your Rawdah visit permit as soon as slots open for your Madinah dates',
          'Ihram for men: two unstitched white cloths, a belt, sandals',
          'For women: loose, modest clothing that is comfortable in heat, and a spare abaya',
          'Regular medication in original packaging with a copy of the prescription',
          'Printed and digital copies of passport, visa, hotel bookings and our WhatsApp number',
          'A small bag for the Haram: water bottle, prayer mat, tasbih, a light shawl',
        ]),
        heading('The night before'),
        bulletList([
          'Charge your phone and a power bank',
          'Download offline maps of Makkah and Madinah',
          'Set your intention and read through the rites once, calmly',
          'Sleep. The first day is long.',
        ]),
        heading('At the airport or on the coach'),
        paragraphWithLink(
          'If you are flying, most pilgrims put on ihram before boarding or in the airport, since the miqat is passed in the air. On the coach, we stop at the miqat. Our guide will tell you when. If you are travelling with older relatives or anyone who needs a wheelchair, tell us in advance and we arrange ',
          'special assistance',
          '/services/special-assistance',
          ' at every airport and hotel.',
        ),
        heading('Once you arrive'),
        paragraphWithLink(
          'Rest first, then Umrah. There is no reward for rushing. Our ',
          'guided Ziyarat',
          '/services/ziyarat',
          ' days are planned so you have time in the Haram every day, not just on the schedule.',
        ),
      ]),
    },
    {
      title: 'How to Get Your Rawdah Visit Permit: A Guide for UAE Pilgrims',
      slug: 'rawdah-visit-permit-guide-uae',
      excerpt:
        'Visiting the Rawdah at Masjid an-Nabawi now needs a free digital permit booked in advance through the Saudi Ministry’s official permit app. Here is how to do it yourself from the UAE.',
      image: media.insightPermit,
      whatsappPrefill: 'Hello, I have a question about the Rawdah visit permit for my Madinah stay. Ref: Insights-rawdah-visit-permit-guide-uae',
      body: richTextRoot([
        paragraph(
          'To visit the Rawdah in Madinah you need a free digital permit, booked in advance through the Saudi Ministry’s official app, for a specific date and time slot. Slots open a few days ahead and are limited, so book as soon as your Madinah dates are fixed. It takes about ten minutes on your phone. The booking must be made by each pilgrim in their own account: it uses your own passport details, and no one can do it for you.',
        ),
        heading('Before you start'),
        bulletList([
          'Your passport details and the visa you will be entering on',
          'A UAE or Saudi mobile number that can receive a verification code',
          'Your Madinah hotel dates, so you can pick a slot while you are there',
        ]),
        heading('Step by step'),
        bulletList([
          'Install the Saudi Ministry’s official app (search for it on the App Store or Google Play) and create an account with your own passport details.',
          'Verify your phone number and email.',
          'Choose the Rawdah visit permit and select the date and slot that fits your Madinah stay.',
          'Add each person in your group who needs a permit. Children need their own.',
          'Save the permit to your phone. It is checked at the entrance to the Rawdah.',
        ]),
        heading('Things people get wrong'),
        paragraph(
          'The most common problem is leaving it until you land. Slots for popular times go quickly, especially in Ramadan and school holidays. The second is booking a slot that clashes with your Ziyarat day. Tell us your permit time and we plan around it.',
        ),
        paragraph(
          'Each pilgrim can book one Rawdah permit a year, and a visit lasts about ten minutes. If you cannot make your slot, cancel it in the app well ahead of time: a missed booking that was not cancelled can stop you booking again for a year.',
        ),
        heading('If you get stuck'),
        paragraph(
          'If you get stuck at any point, message us on WhatsApp and we will talk you through it. The booking itself must be completed in your own account, as it requires your passport details and a verification code sent to your own phone.',
        ),
        paragraphWithLink(
          'If you are still deciding on dates, our ',
          'Umrah by Air',
          '/packages/by-air',
          ' page sets out how the Madinah days usually fall, and the road package works the same way.',
        ),
        paragraphWithLink(
          'Rawdah permits are one part of a good Madinah visit. Our ',
          'guided Ziyarat',
          '/services/ziyarat',
          ' covers Quba, Qiblatain and Uhud with someone who explains why each place matters.',
        ),
      ]),
    },
  ]

  // Author record for the founder; article bylines and JSON-LD link to the author page.
  const irshad = await payload.create({
    collection: 'authors',
    data: {
      name: 'Irshad Ali Khan',
      slug: 'irshad-ali-khan',
      role: 'Founder, umrah.ae',
      photo: media.founder,
      bio: 'Irshad Ali Khan has spent thirty-three years in travel across the UAE, Oman, Saudi Arabia and India, and has worked in Umrah tourism since the early 2000s.',
      credentials:
        'Former head of sales for Saudia across the UAE and Oman. Founder of Across Gulf Voyages Travel and Tourism LLC, a DET-licensed Dubai travel agency (licence no. 1566795).',
      linkedin: 'https://www.linkedin.com/in/irshadalikhan/',
    },
  })

  const now = Date.now()
  const created: number[] = []
  for (const [i, post] of posts.entries()) {
    const doc = await payload.create({
      collection: 'posts',
      data: {
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        section: 'planning',
        sortOrder: i + 1,
        body: post.body,
        featuredImage: post.image,
        publishedAt: new Date(now - i * 4 * 86400000).toISOString(),
        whatsappPrefill: post.whatsappPrefill || PREFILL.default,
        author: irshad.id,
        authorIsFounder: true,
        featured: i === 0,
      },
    })
    created.push(doc.id)
  }

  // Hub controls: the three live articles are the hand-picked planning row for now.
  await payload.updateGlobal({
    slug: 'insightsHub',
    data: { planningPicks: created },
  })

  payload.logger.info(`Seeded ${posts.length} insights + author`)
}
