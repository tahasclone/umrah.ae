import type { Payload } from 'payload'

import { link, type MediaMap, PREFILL, wa } from '../helpers'
import type { PackageIds } from '../packages'

export async function seedHome(payload: Payload, media: MediaMap, pkgs: PackageIds) {
  await payload.create({
    collection: 'pages',
    data: {
      title: 'Home',
      slug: 'home',
      pageKey: 'home',
      whatsappPrefill: PREFILL.default,
      meta: {
        title: 'Umrah from the UAE, planned by people who know the journey | umrah.ae',
        description:
          'Umrah packages by air and road, family and ladies-only groups, visas and guided Ziyarat for pilgrims across all seven emirates. Licensed Dubai agency. Quotes on WhatsApp.',
      },
      layout: [
        {
          blockType: 'hero',
          variant: 'home',
          headline: 'Umrah from the UAE, planned with care.',
          sub: 'Air or road, family or group. We handle the visa, the hotels and the details, and stay on WhatsApp the whole way.',
          image: media.heroHome,
          primaryCta: link('Request a quote', '/contact#quote'),
          whatsappCta: wa('Chat on WhatsApp'),
          showBreadcrumb: false,
        },
        {
          blockType: 'travellerSelector',
          title: 'Who is travelling?',
          intro: 'Tell us and we will point you to the right package and pre-fill your WhatsApp message.',
          options: [
            { key: 'solo', label: 'Just me', icon: 'User', mode: 'prefill', prefill: PREFILL.solo, note: 'Solo pilgrims join a small group for Ziyarat and keep the rest of the trip their own.' },
            { key: 'family', label: 'My family', icon: 'Users', mode: 'link', href: '/packages/family' },
            { key: 'ladies', label: 'Ladies-only group', icon: 'UserFocus', mode: 'link', href: '/packages/ladies-group' },
            { key: 'school', label: 'A school group', icon: 'Student', mode: 'prefill', prefill: PREFILL.school, note: 'School programmes come with supervisors, first aid and a round-the-clock group channel.' },
            { key: 'corporate', label: 'A corporate group', icon: 'Buildings', mode: 'prefill', prefill: PREFILL.corporate, note: 'Private itinerary, one guide, invoiced to the company.' },
          ],
        },
        {
          blockType: 'packageCards',
          eyebrow: 'Packages',
          title: 'Three ways to travel',
          intro: 'Each is described by what is included and who it suits. Prices depend on your dates, so we quote on WhatsApp.',
          packages: [pkgs.air, pkgs.road, pkgs.group],
          ctaLabel: 'Get a quote on WhatsApp',
        },
        {
          blockType: 'trustStrip',
          title: 'What you can check before you book',
        },
        {
          blockType: 'founderBlock',
          title: 'Who is behind umrah.ae',
          cta: link('About us', '/about'),
        },
        {
          blockType: 'testimonials',
          title: 'Reviews from pilgrims',
          limit: 4,
        },
        {
          blockType: 'faqList',
          eyebrow: 'Questions',
          title: 'What people ask before they book',
          intro: 'The six questions we hear most. The full list covers visas, hotels, families, ladies-only groups and more.',
          mode: 'auto',
          pageKey: 'home',
          limit: 6,
          showLinkToAll: true,
        },
        {
          blockType: 'insightsTeaser',
          title: 'Read before you go',
          intro: 'Short, current guides written for pilgrims leaving from the UAE.',
          limit: 3,
        },
        {
          blockType: 'ctaBand',
          heading: 'Ready when you are.',
          text: 'Send us your dates and who is travelling. You will hear back from a person, not a form.',
          whatsappCta: wa('Chat on WhatsApp'),
          secondaryCta: link('Or send an enquiry', '/contact#quote'),
          dark: true,
          pattern: true,
        },
      ],
    },
  })
}
