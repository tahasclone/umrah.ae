import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

import type { Payload } from 'payload'

import { link, type MediaMap, PREFILL, wa } from '../helpers'
import type { PackageIds } from '../packages'
import { paragraph, parseMarkedText, richTextRoot } from '../lexical'

const LEGAL_UPDATED = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

const dirname = path.dirname(fileURLToPath(import.meta.url))
const assets = path.resolve(dirname, '../../../seed-assets')

export async function seedOtherPages(payload: Payload, media: MediaMap, pkgs: PackageIds) {
  await payload.create({
    collection: 'pages',
    data: {
      title: 'About',
      slug: 'about',
      pageKey: 'about',
      whatsappPrefill: PREFILL.about,
      meta: {
        title: 'About umrah.ae: Who We Are and Why We Started | umrah.ae',
        description:
          'umrah.ae is a licensed Dubai travel agency built by a team with 30 years in aviation and Umrah tourism. Meet the founder, see our licence, and learn how we work.',
        image: media.ogAbout,
      },
      layout: [
        {
          blockType: 'hero',
          variant: 'page',
          headline: 'People who have made this journey many times',
          sub: 'Thirty-three years in travel and Umrah tourism, now focused on one thing: doing this well for pilgrims from the UAE.',
          image: media.heroAbout,
          whatsappCta: wa('Say hello on WhatsApp'),
        },
        {
          blockType: 'founderBlock',
          title: 'The founder',
          cta: link('Read the insights', '/insights'),
        },
        {
          blockType: 'splitFeature',
          heading: 'Why we started umrah.ae',
          body: richTextRoot([
            paragraph(
              'The founding team spent three decades in aviation: general sales agency management for Saudia and flyadeal, and GCC travel operations across the region. Alongside that, a long personal involvement in Umrah tourism in Oman and the UAE.',
            ),
            paragraph(
              'What we kept seeing was a market with plenty of cheap packages and very few people willing to answer a straight question. So we built a small company around the opposite idea: say clearly what is included, name the hotels, tell the truth about timings, and stay on WhatsApp from the first message to the flight home.',
            ),
            paragraph('No booking engine, no call centre. A licensed agency in Dubai, a small team, and a phone that gets answered.'),
          ]),
          image: media.office,
          imageSide: 'left',
          tone: 'sunken',
        },
        {
          blockType: 'trustStrip',
          title: 'Why book with umrah.ae',
        },
        {
          blockType: 'featureList',
          title: 'How we work',
          layout: 'twoCol',
          items: [
            { icon: 'ChatCircleText', title: 'WhatsApp first', text: 'Every enquiry, quote and update happens in one thread you can scroll back through. Nothing gets lost in an inbox.' },
            { icon: 'FileText', title: 'Everything in writing', text: 'Hotels, distances, dates, inclusions and price on one page before you pay a deposit.' },
            { icon: 'Certificate', title: 'Licensed and accountable', text: 'A Dubai Department of Economy and Tourism licence, displayed on this site, and a named person on every booking.' },
            { icon: 'HandHeart', title: 'Honest about limits', text: 'If we cannot arrange something, or a date will not work, we say so early. We would rather lose a booking than a pilgrim’s trust.' },
          ],
        },
        {
          blockType: 'ctaBand',
          heading: 'Talk to us before you decide anything.',
          text: 'Ask the awkward questions. That is what the first conversation is for.',
          whatsappCta: wa('Chat on WhatsApp'),
          secondaryCta: link('Contact details', '/contact'),
          dark: true,
        },
      ],
    },
  })

  await payload.create({
    collection: 'pages',
    data: {
      title: 'FAQs',
      slug: 'faqs',
      pageKey: 'faqs',
      whatsappPrefill: PREFILL.faqs,
      meta: {
        title: 'Umrah from the UAE: Questions and Answers | umrah.ae',
        description:
          'Straight answers about Umrah from the UAE: visas, timing, hotels, families, ladies-only groups, school trips, special assistance and how to reach us.',
      },
      layout: [
        {
          blockType: 'hero',
          variant: 'page',
          headline: 'Questions and answers',
          sub: 'Written the way people ask them. If yours is not here, ask us on WhatsApp.',
          whatsappCta: wa('Ask a question'),
        },
        {
          blockType: 'faqList',
          title: 'Everything in one place',
          intro: 'Grouped loosely by topic. Tap a question to open it.',
          mode: 'all',
          showLinkToAll: false,
        },
        {
          blockType: 'ctaBand',
          heading: 'Still wondering about something?',
          text: 'Send it over. A person will answer, not a bot.',
          whatsappCta: wa('Chat on WhatsApp'),
          dark: true,
        },
      ],
    },
  })

  await payload.create({
    collection: 'pages',
    data: {
      title: 'Contact',
      slug: 'contact',
      pageKey: 'contact',
      whatsappPrefill: PREFILL.contact,
      meta: {
        title: 'Contact umrah.ae: WhatsApp, Phone, Email, Office in Dubai | umrah.ae',
        description:
          'Reach umrah.ae on WhatsApp for the fastest reply, or by phone, email or at our office in Al Qusais, Dubai. Office hours and map.',
        image: media.ogContact,
      },
      layout: [
        {
          blockType: 'hero',
          variant: 'page',
          headline: 'Get in touch',
          sub: 'WhatsApp is quickest. Email and phone work too. Either way you reach a person.',
          image: media.heroContact,
          whatsappCta: wa('Chat on WhatsApp'),
        },
        {
          blockType: 'contactSection',
          title: 'Ways to reach us',
          intro: 'We are a small team in Dubai. Between 9am and 9pm Gulf time, a message on WhatsApp is usually answered within the hour.',
          whatsappCta: wa('Message us on WhatsApp'),
          showForm: true,
          showMap: true,
          showHours: true,
          formTitle: 'Prefer email? Send us the details.',
          submitLabel: 'Send enquiry',
        },
        { blockType: 'faqList', title: 'Before you write', mode: 'auto', showLinkToAll: true },
      ],
    },
  })

  const privacy = fs.readFileSync(path.join(assets, 'privacy.txt'), 'utf8').replace(/^@@H2@@ Privacy Policy\s*/, '')
  await payload.create({
    collection: 'pages',
    data: {
      title: 'Privacy Policy',
      slug: 'privacy-policy',
      pageKey: 'legal',
      meta: {
        title: 'Privacy Policy | umrah.ae',
        description:
          'How umrah.ae (Across Gulf Voyages Travel and Tourism LLC) collects, uses and protects your personal information when you enquire or book Umrah travel from the UAE.',
      },
      layout: [
        { blockType: 'hero', variant: 'page', headline: 'Privacy policy', sub: 'How we collect, use and protect your information.', whatsappCta: wa('Ask a privacy question') },
        { blockType: 'richText', content: richTextRoot([paragraph(`Last updated: ${LEGAL_UPDATED}`), ...parseMarkedText(privacy).root.children]), width: 'prose' },
      ],
    },
  })

  const terms = fs.readFileSync(path.join(assets, 'terms.txt'), 'utf8').replace(/^@@H2@@ Terms of Service\s*/, '')
  await payload.create({
    collection: 'pages',
    data: {
      title: 'Terms of Service',
      slug: 'terms-of-service',
      pageKey: 'legal',
      meta: {
        title: 'Terms of Service | umrah.ae',
        description:
          'The terms that apply when you use umrah.ae or book Umrah travel with Across Gulf Voyages Travel and Tourism LLC: bookings, payments, cancellations, visas and liability.',
      },
      layout: [
        { blockType: 'hero', variant: 'page', headline: 'Terms of service', sub: 'The terms that apply when you use this site or book with us.', whatsappCta: wa('Ask about our terms') },
        { blockType: 'richText', content: richTextRoot([paragraph(`Last updated: ${LEGAL_UPDATED}`), ...parseMarkedText(terms).root.children]), width: 'prose' },
      ],
    },
  })


  // ---- Hub pages: /packages and /services (brief item 15) ----
  await payload.create({
    collection: 'pages',
    data: {
      title: 'Umrah Packages',
      slug: 'packages',
      breadcrumbLabel: 'Packages',
      whatsappPrefill: PREFILL.default,
      meta: {
        title: 'Umrah Packages from Dubai and the UAE | umrah.ae',
        description:
          'Every way we take pilgrims to Umrah from the UAE: by air from three airports, by bus from Sharjah, Dubai and Abu Dhabi, family packages, ladies-only groups and tailored group programmes.',
        image: media.ogPackages,
      },
      layout: [
        {
          blockType: 'hero',
          variant: 'page',
          headline: 'Umrah packages from Dubai and the UAE',
          sub: 'By air or by bus, as a family, a ladies-only group or a private group. Every package is quoted on WhatsApp.',
          whatsappCta: wa('Ask which package fits'),
        },
        {
          blockType: 'packageCards',
          title: 'Choose how you travel',
          intro: 'Each is described by what is included and who it suits. Prices depend on your dates, so we quote on WhatsApp.',
          packages: [pkgs.air, pkgs.road, pkgs.family, pkgs.ladies],
          ctaLabel: 'Get a quote on WhatsApp',
        },
        {
          blockType: 'featureList',
          title: 'Travelling as a group?',
          layout: 'twoCol',
          items: [
            { icon: 'Buildings', title: 'Group programmes', text: 'Corporate incentive trips and programmes for People of Determination, from 10 travellers.', href: '/services/group-programmes' },
            { icon: 'Student', title: 'School and madrasah Umrah', text: 'Structured educational programmes planned with the school from the first call.', href: '/services/school-umrah' },
          ],
        },
        {
          blockType: 'ctaBand',
          heading: 'Not sure which fits?',
          text: 'Tell us who is travelling and when. We will say plainly which package suits and send a written quote.',
          whatsappCta: wa('Chat on WhatsApp'),
          dark: true,
        },
      ],
    },
  })

  await payload.create({
    collection: 'pages',
    data: {
      title: 'Services',
      slug: 'services',
      breadcrumbLabel: 'Services',
      whatsappPrefill: PREFILL.default,
      meta: {
        title: 'Umrah Services for UAE Pilgrims: Visas, Ziyarat, Assistance | umrah.ae',
        description:
          'Everything around the journey: Umrah and Saudi tourist visas, guided Ziyarat and the Haramain train, school and group programmes, and special assistance including medical coordination.',
        image: media.ogServices,
      },
      layout: [
        {
          blockType: 'hero',
          variant: 'page',
          headline: 'Services for pilgrims from the UAE',
          sub: 'Visas, Ziyarat, group programmes and special assistance. Each handled by a person you can reach on WhatsApp.',
          whatsappCta: wa('Ask about a service'),
        },
        {
          blockType: 'featureList',
          title: 'What we arrange',
          layout: 'twoCol',
          items: [
            { icon: 'IdentificationCard', title: 'Umrah visa', text: 'Issued in 3 to 5 working days through our licensed Saudi operator, with WhatsApp updates at each stage.', href: '/services/umrah-visa' },
            { icon: 'Passport', title: 'Saudi tourist visa', text: 'Multiple entry, valid for a year, and you can perform Umrah on it. Good for longer or repeat trips.', href: '/services/saudi-visa' },
            { icon: 'Compass', title: 'Ziyarat and tours', text: 'The places around the two Harams, visited with someone who can tell you what happened there.', href: '/services/ziyarat' },
            { icon: 'Student', title: 'School and madrasah Umrah', text: 'Structured educational programmes with agreed supervision and one point of contact for the school.', href: '/services/school-umrah' },
            { icon: 'Buildings', title: 'Group programmes', text: 'Corporate incentive trips and programmes for People of Determination, from 10 travellers.', href: '/services/group-programmes' },
            { icon: 'Wheelchair', title: 'Special assistance', text: 'Wheelchair support, medical coordination, accessible vehicles and meet-and-assist at the airport.', href: '/services/special-assistance' },
          ],
        },
        {
          blockType: 'ctaBand',
          heading: 'Tell us what you need.',
          text: 'If we can arrange it, we will say so plainly, with the cost in writing. If we cannot, we will say that too.',
          whatsappCta: wa('Chat on WhatsApp'),
          dark: true,
        },
      ],
    },
  })

  // ---- Booking Terms and Conditions: prepared, but NOT published until the
  // lawyer signs off. Flip SEED_BOOKING_TERMS=true (and the footer link in
  // globals.ts) to take it live. ----
  if (process.env.SEED_BOOKING_TERMS === 'true') {
    const bookingTerms = fs.readFileSync(path.join(assets, 'booking-terms.txt'), 'utf8')
    await payload.create({
      collection: 'pages',
      data: {
        title: 'Booking Terms and Conditions',
        slug: 'booking-terms',
        pageKey: 'legal',
        meta: {
          title: 'Booking Terms and Conditions | umrah.ae',
          description:
            'The booking terms that apply to every Umrah booking made with Across Gulf Voyages Travel and Tourism LLC, trading as umrah.ae.',
        },
        layout: [
          { blockType: 'hero', variant: 'page', headline: 'Booking terms and conditions', sub: 'The terms that form part of every booking made with us.', whatsappCta: wa('Ask about these terms') },
          { blockType: 'richText', content: richTextRoot([paragraph(`Last updated: ${LEGAL_UPDATED}`), ...parseMarkedText(bookingTerms).root.children]), width: 'prose' },
        ],
      },
    })
  }

  payload.logger.info('Seeded about, faqs, contact, legal pages')
}
