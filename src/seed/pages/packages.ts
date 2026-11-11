import type { Payload } from 'payload'

import { link, type MediaMap, PREFILL, wa } from '../helpers'
import { bulletList, heading, paragraph, richTextRoot } from '../lexical'
import type { PackageIds } from '../packages'

export async function seedPackagePages(payload: Payload, media: MediaMap, pkgs: PackageIds) {
  const byAir = await payload.create({
    collection: 'pages',
    data: {
      title: 'Umrah by Air',
      slug: 'packages/by-air',
      pageKey: 'packages-by-air',
      breadcrumbLabel: 'By Air',
      whatsappPrefill: PREFILL.air,
      meta: {
        title: 'Umrah by Air from Dubai, Sharjah and Abu Dhabi | umrah.ae',
        description:
          'Complete Umrah packages by air from the UAE: flights, visa, hotels near the Haram, transfers and Ziyarat. Three tiers, 5 to 14 nights, quotes on WhatsApp.',
        image: media.ogByAir,
      },
      layout: [
        {
          blockType: 'hero',
          variant: 'page',
          headline: 'Umrah by Air',
          sub: 'Fly from the UAE, stay close to the Haram, and let us carry the details.',
          image: media.heroByAir,
          whatsappCta: wa('Get a quote on WhatsApp'),
        },
        {
          blockType: 'packageDetail',
          package: pkgs.air,
          showTiers: true,
          showDurations: true,
          showInclusions: true,
          showPartners: true,
          showDepartures: false,
          tierCtaLabel: 'Get a tailored quote on WhatsApp',
        },
        { blockType: 'faqList', title: 'Questions about flying', mode: 'auto', showLinkToAll: true },
        {
          blockType: 'ctaBand',
          heading: 'Tell us your dates. We will do the rest.',
          text: 'A written quote for your tier and nights, usually within the hour during the day.',
          whatsappCta: wa('Chat on WhatsApp'),
          secondaryCta: link('Prefer the bus?', '/packages/by-bus'),
          dark: true,
        },
      ],
    },
  })

  const byRoad = await payload.create({
    collection: 'pages',
    data: {
      title: 'Umrah by Bus',
      slug: 'packages/by-bus',
      pageKey: 'packages-by-road',
      breadcrumbLabel: 'By Bus',
      whatsappPrefill: PREFILL.road,
      meta: {
        title: 'Umrah by Bus from Dubai, Sharjah and Abu Dhabi | umrah.ae',
        description:
          'Umrah by air-conditioned coach from Sharjah, Dubai and Abu Dhabi: one 8-night package, 6 nights in Makkah and 2 in Madinah, with visa, hotels, Ziyarat and a guide included. About 36 hours each way.',
        image: media.ogByBus,
      },
      layout: [
        {
          blockType: 'hero',
          variant: 'page',
          headline: 'Umrah by Bus from Dubai, Sharjah and Abu Dhabi',
          sub: 'One simple package by air-conditioned coach, with a guide for the full journey.',
          image: media.heroByRoad,
          whatsappCta: wa('Get a quote on WhatsApp'),
        },
        {
          blockType: 'packageDetail',
          package: pkgs.road,
          showTiers: false,
          showDurations: true,
          showInclusions: true,
          showPartners: true,
          showDepartures: true,
        },
        { blockType: 'faqList', title: 'Questions about Umrah by bus', mode: 'auto', showLinkToAll: true },
        {
          blockType: 'ctaBand',
          heading: 'Ask us about the next departure.',
          text: 'We will tell you the next open dates and what the journey looks like day by day.',
          whatsappCta: wa('Chat on WhatsApp'),
          secondaryCta: link('Prefer to fly?', '/packages/by-air'),
          dark: true,
        },
      ],
    },
  })

  const family = await payload.create({
    collection: 'pages',
    data: {
      title: 'Family Umrah',
      slug: 'packages/family',
      pageKey: 'packages-family',
      breadcrumbLabel: 'Family',
      whatsappPrefill: PREFILL.family,
      meta: {
        title: 'Family Umrah Packages from the UAE | umrah.ae',
        description:
          'Umrah for families: connecting rooms and cots confirmed before travel, a gentler pace, shorter Ziyarat days, and support for elderly relatives. Rates per room, quotes on WhatsApp.',
        image: media.ogFamily,
      },
      layout: [
        {
          blockType: 'hero',
          variant: 'page',
          headline: 'Umrah with your family',
          sub: 'Rooms confirmed by name, a pace that suits children and grandparents, and help where it is needed.',
          image: media.heroFamily,
          whatsappCta: wa('Plan a family trip on WhatsApp'),
        },
        {
          blockType: 'packageDetail',
          package: pkgs.family,
          showTiers: false,
          showDurations: false,
          showInclusions: false,
          showPartners: false,
          showDepartures: false,
        },
        {
          blockType: 'featureList',
          title: 'What is different about a family package',
          layout: 'twoCol',
          items: [
            { icon: 'Bed', title: 'Rooms that work', text: 'Connecting rooms, quad rooms or a cot, agreed with the hotel and confirmed to you in writing before you pay a deposit. Not on arrival.' },
            { icon: 'Clock', title: 'A slower rhythm', text: 'Later starts, shorter Ziyarat days, and rest built into the plan. Prayer times are flexible when a child needs a nap.' },
            { icon: 'HandHeart', title: 'Support for older relatives', text: 'Wheelchairs at airports and for Tawaf, ground-floor or lift-access rooms, and medical coordination where it is needed.' },
            { icon: 'Airplane', title: 'Air or road, your choice', text: 'Families with young children usually fly. Larger families sometimes prefer the coach. We shape either around you.' },
          ],
        },
        {
          blockType: 'splitFeature',
          heading: 'How family rates work',
          body: richTextRoot([
            paragraph('Family rates are calculated per room, not per person, plus visas and, on air packages, flights.'),
            bulletList([
              'A family of four in a quad room pays for one room, four visas and four flights.',
              'Children under two share a bed and are charged for visa and airfare only.',
              'Connecting rooms are priced as two rooms; a cot is usually free.',
            ]),
            paragraph('Tell us the ages of everyone travelling and we will send a quote that shows each line clearly.'),
          ]),
          image: media.nabawiPlaza,
          imageSide: 'left',
          tone: 'sunken',
          whatsappCta: wa('Get a family quote'),
          cta: link('Special assistance', '/services/special-assistance'),
        },
        { blockType: 'faqList', title: 'Family questions', mode: 'auto', showLinkToAll: true },
        {
          blockType: 'ctaBand',
          heading: 'Tell us who is coming.',
          text: 'Ages, dates, and whether you would rather fly or drive. We will come back with a plan.',
          whatsappCta: wa('Chat on WhatsApp'),
          dark: true,
        },
      ],
    },
  })

  const ladies = await payload.create({
    collection: 'pages',
    data: {
      title: 'Ladies-Only Umrah Group',
      slug: 'packages/ladies-group',
      pageKey: 'packages-ladies-group',
      breadcrumbLabel: 'Ladies-Only Group',
      whatsappPrefill: PREFILL.ladies,
      meta: {
        title: 'Ladies-Only Umrah Group from the UAE | umrah.ae',
        description:
          'Umrah for women travelling without a mahram: a female guide for the whole trip, rooms confirmed by name before departure, and a clear family contact protocol. Quotes on WhatsApp.',
        image: media.ogLadies,
      },
      layout: [
        {
          blockType: 'hero',
          variant: 'page',
          headline: 'Ladies-only Umrah group',
          sub: 'Travel with other women and a female guide, with everything settled before you leave.',
          image: media.heroLadies,
          whatsappCta: wa('Ask about the next ladies group'),
        },
        {
          blockType: 'packageDetail',
          package: pkgs.ladies,
          showTiers: false,
          showDurations: false,
          showInclusions: false,
          showPartners: false,
          showDepartures: false,
        },
        {
          blockType: 'splitFeature',
          heading: 'The mahram question, answered first',
          body: richTextRoot([
            paragraph(
              'Under current Saudi rules, women may perform Umrah without a mahram. Nothing extra is required on the visa. Our ladies-only groups exist for women who prefer to travel with others, with a female guide, and with the practical questions answered before departure rather than on arrival.',
            ),
            paragraph('If your family would like to speak to us before you book, we welcome it.'),
          ]),
          image: media.nabawiPlaza,
          imageSide: 'right',
          tone: 'light',
          whatsappCta: wa('Talk to us on WhatsApp'),
        },
        {
          blockType: 'featureList',
          title: 'How the group runs',
          layout: 'list',
          items: [
            { icon: 'UserFocus', title: 'A female guide for the whole itinerary', text: 'She meets the group at the airport in the UAE, handles check-ins, leads the Ziyarat, and is the first call for anything at all until you are home.' },
            { icon: 'Bed', title: 'Rooms confirmed by name', text: 'Accommodation is shared between women in the group and confirmed to each traveller before departure. Single rooms are available at a supplement.' },
            { icon: 'ChatCircleText', title: 'A way for family to reach the group', text: 'One WhatsApp number that family at home can message or call at any hour, staffed by us, so no one is waiting for news.' },
            { icon: 'CalendarCheck', title: 'Regular group departures', text: 'Small groups, and a schedule that leaves real time in the Haram. Ask us on WhatsApp for the next dates.' },
          ],
        },
        { blockType: 'faqList', title: 'Questions from women who have travelled with us', mode: 'auto', showLinkToAll: true },
        {
          blockType: 'ctaBand',
          heading: 'Ask about the next departure.',
          text: 'We will tell you the next dates, who is guiding, and what to expect, before you decide anything.',
          whatsappCta: wa('Chat on WhatsApp'),
          secondaryCta: link('Visa questions', '/services/umrah-visa'),
          dark: true,
        },
      ],
    },
  })

  return { byAir: byAir.id, byRoad: byRoad.id, family: family.id, ladies: ladies.id }
}
