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
          'Umrah visa for UAE residents in 3 to 5 working days: now valid one year with multiple entries and up to 90 days of stay in total. Updates on WhatsApp.',
        image: media.ogUmrahVisa,
      },
      layout: [
        {
          blockType: 'hero',
          variant: 'page',
          headline: 'Umrah visa for UAE residents',
          sub: 'Issued in 3 to 5 working days, and now valid for a year with multiple entries. Updates on WhatsApp at every step.',
          image: media.heroUmrahVisa,
          whatsappCta: wa('Start my visa on WhatsApp'),
        },
        {
          blockType: 'stepsHowTo',
          title: 'How the visa works',
          intro:
            'The Umrah visa is valid for one year from the date of issue and allows multiple entries. You can stay up to 90 days in total across all your visits. Each visit needs its own Umrah package and permit, which we arrange for you. The visa can’t be used during the Hajj season, from 1 Dhul Qadah to 13 Dhul Hijjah. Saudi visa rules change often, sometimes at short notice, so please message us on WhatsApp or call us on +971 4 280 7374 for the latest rules before you plan your trip.',
          steps: [
            { icon: 'FileText', title: 'Send us your documents on WhatsApp', text: 'Clear photos are fine. We check them the same day and tell you if anything is missing.' },
            { icon: 'CalendarCheck', title: 'We confirm your dates and package', text: 'Each visit needs its own Umrah package and permit. We arrange both together with the visa, for this trip and for any later trip within the year.' },
            { icon: 'ShieldCheck', title: 'We submit and track the application', text: 'We submit the application through our licensed Saudi operator and track it to approval. You get a WhatsApp message when it is submitted, when it is approved, and if the Saudi side asks a question.' },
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
          'Multiple-entry Saudi tourist visa for UAE residents: valid a year, stays up to 90 days, Umrah permitted. Arranged on WhatsApp.',
        image: media.ogSaudiVisa,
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
            { icon: 'Compass', title: 'You want to see more of Saudi Arabia', text: 'Jeddah, AlUla, Riyadh or the Red Sea before or after Umrah. The tourist visa is built for longer trips that take in more of the country.' },
            { icon: 'CalendarCheck', title: 'You may travel more than once this year', text: 'It is multiple entry and valid for twelve months, with stays of up to 90 days at a time.' },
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
          'Guided Ziyarat in Makkah and Madinah with a guide who explains why each place matters, plus Haramain train tickets and Rawdah permit guidance.',
        image: media.ogZiyarat,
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
          intro: 'The bus package includes a guided day in each city, and Ziyarat can be added to any other package. These are the places on that day, and why they matter.',
          sites: [
            { name: 'Jabal al-Nour and the Cave of Hira', city: 'Makkah', significance: 'The mountain where the Prophet ﷺ received the first revelation. We stop at the base; the climb is steep and takes an hour or more each way for those who want it.', image: media.ziyaratHira },
            { name: 'Masjid Quba', city: 'Madinah', significance: 'The first mosque built in Islam, on the edge of Madinah where the Prophet ﷺ arrived from Makkah. Praying two rak’ahs here after wudu at home carries the reward of an Umrah.', image: media.ziyaratQuba },
            { name: 'Mount Uhud and the martyrs’ cemetery', city: 'Madinah', significance: 'Site of the Battle of Uhud, where the Prophet ﷺ was wounded and seventy companions were martyred, including his uncle Hamza. A quiet, moving place.', image: media.ziyaratUhud },
            { name: 'Masjid Qiblatain', city: 'Madinah', significance: 'The mosque of the two qiblas, where the direction of prayer was changed from Jerusalem to Makkah mid-prayer.', image: media.ziyaratQiblatain },
            { name: 'The date farms', city: 'Madinah', significance: 'Madinah’s famous ajwa dates come from farms on the city’s edge. A short, pleasant stop and the right place to buy them.', image: media.ziyaratDates },
            { name: 'The Rawdah, Masjid an-Nabawi', city: 'Madinah', significance: 'The area between the Prophet’s ﷺ house and his pulpit, described as a garden of Paradise. Visits require a free digital permit booked in advance through the Saudi Ministry’s official app, by each pilgrim in their own account.', image: media.nabawiPlaza, note: 'Book the permit before you leave the UAE. If you have questions about the process, ask us on WhatsApp.' },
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
          whatsappCta: wa('Add the train', 'Hello, I would like to add the Haramain train to my Umrah. Ref: Train'),
        },
        {
          blockType: 'packageCards',
          title: 'Add Ziyarat to any journey',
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
      title: 'School and Madrasah Umrah',
      slug: 'services/school-umrah',
      pageKey: 'services-school-umrah',
      breadcrumbLabel: 'School Umrah',
      whatsappPrefill: PREFILL.school,
      meta: {
        title: 'School and Madrasah Umrah from the UAE | umrah.ae',
        description:
          'Structured Umrah programmes for schools and madrasahs from the UAE: educational Ziyarat, agreed supervision and one point of contact for the school.',
        image: media.ogSchool,
      },
      layout: [
        {
          blockType: 'hero',
          variant: 'page',
          headline: 'School and madrasah Umrah from the UAE',
          sub: 'The spiritual journey combined with guided educational visits to the historic sites of Makkah and Madinah.',
          image: media.heroSchool,
          whatsappCta: wa('Enquire about your school group'),
        },
        {
          blockType: 'splitFeature',
          heading: 'Planned around the institution',
          body: richTextRoot([
            paragraph(
              'We arrange structured Umrah programmes for schools and madrasahs travelling from the UAE, for secondary-school age and above, combining the spiritual journey with guided educational visits to historically significant Islamic sites in Makkah and Madinah.',
            ),
            paragraph(
              'Every school Umrah is planned around the institution’s specific requirements: age-appropriate guiding, supervision ratios agreed in advance, curriculum-linked site visits, and a single point of contact for the school administration from enquiry to return. Paperwork, from consent forms and medical declarations to visa processing, is coordinated through us, not left to individual parents.',
            ),
          ]),
          image: media.cardGroup,
          imageSide: 'right',
          tone: 'light',
          whatsappCta: wa('Talk to us about a school trip'),
        },
        {
          blockType: 'stepsHowTo',
          title: 'Sample itinerary: 5 nights, 6 days',
          intro: '2 nights in Madinah, then 3 in Makkah, with ihram at Dhul Hulaifah on the way. All Ziyarat sessions are led by an experienced guide with an educational focus, structured around the school\u2019s curriculum requirements where specified.',
          steps: [
            { icon: 'Airplane', title: 'Day 1: Fly to Madinah', text: 'Depart the UAE and land at Madinah International. Transfer to the hotel, orientation and check-in, and Maghrib at Masjid an-Nabawi.' },
            { icon: 'Compass', title: 'Day 2: Madinah Ziyarat', text: 'Guided educational visit: Masjid Quba, Masjid Qiblatain and Mount Uhud, each explained in the context of Islamic history. Time at Masjid an-Nabawi. We coordinate Rawdah permits with the school before travel.' },
            { icon: 'Bus', title: 'Day 3: To Makkah, with ihram at Dhul Hulaifah', text: 'The group enters ihram at Dhul Hulaifah on the way, then performs Umrah together with the guide on arrival in Makkah.' },
            { icon: 'Mosque', title: 'Day 4: Makkah Ziyarat', text: 'Guided educational visit: Jabal al-Noor (Cave of Hira), Jabal Thawr, Mina, Arafat and Muzdalifah, in the context of the life of the Prophet \ufdfa.' },
            { icon: 'Heart', title: 'Day 5: Makkah', text: 'Morning in the Haram. Time for personal reflection and optional additional visits.' },
            { icon: 'CheckCircle', title: 'Day 6: Return to the UAE', text: 'A last morning in the Haram, then the return flight home from Jeddah.' },
          ],
          documentsTitle: 'Forms we coordinate with the school',
          documents: items(
            'General registration form for all participating students (sent on request)',
            'Confidential medical and allergy declaration, sent on request, handled separately, stored securely and never shared in plain email',
            'Parental consent forms (we provide the template)',
            'Named staff supervisors and emergency contacts',
          ),
          emitHowToSchema: false,
          whatsappCta: wa('Enquire about your school group'),
        },
        {
          blockType: 'featureList',
          title: 'Safeguarding and supervision',
          layout: 'twoCol',
          items: [
            { icon: 'Certificate', title: 'Experienced guides', text: 'Guides experienced with young groups, working alongside your own staff.' },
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
      title: 'Group Umrah Programmes',
      slug: 'services/group-programmes',
      pageKey: 'services-group-programmes',
      breadcrumbLabel: 'Group Programmes',
      whatsappPrefill: PREFILL.group,
      meta: {
        title: 'Group Umrah Programmes: Corporate Incentive and People of Determination | umrah.ae',
        description:
          'Tailored Umrah for corporate groups and People of Determination: a 5-day sample package, bulk visas, accessible logistics, one point of contact.',
        image: media.ogGroup,
      },
      layout: [
        {
          blockType: 'hero',
          variant: 'page',
          headline: 'Group Umrah programmes',
          sub: 'For corporate incentive groups and for associations supporting People of Determination. Planned around your group, handled from one point of contact.',
          image: media.cardGroup,
          whatsappCta: wa('Tell us about your group'),
        },
        {
          blockType: 'packageDetail',
          package: pkgs.group,
          showTiers: false,
          showDurations: true,
          showInclusions: false,
          showPartners: false,
          showDepartures: false,
        },
        {
          blockType: 'splitFeature',
          heading: 'Corporate incentive Umrah',
          body: richTextRoot([
            paragraph(
              'More UAE companies are offering Umrah as a reward for long service, high performance, or as part of a staff welfare programme. For Muslim employees it is a gift that carries lasting personal meaning, one that consistently produces stronger loyalty and morale than equivalent cash or voucher programmes. It is also a visible expression of cultural inclusion for employers with a diverse, predominantly Muslim workforce.',
            ),
            paragraph(
              'We work directly with HR or the designated company coordinator, not with individual employees. Visa processing is handled in bulk. A single group departure is arranged. One invoice, one contact, one WhatsApp thread from booking to return.',
            ),
          ]),
          image: media.office,
          imageSide: 'right',
          tone: 'light',
          whatsappCta: wa('Discuss a corporate programme', PREFILL.corporate),
        },
        {
          blockType: 'splitFeature',
          heading: 'People of Determination, welfare associations and autism societies',
          body: richTextRoot([
            paragraph(
              'Performing Umrah should be possible for every Muslim who wishes to make the journey. We work with associations, welfare organisations and support groups to arrange Umrah trips where every logistical detail, from mobility support and medical coordination to pacing and accommodation access, is planned in advance around the specific needs of each participant.',
            ),
            paragraph('We do not offer a fixed accessible package. We ask about your group’s specific requirements and build the itinerary around them. That means:'),
            bulletList([
              'Slower pacing with more rest built in',
              'Wheelchair-accessible transport throughout',
              'Ground-floor and accessible hotel rooms confirmed before departure',
              'Medical coordination with licensed local providers, including dialysis appointment arrangement',
              'Clear WhatsApp updates to families at home throughout the journey',
            ]),
          ]),
          image: media.heroAssistance,
          imageSide: 'left',
          tone: 'sunken',
          whatsappCta: wa('Tell us about your group', PREFILL.groupOrg),
          cta: link('Special assistance in detail', '/services/special-assistance'),
        },
        { blockType: 'faqList', title: 'Questions from coordinators', mode: 'auto', showLinkToAll: true },
        {
          blockType: 'ctaBand',
          heading: 'Every group is different. Tell us about yours.',
          text: 'Group size, dates and any specific needs. We will come back with a plan and a group quote on WhatsApp.',
          whatsappCta: wa('Chat on WhatsApp'),
          secondaryCta: link('School and madrasah Umrah', '/services/school-umrah'),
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
          'Wheelchairs at airports and for Tawaf, medical and dialysis coordination, accessible vehicles and meet-and-assist at Jeddah and Madinah.',
        image: media.ogAssistance,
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
          whatsappCta: wa('Add the kit', 'Hello, I would like to add the Umrah kit to my trip. Ref: Kit'),
        },
        { blockType: 'faqList', title: 'Assistance questions', mode: 'auto', showLinkToAll: true },
        {
          blockType: 'ctaBand',
          heading: 'Tell us what would make the journey easier.',
          text: 'We will say clearly what we can arrange, what it costs, and what we cannot do.',
          whatsappCta: wa('Chat on WhatsApp'),
          secondaryCta: link('Group programmes', '/services/group-programmes'),
          dark: true,
        },
      ],
    },
  })

  payload.logger.info('Seeded 6 service pages')
}
