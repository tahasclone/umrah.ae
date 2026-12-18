import type { GlobalConfig } from 'payload'

import { ICON_OPTIONS } from '../lib/page-keys'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

export const SiteSettings: GlobalConfig = {
  slug: 'siteSettings',
  label: 'Site Settings',
  access: {
    read: () => true,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Brand & contact',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'brandName', type: 'text', defaultValue: 'umrah.ae', admin: { width: '50%' } },
                { name: 'legalName', type: 'text', admin: { width: '50%' } },
              ],
            },
            { name: 'tagline', type: 'text', admin: { description: 'One line, used in OG images and llms.txt.' } },
            { name: 'address', type: 'textarea' },
            {
              type: 'row',
              fields: [
                { name: 'phone', type: 'text', admin: { width: '50%', description: 'Display format, e.g. +971 4 280 7374' } },
                { name: 'email', type: 'text', admin: { width: '50%' } },
              ],
            },
            {
              name: 'whatsapp',
              type: 'group',
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'number',
                      type: 'text',
                      admin: {
                        width: '50%',
                        description: 'Digits only, international format without "+", e.g. 971501234567. TODO: set the real mobile.',
                      },
                    },
                    {
                      name: 'displayNumber',
                      type: 'text',
                      admin: { width: '50%', description: 'Shown in header/footer, e.g. +971 50 123 4567' },
                    },
                  ],
                },
                {
                  name: 'defaultPrefill',
                  type: 'textarea',
                  admin: { description: 'Fallback WhatsApp message when a page has no message of its own.' },
                },
                { name: 'hoursNote', type: 'text', admin: { description: 'e.g. Replies within the hour, 9am to 10pm GST' } },
              ],
            },
            {
              name: 'openingHours',
              type: 'array',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'days', type: 'select', hasMany: true, options: DAYS, admin: { width: '50%' } },
                    { name: 'opens', type: 'text', admin: { width: '25%', placeholder: '09:00' } },
                    { name: 'closes', type: 'text', admin: { width: '25%', placeholder: '18:00' } },
                  ],
                },
              ],
            },
            {
              name: 'socials',
              type: 'group',
              fields: [
                { name: 'facebook', type: 'text' },
                { name: 'instagram', type: 'text' },
                { name: 'x', type: 'text' },
                { name: 'youtube', type: 'text' },
                { name: 'linkedin', type: 'text' },
              ],
            },
            { name: 'mapEmbedUrl', type: 'text', admin: { description: 'Google Maps embed URL for the office' } },
            {
              name: 'googleMapsUrl',
              type: 'text',
              admin: { description: 'Public Google Maps listing URL, used in structured data (hasMap)' },
            },
            {
              type: 'row',
              fields: [
                { name: 'latitude', type: 'number', admin: { description: 'Office latitude' } },
                { name: 'longitude', type: 'number', admin: { description: 'Office longitude' } },
              ],
            },
          ],
        },
        {
          label: 'Founder & licence',
          fields: [
            {
              name: 'founder',
              type: 'group',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'name', type: 'text', admin: { width: '50%' } },
                    { name: 'jobTitle', type: 'text', admin: { width: '50%' } },
                  ],
                },
                { name: 'photo', type: 'upload', relationTo: 'media' },
                { name: 'shortBio', type: 'textarea', admin: { description: 'Two or three sentences for the homepage.' } },
                { name: 'longBio', type: 'richText', admin: { description: 'Full bio for the About page.' } },
                {
                  name: 'sameAs',
                  type: 'array',
                  fields: [{ name: 'url', type: 'text', required: true }],
                  admin: { description: 'LinkedIn, speaker profiles, etc.' },
                },
              ],
            },
            {
              name: 'licence',
              type: 'group',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'number', type: 'text', admin: { width: '40%', description: 'DET trade licence number' } },
                    { name: 'issuer', type: 'text', admin: { width: '60%' } },
                  ],
                },
                { name: 'url', type: 'text' },
              ],
            },
            {
              name: 'trustClaims',
              type: 'array',
              maxRows: 6,
              admin: { description: 'Six verifiable claims for the homepage trust strip.' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'icon', type: 'select', options: [...ICON_OPTIONS], admin: { width: '30%' } },
                    { name: 'text', type: 'text', required: true, admin: { width: '70%' } },
                  ],
                },
              ],
            },
            {
              name: 'hotelPartners',
              type: 'array',
              fields: [{ name: 'name', type: 'text', required: true }],
            },
            {
              name: 'airlines',
              type: 'array',
              fields: [{ name: 'name', type: 'text', required: true }],
            },
          ],
        },
        {
          label: 'SEO & schema',
          fields: [
            {
              name: 'defaultSEO',
              type: 'group',
              fields: [
                { name: 'title', type: 'text' },
                { name: 'description', type: 'textarea' },
                { name: 'ogImage', type: 'upload', relationTo: 'media' },
              ],
            },
            {
              name: 'knowsAbout',
              type: 'array',
              fields: [{ name: 'topic', type: 'text', required: true }],
            },
            {
              name: 'sameAs',
              type: 'array',
              admin: { description: 'Organisation profiles beyond the socials above.' },
              fields: [{ name: 'url', type: 'text', required: true }],
            },
            {
              name: 'languages',
              type: 'array',
              admin: { description: 'Languages the team supports (schema availableLanguage).' },
              fields: [{ name: 'code', type: 'text', required: true }],
            },
            {
              name: 'hreflang',
              type: 'array',
              admin: { description: 'Alternate language versions. Only "en" until the Arabic site launches.' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'locale', type: 'text', required: true, admin: { width: '30%' } },
                    { name: 'url', type: 'text', required: true, admin: { width: '70%' } },
                  ],
                },
              ],
            },
            { name: 'ga4Id', type: 'text', admin: { description: 'GA4 measurement id, e.g. G-XXXXXXX' } },
            {
              name: 'consent',
              type: 'group',
              fields: [
                { name: 'enabled', type: 'checkbox', defaultValue: true },
                { name: 'text', type: 'textarea' },
              ],
            },
          ],
        },
      ],
    },
  ],
}
