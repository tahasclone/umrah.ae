import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

import type { Payload } from 'payload'

import { link, type MediaMap, PREFILL, wa } from '../helpers'
import { bulletList, paragraph, parseMarkedText, richTextRoot } from '../lexical'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const assets = path.resolve(dirname, '../../../seed-assets')

export async function seedOtherPages(payload: Payload, media: MediaMap) {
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
          intro: 'We are a small team in Dubai. During office hours a message on WhatsApp is usually answered within the hour.',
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
        { blockType: 'richText', content: parseMarkedText(privacy), width: 'prose' },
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
        { blockType: 'richText', content: parseMarkedText(terms), width: 'prose' },
      ],
    },
  })

  payload.logger.info('Seeded about, faqs, contact, legal pages')
}
