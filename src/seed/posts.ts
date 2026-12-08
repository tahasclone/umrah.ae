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

/** Paragraph from alternating text and {text, href} link segments. */
function paragraphWithLinks(parts: (string | { text: string; href: string })[]): LexicalNode {
  const text = (t: string) => ({ type: 'text', text: t, version: 1, format: 0, style: '', mode: 'normal', detail: 0 })
  return {
    type: 'paragraph',
    version: 1,
    format: '',
    indent: 0,
    direction: 'ltr',
    textFormat: 0,
    textStyle: '',
    children: parts.map((p) =>
      typeof p === 'string'
        ? text(p)
        : {
            type: 'link',
            version: 3,
            format: '',
            indent: 0,
            direction: 'ltr',
            fields: { linkType: 'custom', url: p.href, newTab: false },
            children: [text(p.text)],
          },
    ),
  }
}

export async function seedPosts(payload: Payload, media: MediaMap) {
  const posts = [
    {
      title: 'The Umrah Visa Is Now a Year Long. Here\u2019s What That Means From the UAE',
      slug: 'umrah-visa-rules-2026-uae-residents',
      metaTitle: 'Umrah Visa for UAE Residents: One Year, Multiple Entry | umrah.ae',
      standfirst:
        'A single visa can now cover every Umrah you make in the next twelve months. The rules around it are simple once you see how the days are counted.',
      excerpt:
        'The Umrah visa now lasts a year with multiple entries: what changed, how the 90 days work, the Hajj-season gap, and documents needed from the UAE.',
      image: media.insightIhram,
      whatsappPrefill: 'Hello, I read your Umrah visa guide and would like help with my visa. Ref: Insights-umrah-visa',
      articleFaqs: [
        { question: 'How long is the Umrah visa valid?', answer: 'One year from the date it is issued, with multiple entries.' },
        { question: 'How long can I stay in Saudi Arabia on it?', answer: 'Up to 90 days in total across all your visits within the year.' },
        { question: 'Do I need a new permit for each trip?', answer: 'Yes. Each visit needs its own Umrah package and permit. We arrange both when you travel with us.' },
        { question: 'Can I use it during Hajj?', answer: 'No. It can\u2019t be used from 1 Dhul Qadah to 13 Dhul Hijjah.' },
        { question: 'How long does it take to get?', answer: 'Usually 3 to 5 working days once we have all your documents.' },
        { question: 'Can these rules change?', answer: 'Yes, and often at short notice. Message us on WhatsApp or call +971 4 280 7374 to check the current rules before you plan.' },
      ],
      body: richTextRoot([
        paragraph(
          'Visa rules change often. Saudi Arabia updates its visa rules regularly, sometimes with little notice. This guide reflects the rules on the date shown above. Before you plan or book, message us on WhatsApp or call us on +971 4 280 7374 for the latest position.',
        ),
        heading('What changed'),
        paragraph(
          'On 20 July 2026 the Saudi Ministry of Hajj and Umrah introduced a one-year, multiple-entry Umrah visa. It is valid for 365 days from the date it is issued, and you can enter Saudi Arabia for Umrah as many times as you like within that year.',
        ),
        paragraph(
          'Under the old rules a visa covered one trip, and it had to be used within 30 days of being issued. If you went in Ramadan and wanted to go again in the summer, you started over. That is no longer the case.',
        ),
        heading('How the 90 days work'),
        paragraph('The year is the window. Inside it, you can spend up to 90 days in Saudi Arabia in total, across all your visits.'),
        paragraph(
          'Say you go for ten nights in February, eight in May and twelve in December. That uses 30 of your 90 days, and you still have 60 left until the visa expires. Each trip simply draws down the balance.',
        ),
        paragraph(
          'Your visa switches off each time you leave Saudi Arabia and switches back on when the next trip is arranged. You don\u2019t reapply between visits.',
        ),
        heading('Each visit still needs a package and a permit'),
        paragraph(
          'The visa gets you in. It doesn\u2019t replace the arrangements for each trip. For every visit you need an Umrah package from an approved provider, and an Umrah permit issued through the official Saudi app before you arrive. A package can\u2019t run longer than the days left on your visa.',
        ),
        paragraph('When you travel with us, we arrange both for each trip. You don\u2019t need to deal with the platform yourself.'),
        heading('The Hajj-season gap'),
        paragraph(
          'The visa can\u2019t be used from 1 Dhul Qadah to 13 Dhul Hijjah, the weeks around Hajj. If you are planning a trip close to Hajj, check the dates with us before you book anything else.',
        ),
        heading('Umrah visa or tourist visa?'),
        paragraph(
          'UAE residents can also perform Umrah on the Saudi tourist visa, which is likewise valid for a year with multiple entries. The difference is what else you want to do.',
        ),
        paragraph('If the trip is for Umrah and Ziyarat in Makkah and Madinah, the Umrah visa is the natural choice.'),
        paragraph(
          'If you also want to see Riyadh, AlUla or Jeddah\u2019s old town, or you are travelling with family members who are not making Umrah, the tourist visa may suit you better.',
        ),
        paragraphWithLinks([
          'Tell us your plans and we\u2019ll advise which fits. Both are on our ',
          { text: 'Umrah Visa', href: '/services/umrah-visa' },
          ' and ',
          { text: 'Saudi Tourist Visa', href: '/services/saudi-visa' },
          ' pages.',
        ]),
        heading('Documents you will need'),
        bulletList([
          'Passport valid for at least six months from your travel date',
          'UAE residence visa page',
          'Emirates ID, front and back',
          'One passport photograph on a white background',
          'Vaccination record, where your nationality requires it',
        ]),
        heading('How long it takes'),
        paragraph(
          'Once we have a complete set of documents, the visa is usually issued in 3 to 5 working days and sent to you on WhatsApp. Because it now lasts a year, there\u2019s no reason to wait until the last few weeks. Apply as soon as you know you will travel.',
        ),
        heading('Travelling as a woman without a mahram'),
        paragraphWithLink(
          'Women can perform Umrah without a mahram when travelling as part of an organised group. Our ',
          'Ladies-Only Group',
          '/packages/ladies-group',
          ' is led by a female guide from start to finish.',
        ),
        heading('What we do'),
        paragraph(
          'We check your documents before they are submitted, so nothing comes back for a missing page. We track the application, send you the visa on WhatsApp, and arrange the package and permit for each trip you make on it. Because the rules move, we also tell you of any change that affects a trip you have booked.',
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
          'Send your documents for the visa application: passport with at least six months’ validity, UAE residence visa page, Emirates ID front and back, and one passport photo on a white background',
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
          'Check your Rawdah permit is saved on your phone',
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
        'The Rawdah at Masjid an-Nabawi needs a free digital permit booked in advance through the Saudi Ministry’s official app. How to book yours from the UAE.',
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
        paragraphWithLink(
          'If you get stuck at any point, ',
          'message us on WhatsApp',
          'https://wa.me/97142807374?text=' + encodeURIComponent('Hello, I have a question about the Rawdah visit permit for my Madinah stay. Ref: Insights-rawdah-visit-permit-guide-uae'),
          ' and we will talk you through it. The booking itself must be completed in your own account, as it requires your passport details and a verification code sent to your own phone.',
        ),
        paragraphWithLink(
          'If you are still deciding on dates, our ',
          'Umrah by Air',
          '/packages/by-air',
          ' page sets out how the Madinah days usually fall.',
        ),
        paragraphWithLink(
          'The ',
          'bus package',
          '/packages/by-bus',
          ' works the same way, with the Madinah nights at the end of the trip.',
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
      bio: 'Irshad Ali Khan has spent thirty-four years in travel across the UAE, Oman, Saudi Arabia and India, and has worked in Umrah tourism since the early 2000s.',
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
        standfirst: post.standfirst,
        excerpt: post.excerpt,
        meta: post.metaTitle ? { title: post.metaTitle, description: post.excerpt } : undefined,
        articleFaqs: post.articleFaqs,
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
