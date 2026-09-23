import {
  Clock,
  Envelope,
  FacebookLogo,
  InstagramLogo,
  LinkedinLogo,
  MapPin,
  Phone,
  XLogo,
  YoutubeLogo,
} from '@phosphor-icons/react/dist/ssr'
import Link from 'next/link'

import { WhatsAppLink } from '@/components/whatsapp/whatsapp-link'
import type { Footer, SiteSetting } from '@/payload-types'

import { BrandMark } from './brand-mark'
import { CookieSettingsLink } from './cookie-settings-link'

interface SiteFooterProps {
  footer: Footer
  settings: SiteSetting
}

export function SiteFooter({ footer, settings }: SiteFooterProps) {
  const phoneHref = `tel:${(settings.phone || '').replace(/[^+\d]/g, '')}`
  const licence = settings.licence?.number
  const socials = [
    { href: settings.socials?.facebook, label: 'Facebook', Icon: FacebookLogo },
    { href: settings.socials?.instagram, label: 'Instagram', Icon: InstagramLogo },
    { href: settings.socials?.x, label: 'X', Icon: XLogo },
    { href: settings.socials?.youtube, label: 'YouTube', Icon: YoutubeLogo },
    { href: settings.socials?.linkedin, label: 'LinkedIn', Icon: LinkedinLogo },
  ].filter((s) => Boolean(s.href))
  const hours = settings.openingHours?.[0]
  const year = new Date().getFullYear()

  return (
    <footer className="pattern-girih bg-aubergine text-on-dark-muted">
      <div className="container-site pt-16 pb-8">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:gap-y-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="col-span-2 lg:col-span-1">
            <BrandMark />
            {footer.blurb && <p className="t-small mt-5 max-w-xs leading-6">{footer.blurb}</p>}
            <WhatsAppLink location="footer" className="btn-whatsapp mt-6">
              {footer.whatsappCtaLabel || 'Chat on WhatsApp'}
            </WhatsAppLink>
            {footer.showLicence !== false && licence && (
              <p className="t-small mt-6 text-on-dark-muted/80">
                {settings.legalName || settings.brandName}, trading as {settings.brandName}. DET Licence no. {licence}.
              </p>
            )}
          </div>

          {footer.columns?.map((column) => (
            <nav key={column.id} aria-label={column.title}>
              <h3 className="font-display text-base font-semibold text-on-dark">{column.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {column.links?.map((columnLink) => (
                  <li key={columnLink.id}>
                    <Link href={columnLink.href} className="t-small transition-colors hover:text-copper">
                      {columnLink.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 border-t border-white/10 pt-8 text-sm sm:grid-cols-2 lg:grid-cols-4">
          {settings.address && (
            <p className="flex items-start gap-2.5">
              <MapPin size={18} weight="light" className="mt-0.5 shrink-0 text-copper" aria-hidden />
              <span className="whitespace-pre-line">{settings.address}</span>
            </p>
          )}
          {settings.phone && (
            <a href={phoneHref} className="flex items-center gap-2.5 transition-colors hover:text-copper">
              <Phone size={18} weight="light" className="shrink-0 text-copper" aria-hidden />
              {settings.phone}
            </a>
          )}
          {settings.email && (
            <a href={`mailto:${settings.email}`} className="flex items-center gap-2.5 transition-colors hover:text-copper">
              <Envelope size={18} weight="light" className="shrink-0 text-copper" aria-hidden />
              {settings.email}
            </a>
          )}
          {hours?.opens && (
            <p className="flex items-start gap-2.5">
              <Clock size={18} weight="light" className="mt-0.5 shrink-0 text-copper" aria-hidden />
              <span>
                {hours.days?.length ? `${hours.days[0]} to ${hours.days[hours.days.length - 1]}, ` : ''}
                {hours.opens} to {hours.closes}
                {settings.whatsapp?.hoursNote ? <span className="block text-on-dark-muted/80">{settings.whatsapp.hoursNote}</span> : null}
              </span>
            </p>
          )}
        </div>

        {socials.length > 0 && (
          <div className="mt-8 flex items-center gap-2">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href as string}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-on-dark transition-colors hover:border-copper hover:text-copper"
              >
                <Icon size={18} weight="regular" />
              </a>
            ))}
          </div>
        )}

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-sm sm:flex-row sm:items-center">
          <p>{footer.copyright || `© ${year} ${settings.legalName || settings.brandName}. All rights reserved.`}</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            {footer.legalLinks?.map((legalLink) => (
              <Link key={legalLink.id} href={legalLink.href} className="transition-colors hover:text-copper">
                {legalLink.label}
              </Link>
            ))}
            <CookieSettingsLink />
          </div>
        </div>
      </div>
    </footer>
  )
}
