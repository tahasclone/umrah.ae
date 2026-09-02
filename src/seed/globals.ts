import type { Payload } from 'payload'

import { link, type MediaMap, PREFILL } from './helpers'
import { paragraph, richTextRoot } from './lexical'

export async function seedGlobals(payload: Payload, media: MediaMap) {
  await payload.updateGlobal({
    slug: 'header',
    data: {
      navItems: [
        {
          label: 'Packages',
          children: [
            { label: 'Umrah by Air', href: '/packages/by-air', description: 'Fly from the UAE, stay near the Haram' },
            { label: 'Umrah by Road', href: '/packages/by-road', description: 'Modern coach from Dubai, the affordable route' },
            { label: 'Family', href: '/packages/family', description: 'Rooms by name, a gentler pace' },
            { label: 'Ladies-Only Group', href: '/packages/ladies-group', description: 'Female guide, settled before you leave' },
            { label: 'Group Programmes', href: '/services/group-programmes', description: 'Corporate groups and People of Determination' },
            { label: 'School & Madrasah', href: '/services/school-umrah', description: 'Supervised educational programmes' },
          ],
        },
        {
          label: 'Visa Services',
          children: [
            { label: 'Umrah Visa', href: '/services/umrah-visa', description: '3 to 5 working days, updates on WhatsApp' },
            { label: 'Saudi Tourist Visa', href: '/services/saudi-visa', description: 'Multiple entry, valid a year' },
          ],
        },
        { label: 'Ziyarat & Tours', href: '/services/ziyarat' },
        { label: 'Insights', href: '/insights' },
        { label: 'About', href: '/about' },
      ],
      ctaLabel: 'Contact',
      ctaHref: '/contact',
      showWhatsAppInBar: true,
    },
  })

  await payload.updateGlobal({
    slug: 'footer',
    data: {
      blurb:
        'A licensed Dubai travel agency for pilgrims across all seven emirates. Umrah by air and road, family and ladies-only groups, visas, Ziyarat and special assistance. Quotes on WhatsApp.',
      columns: [
        {
          title: 'Packages',
          links: [
            link('Umrah by Air', '/packages/by-air'),
            link('Umrah by Road', '/packages/by-road'),
            link('Family', '/packages/family'),
            link('Ladies-Only Group', '/packages/ladies-group'),
            link('Group Programmes', '/services/group-programmes'),
            link('School & Madrasah', '/services/school-umrah'),
          ],
        },
        {
          title: 'Services',
          links: [
            link('Umrah Visa', '/services/umrah-visa'),
            link('Saudi Tourist Visa', '/services/saudi-visa'),
            link('Ziyarat & Tours', '/services/ziyarat'),
            link('Special Assistance', '/services/special-assistance'),
          ],
        },
        {
          title: 'Company',
          links: [link('About', '/about'), link('Insights', '/insights'), link('FAQs', '/faqs'), link('Contact', '/contact')],
        },
      ],
      legalLinks: [link('Privacy Policy', '/privacy-policy'), link('Terms of Service', '/terms-of-service')],
      copyright: `© ${new Date().getFullYear()} Across Gulf Voyages (Travel & Tourism) LLC, trading as umrah.ae. All rights reserved.`,
      showLicence: true,
      whatsappCtaLabel: 'Chat on WhatsApp',
    },
  })

  await payload.updateGlobal({
    slug: 'siteSettings',
    data: {
      brandName: 'umrah.ae',
      legalName: 'Across Gulf Voyages (Travel & Tourism) LLC',
      tagline: 'Umrah from the UAE, planned by people who know the journey.',
      address: 'Office 328, Al Zarouni Building\nDamascus Street, Al Qusais Industrial 2\nDubai, United Arab Emirates',
      phone: '+971 4 280 7374',
      email: 'info@umrah.ae',
      whatsapp: {
        // Confirmed in the staging audit: all wa.me links use +971 4 280 7374.
        number: '97142807374',
        displayNumber: '+971 4 280 7374',
        defaultPrefill: PREFILL.default,
        hoursNote: 'A person replies, usually within the hour, 9am to 9pm Gulf time.',
      },
      openingHours: [
        { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '18:00' },
        { days: ['Saturday'], opens: '10:00', closes: '16:00' },
      ],
      socials: {
        facebook: 'https://www.facebook.com/umrah.ae',
        instagram: 'https://www.instagram.com/umrah.ae',
        x: 'https://twitter.com/umrah.ae',
        youtube: 'https://www.youtube.com/umrah.ae',
      },
      mapEmbedUrl:
        process.env.GOOGLE_MAPS_EMBED_URL ||
        'https://www.google.com/maps?q=Al+Zarouni+Building,+Damascus+Street,+Al+Qusais+Industrial+2,+Dubai&output=embed',
      founder: {
        name: 'TODO: Founder name',
        jobTitle: 'Founder, Across Gulf Voyages',
        shortBio:
          'TODO: two or three sentences from the founder. Thirty years in aviation, from Saudia and flyadeal GSA management to GCC operations, and a long personal involvement in Umrah tourism across Oman and the UAE.',
        longBio: richTextRoot([
          paragraph('TODO: full founder biography for the About page.'),
        ]),
        sameAs: [{ url: 'https://www.linkedin.com/company/TODO' }],
      },
      licence: {
        number: 'TODO-DET-LICENCE',
        issuer: 'Dubai Department of Economy and Tourism',
      },
      trustClaims: [
        { icon: 'Certificate', text: 'Licensed UAE travel agency, DET registered' },
        { icon: 'Airplane', text: 'Over 30 years in aviation and Umrah travel' },
        { icon: 'FileText', text: 'Transparent quotes in writing, no hidden fees' },
        { icon: 'WhatsappLogo', text: 'WhatsApp support from first message to flight home' },
        { icon: 'IdentificationCard', text: 'Umrah visa in 3 to 5 working days' },
        { icon: 'Wheelchair', text: 'Special assistance, including medical coordination' },
      ],
      hotelPartners: [{ name: 'TODO: hotel partner' }],
      airlines: [{ name: 'TODO: airline partner' }],
      defaultSEO: {
        title: 'Umrah from the UAE, planned by people who know the journey | umrah.ae',
        description:
          'Umrah packages by air and road, family and ladies-only groups, visas, guided Ziyarat and special assistance for pilgrims across the UAE. Licensed Dubai agency. Quotes on WhatsApp.',
        ogImage: media.heroHome,
      },
      knowsAbout: [
        { topic: 'Umrah travel from the United Arab Emirates' },
        { topic: 'Islamic pilgrimage' },
        { topic: 'Saudi Arabia visas for UAE residents' },
        { topic: 'GCC travel operations' },
        { topic: 'Ziyarat in Makkah and Madinah' },
      ],
      languages: [{ code: 'en' }, { code: 'ar' }, { code: 'ur' }],
      hreflang: [{ locale: 'en', url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000' }],
      ga4Id: process.env.NEXT_PUBLIC_GA4_ID || '',
      consent: {
        enabled: true,
        text: 'We use one analytics cookie to see which pages help pilgrims most. Nothing is shared with advertisers.',
      },
    },
  })

  payload.logger.info('Seeded header, footer, site settings')
}
