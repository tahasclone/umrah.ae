import type { Payload } from 'payload'

import { items, link, type MediaMap, PREFILL, wa } from '../helpers'
import { bulletList, heading, paragraph, richTextRoot } from '../lexical'
import type { PackageIds } from '../packages'

export async function seedServicePages(payload: Payload, media: MediaMap, pkgs: PackageIds) {
  await payload.create({
    collection: 'pages',
    data: {
      title: 'Umrah Visa',
      slug: 'services/umrah-visa',
      pageKey: 'services-umrah-visa',
      breadcrumbLabel: 'Umrah Visa',
      whatsappPrefill: PREFILL.visa,
      meta: {
        title: 'Umrah Visa for UAE Residents: 3 to 5 Working Days | umrah.ae',
        description:
          'Umrah visa processing for UAE residents with the 2026 rules explained: 30-day entry window, apply three weeks before departure, Emirates ID required. Standalone visas available. Status updates by WhatsApp.',
      },
      layout: [
        {
          blockType: 'hero',
          variant: 'page',
          headline: 'Umrah visa for UAE residents',
          sub: 'Issued in 3 to 5 working days. We time the application to your departure and keep you updated on WhatsApp.',
          image: media.heroUmrahVisa,
          whatsappCta: wa('Start my visa on WhatsApp'),
        },
        {
          blockType: 'stepsHowTo',
          title: 'How the visa works',
          intro:
            'Four steps from your side, and we handle the rest. Under the 2026 rules the visa must be used within 30 days of issue, so we apply about three weeks before you travel.',
          steps: [
            { icon: 'FileText', title: 'Send us your documents on WhatsApp', text: 'Clear photos are fine. We check them the same day and tell you if anything is missing.' },
            { icon: 'CalendarCheck', title: 'We confirm your travel window', text: 'Because the visa carries a 30-day entry window, we apply roughly three weeks before your departure, not earlier.' },
            { icon: 'ShieldCheck', title: 'We submit and track the application', text: 'You get a WhatsApp message when it is submitted, when it is approved, and if the Saudi side asks a question.' },
            { icon: 'CheckCircle', title: 'Your visa arrives on WhatsApp', text: 'Usually within 3 to 5 working days. Print it or keep it on your phone. Either is accepted.' },
          ],
          documentsTitle: 'What we need from you',
          documents: items(
            'Passport with at least six months validity from your travel date',
            'UAE residence visa page',
            'Emirates ID, front and back',
            'One passport photograph on a white background',
            'Vaccination record where required for your nationality',
          ),
          totalTime: '3 to 5 working days',
          emitHowToSchema: true,
          whatsappCta: wa('Send my documents'),
        },
        {
          blockType: 'splitFeature',
          heading: 'Visa only, without a package',
          body: richTextRoot([
            paragraph(
              'You do not need to book a package with us to use our visa service. If you have arranged your own flights and hotel, send us your documents and we will process the visa on its own, with the same WhatsApp updates at each stage.',
            ),
            paragraph('If you would like to combine Umrah with travel elsewhere in Saudi Arabia, or may travel more than once this year, ask us about the tourist visa instead.'),
          ]),
          image: media.heroSaudiVisa,
          imageSide: 'right',
          tone: 'light',
          whatsappCta: wa('Ask about visa only'),
          cta: link('Saudi tourist visa', '/services/saudi-visa'),
        },
        { blockType: 'faqList', title: 'Visa questions', mode: 'auto', showLinkToAll: true },
        {
          blockType: 'ctaBand',
          heading: 'Send your documents when you are ready.',
          text: 'We will tell you within the day whether anything is missing, and when to expect the visa.',
          whatsappCta: wa('Chat on WhatsApp'),
          secondaryCta: link('See Umrah by Air', '/packages/by-air'),
          dark: true,
        },
      ],
    },
  })

  await payload.create({
    collection: 'pages',
    data: {
      title: 'Saudi Tourist Visa',
      slug: 'services/saudi-visa',
      pageKey: 'services-saudi-visa',
      breadcrumbLabel: 'Saudi Tourist Visa',
      whatsappPrefill: PREFILL.saudiVisa,
      meta: {
        title: 'Saudi Tourist Visa for UAE Residents | umrah.ae',
        description:
          'Multiple-entry Saudi tourist visa for UAE residents: valid a year, stays of up to 90 days, Umrah permitted. Ideal for combining pilgrimage with time in Saudi Arabia. Arranged on WhatsApp.',
      },
      layout: [
        {
          blockType: 'hero',
          variant: 'page',
          headline: 'Saudi tourist visa',
          sub: 'Multiple entry, valid for a year, and you can perform Umrah on it. Good for longer or repeat trips.',
          image: media.heroSaudiVisa,
          whatsappCta: wa('Ask about the tourist visa'),
        },
        {
          blockType: 'featureList',
          title: 'When the tourist visa is the better choice',
          layout: 'twoCol',
          items: [
            { icon: 'Compass', title: 'You want to see more of Saudi Arabia', text: 'Jeddah, AlUla, Riyadh or the Red Sea before or after Umrah. The tourist visa allows it; the Umrah visa does not.' },
            { icon: 'CalendarCheck', title: 'You may travel more than once this year', text: 'It is multiple entry and valid for twelve months, with stays of up to 90 days at a time.' },
            { icon: 'Users', title: 'You are travelling with non-Muslim family', text: 'A tourist visa lets them enter the country and visit Madinah while you perform Umrah.' },
            { icon: 'Timer', title: 'Your dates are still moving', text: 'The Umrah visa has a 30-day entry window. The tourist visa gives you a year to decide.' },
          ],
        },
        {
          blockType: 'stepsHowTo',
          title: 'How we arrange it',
          steps: [
            { icon: 'FileText', title: 'Send your passport and residence visa', text: 'The same documents as an Umrah visa, plus a UAE-issued Emirates ID copy.' },
            { icon: 'ShieldCheck', title: 'We submit and pay the fee on your behalf', text: 'The government fee is passed on at cost and shown on your quote.' },
            { icon: 'CheckCircle', title: 'Your e-visa arrives on WhatsApp', text: 'Typically within a few working days. It is linked to your passport.' },
          ],
          documentsTitle: 'What we need from you',
          documents: items('Passport valid for six months', 'UAE residence visa', 'Emirates ID, front and back', 'A photo on a white background'),
          totalTime: '2 to 5 working days',
          emitHowToSchema: false,
          whatsappCta: wa('Start on WhatsApp'),
        },
        { blockType: 'faqList', title: 'Tourist visa questions', mode: 'auto', showLinkToAll: true },
        {
          blockType: 'ctaBand',
          heading: 'Not sure which visa you need?',
          text: 'Tell us your plans and we will say which one fits, plainly.',
          whatsappCta: wa('Ask on WhatsApp'),
          secondaryCta: link('Umrah visa', '/services/umrah-visa'),
          dark: true,
        },
      ],
    },
  })

  await payload.create({
    collection: 'pages',
    data: {
      title: 'Ziyarat & Tours',
      slug: 'services/ziyarat',
      pageKey: 'services-ziyarat',
      breadcrumbLabel: 'Ziyarat',
      whatsappPrefill: PREFILL.ziyarat,
      meta: {
        title: 'Guided Ziyarat in Makkah and Madinah, Haramain Train | umrah.ae',
        description:
          'Site-by-site guided Ziyarat in Makkah and Madinah with someone who explains why each place matters, plus Haramain high-speed train tickets and Rawdah permit guidance.',
      },
      layout: [
        {
          blockType: 'hero',
          variant: 'page',
          headline: 'Ziyarat and tours',
          sub: 'The places around the two Harams, visited with someone who can tell you what happened there.',
          image: media.heroZiyarat,
          whatsappCta: wa('Add Ziyarat to my trip'),
        },
        {
          blockType: 'siteList',
          title: 'Where we take you',
          intro: 'Every package includes a guided day in each city. These are the places on that day, and why they matter.',
          sites: [
            { name: 'Jabal al-Nour and the Cave of Hira', city: 'Makkah', significance: 'The mountain where the Prophet ﷺ received the first revelation. We stop at the base; the climb is steep and takes an hour or more each way for those who want it.', image: media.ziyaratHira },
            { name: 'Masjid Quba', city: 'Madinah', significance: 'The first mosque built in Islam, on the edge of Madinah where the Prophet ﷺ arrived from Makkah. Praying two rak’ahs here after wudu at home carries the reward of an Umrah.', image: media.ziyaratQuba },
            { name: 'Mount Uhud and the martyrs’ cemetery', city: 'Madinah', significance: 'Site of the Battle of Uhud, where the Prophet ﷺ was wounded and seventy companions were martyred, including his uncle Hamza. A quiet, moving place.', image: media.ziyaratUhud },
            { name: 'Masjid Qiblatain', city: 'Madinah', significance: 'The mosque of the two qiblas, where the direction of prayer was changed from Jerusalem to Makkah mid-prayer.', image: media.ziyaratQiblatain },
            { name: 'The date farms', city: 'Madinah', significance: 'Madinah’s famous ajwa dates come from farms on the city’s edge. A short, pleasant stop and the right place to buy them.', image: media.ziyaratDates },
            { name: 'The Rawdah, Masjid an-Nabawi', city: 'Madinah', significance: 'The area between the Prophet’s ﷺ house and his pulpit, described as a garden of Paradise. Visits require a free digital permit booked in advance through the Nusuk app.', image: media.nabawiPlaza, note: 'Book the permit before you leave the UAE. We will help you on WhatsApp.' },
          ],
        },
        {
          blockType: 'splitFeature',
          heading: 'The Haramain train between cities',
          body: richTextRoot([
            paragraph(
              'The high-speed train links Jeddah, Makkah and Madinah in about two and a half hours, in air-conditioned comfort, with luggage space and prayer areas on board. It is calmer than the road and we can add tickets to any package or book them on their own.',
            ),
            bulletList(['Business and economy classes', 'Seats allocated together for families and groups', 'Transfers to and from the stations arranged']),
          ]),
          image: media.haramainTrain,
          imageSide: 'left',
          tone: 'sunken',
          whatsappCta: wa('Add the train'),
        },
        {
          blockType: 'packageCards',
          title: 'Ziyarat is part of every package',
          intro: 'If you have not chosen how to travel yet, start here.',
          packages: [pkgs.air, pkgs.road],
          ctaLabel: 'Get a quote on WhatsApp',
        },
        { blockType: 'faqList', title: 'Ziyarat questions', mode: 'auto', showLinkToAll: true },
        {
          blockType: 'ctaBand',
          heading: 'Want a private Ziyarat day?',
          text: 'A car, a guide and your own pace. Tell us what you would most like to see.',
          whatsappCta: wa('Chat on WhatsApp'),
          dark: true,
        },
      ],
    },
  })

  await payload.create({
    collection: 'pages',
    data: {
      title: 'School Umrah Programmes',
      slug: 'services/school-umrah',
      pageKey: 'services-school-umrah',
      breadcrumbLabel: 'School Umrah',
      whatsappPrefill: PREFILL.school,
      meta: {
        title: 'School and Group Umrah Programmes from the UAE | umrah.ae',
        description:
          'Supervised Umrah programmes for schools, colleges and groups: a five-day educational itinerary, licensed guides, male and female supervisors, first aid, and a safeguarding plan shared before deposit.',
      },
      layout: [
        {
          blockType: 'hero',
          variant: 'page',
          headline: 'Umrah for schools and groups',
          sub: 'A supervised programme that combines the pilgrimage with learning, planned with the school from the first call.',
          image: media.heroSchool,
          whatsappCta: wa('Talk to us about a school trip'),
        },
        {
          blockType: 'packageDetail',
          package: pkgs.group,
          showTiers: false,
          showDurations: false,
          showItinerary: false,
          showInclusions: false,
          showPartners: false,
          showDepartures: false,
        },
        {
          blockType: 'stepsHowTo',
          title: 'A five-day educational itinerary',
          intro: 'The shape most schools choose. Every day pairs a place with a lesson, and every evening has time to reflect.',
          steps: [
            { icon: 'MapPin', title: 'Day 1: Arrival in Makkah, orientation and Umrah', text: 'Ihram, Tawaf, Sa’i and the etiquette of the Haram, explained before and walked through together.' },
            { icon: 'Compass', title: 'Day 2: Jabal al-Nour and a Seerah workshop', text: 'The mountain of the first revelation, followed by a workshop on what it meant for the Prophet ﷺ and for the first Muslims.' },
            { icon: 'Bus', title: 'Day 3: To Madinah, Masjid Quba and Masjid Qiblatain', text: 'The first mosque in Islam and the mosque where the qibla changed, with the stories behind each.' },
            { icon: 'ShieldCheck', title: 'Day 4: Uhud and the Trench', text: 'Two battlefields and what they teach about courage, unity and leadership.' },
            { icon: 'Heart', title: 'Day 5: Reflection and departure', text: 'A closing session where students share what stayed with them, then home.' },
          ],
          documentsTitle: 'What we ask the school for',
          documents: items('Student list with passport and residence visa copies', 'Parental consent forms (we provide the template)', 'Medical and dietary declarations', 'Named staff supervisors and emergency contacts'),
          emitHowToSchema: false,
          whatsappCta: wa('Request the school pack'),
        },
        {
          blockType: 'featureList',
          title: 'Safeguarding and supervision',
          layout: 'twoCol',
          items: [
            { icon: 'Certificate', title: 'Licensed guides', text: 'Guides licensed in Saudi Arabia, experienced with young groups, alongside your own staff.' },
            { icon: 'Users', title: 'Male and female supervisors', text: 'In the ratios your school specifies, on every coach and at every site.' },
            { icon: 'FirstAid', title: 'First-aid support', text: 'A trained first-aider with the group and a plan for the nearest clinic in each city.' },
            { icon: 'ChatCircleText', title: 'A 24-hour group channel', text: 'One WhatsApp channel for staff, parents and our team that stays open for the whole trip.' },
          ],
          footnote: 'We share the full safeguarding plan and insurance details with the school before any deposit is paid.',
        },
        { blockType: 'faqList', title: 'Questions from schools', mode: 'auto', showLinkToAll: true },
        {
          blockType: 'ctaBand',
          heading: 'Planning a trip for next term?',
          text: 'Send us your term dates and group size. We will come back with a plan and a per-student quote.',
          whatsappCta: wa('Chat on WhatsApp'),
          dark: true,
        },
      ],
    },
  })

  await payload.create({
    collection: 'pages',
    data: {
      title: 'Special Assistance',
      slug: 'services/special-assistance',
      pageKey: 'services-special-assistance',
      breadcrumbLabel: 'Special Assistance',
      whatsappPrefill: PREFILL.assistance,
      meta: {
        title: 'Special Assistance for Umrah: Wheelchairs, Medical Coordination, Meet and Assist | umrah.ae',
        description:
          'Wheelchair support at airports and for Tawaf, dialysis and medical appointment coordination with licensed local providers, accessible vehicles, meet-and-assist at Jeddah and Madinah, and the Umrah kit.',
      },
      layout: [
        {
          blockType: 'hero',
          variant: 'page',
          headline: 'Special assistance',
          sub: 'If someone in your group needs a little more help, tell us. It is what we are set up for.',
          image: media.heroAssistance,
          whatsappCta: wa('Tell us what you need'),
        },
        {
          blockType: 'featureList',
          title: 'Four things we arrange',
          layout: 'list',
          items: [
            { icon: 'Wheelchair', title: 'Mobility and wheelchair support', text: 'Wheelchairs at Dubai, Jeddah and Madinah airports, in the hotels, and for Tawaf and Sa’i. Ground-floor or lift-access rooms. A companion where one is needed.' },
            { icon: 'FirstAid', title: 'Medical needs coordination', text: 'Dialysis appointments, oxygen, and other regular treatment coordinated with licensed local providers in Makkah and Madinah, with transport to and from each appointment.' },
            { icon: 'Car', title: 'The right vehicle', text: 'From a private car with a driver to an accessible van with a ramp, matched to who is travelling and how far they can walk.' },
            { icon: 'HandHeart', title: 'Meet and assist at the airport', text: 'Someone waiting at Jeddah or Madinah to take you through immigration and to your transfer, without queues where they can be avoided.' },
          ],
          footnote:
            'We arrange logistics with licensed third-party providers. We do not provide medical care ourselves. To get the arrangements right we ask for a short medical declaration, which is stored securely and shared only with the providers who need it.',
        },
        {
          blockType: 'splitFeature',
          heading: 'The Umrah kit',
          body: richTextRoot([
            paragraph('Ihram, a belt, prayer mat, tasbih, a lightweight bag and the small things people forget, packed and handed over before you leave. Useful for first-time pilgrims and for groups.'),
          ]),
          image: media.insightIhram,
          imageSide: 'right',
          tone: 'sunken',
          whatsappCta: wa('Add the kit'),
        },
        { blockType: 'faqList', title: 'Assistance questions', mode: 'auto', showLinkToAll: true },
        {
          blockType: 'ctaBand',
          heading: 'Tell us what would make the journey easier.',
          text: 'We will say clearly what we can arrange, what it costs, and what we cannot do.',
          whatsappCta: wa('Chat on WhatsApp'),
          secondaryCta: link('Family packages', '/packages/family'),
          dark: true,
        },
      ],
    },
  })

  payload.logger.info('Seeded 5 service pages')
}
