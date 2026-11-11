'use client'

import { WhatsappLogo } from '@phosphor-icons/react'
import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'

import { track } from '@/lib/analytics'
import { buildWhatsAppLink } from '@/lib/whatsapp'

import { useWhatsApp } from './whatsapp-provider'

export type WhatsAppLocation =
  | 'hero'
  | 'card'
  | 'tier'
  | 'floating'
  | 'cta-band'
  | 'nav'
  | 'footer'
  | 'article'
  | 'article-end'
  | 'visiting-panel'
  | 'contact'
  | 'selector'
  | 'testimonials'
  | 'steps'
  | 'split'
  | 'inline'

interface WhatsAppLinkProps {
  /** Explicit message. Falls back to the current page/visitor prefill from context. */
  text?: string | null
  location: WhatsAppLocation
  context?: string
  className?: string
  children: ReactNode
  showIcon?: boolean
  iconSize?: number
  ariaLabel?: string
}

export function WhatsAppLink({
  text,
  location,
  context,
  className = 'btn-whatsapp',
  children,
  showIcon = true,
  iconSize = 20,
  ariaLabel,
}: WhatsAppLinkProps) {
  const pathname = usePathname()
  const { number, prefill } = useWhatsApp()
  const message = (text || '').trim() || prefill
  const href = buildWhatsAppLink({ number, text: message })

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={ariaLabel}
      onClick={() =>
        track('whatsapp_click', {
          location,
          context,
          page_path: pathname,
          prefill_length: message.length,
        })
      }
    >
      {showIcon && <WhatsappLogo size={iconSize} weight="fill" aria-hidden />}
      {children}
    </a>
  )
}
