'use client'

import { WhatsappLogo } from '@phosphor-icons/react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

import { track } from '@/lib/analytics'
import { buildWhatsAppLink } from '@/lib/whatsapp'

import { useWhatsApp } from './whatsapp-provider'

interface FloatingWhatsAppProps {
  label?: string
  displayNumber?: string | null
}

/**
 * Persistent WhatsApp CTA. Large and labelled on mobile (where it matters most),
 * compact-with-label on desktop. Honours safe-area insets and reduced motion.
 */
export function FloatingWhatsApp({ label = 'WhatsApp us', displayNumber }: FloatingWhatsAppProps) {
  const pathname = usePathname()
  const { number, prefill } = useWhatsApp()
  const reduceMotion = useReducedMotion()
  const [visible, setVisible] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(true), 400)
    const onMenu = (event: Event) => setMenuOpen(Boolean((event as CustomEvent<boolean>).detail))
    window.addEventListener('umrah:menu', onMenu)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('umrah:menu', onMenu)
    }
  }, [])

  if (!number) return null
  const href = buildWhatsAppLink({ number, text: prefill })

  return (
    <AnimatePresence>
      {visible && !menuOpen && (
        <motion.a
          key="floating-wa"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat with us on WhatsApp${displayNumber ? `, ${displayNumber}` : ''}`}
          onClick={() =>
            track('whatsapp_click', { location: 'floating', page_path: pathname, prefill_length: prefill.length })
          }
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: 12 }}
          transition={{ duration: 0.32, ease: [0.22, 0.61, 0.36, 1] }}
          className="fixed right-4 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-40 flex h-14 items-center gap-2.5 rounded-pill bg-whatsapp pr-5 pl-4 font-sans text-[15px] font-medium text-white shadow-3 transition-transform duration-[var(--duration-fast)] hover:scale-[1.03] active:scale-[0.98] md:right-6 md:bottom-6"
        >
          <WhatsappLogo size={26} weight="fill" aria-hidden />
          <span>{label}</span>
        </motion.a>
      )}
    </AnimatePresence>
  )
}
