'use client'

import { CaretDown, List, Phone, X } from '@phosphor-icons/react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import { WhatsAppLink } from '@/components/whatsapp/whatsapp-link'
import type { Header, SiteSetting } from '@/payload-types'

import { BrandMark } from './brand-mark'

interface SiteHeaderProps {
  header: Header
  settings: SiteSetting
}

type NavItem = NonNullable<Header['navItems']>[number]

export function SiteHeader({ header, settings }: SiteHeaderProps) {
  const pathname = usePathname()
  const reduceMotion = useReducedMotion()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [mobileGroup, setMobileGroup] = useState<string | null>(null)
  const closeTimer = useRef<number | null>(null)

  const navItems = header.navItems ?? []
  const displayNumber = settings.whatsapp?.displayNumber || settings.phone

  // close everything on route change (derived-state pattern instead of an effect)
  const [lastPath, setLastPath] = useState(pathname)
  if (lastPath !== pathname) {
    setLastPath(pathname)
    setMobileOpen(false)
    setOpenMenu(null)
  }

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    window.dispatchEvent(new CustomEvent('umrah:menu', { detail: mobileOpen }))
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenu(null)
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const isActive = (href?: string | null) => {
    if (!href) return false
    if (href === '/') return pathname === '/'
    return pathname === href || pathname.startsWith(`${href}/`)
  }
  const groupActive = (item: NavItem) =>
    isActive(item.href) || (item.children ?? []).some((child) => isActive(child.href))

  const openWithDelay = (id: string) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
    setOpenMenu(id)
  }
  const closeWithDelay = () => {
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 120)
  }

  return (
    <header className="sticky top-0 z-50 bg-aubergine text-on-dark shadow-[0_1px_0_0_rgb(255_255_255/0.06)]">
      <div className="container-site flex h-16 items-center justify-between gap-4 md:h-[72px]">
        <BrandMark />

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navItems.map((item) => {
            const id = item.id || item.label
            const hasChildren = (item.children?.length ?? 0) > 0
            const active = groupActive(item)
            const linkClass = `relative flex h-10 items-center gap-1 rounded-md px-3 font-sans text-[15px] transition-colors hover:text-copper ${
              active ? 'text-on-dark after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-copper' : 'text-on-dark/90'
            }`

            if (!hasChildren) {
              return (
                <Link key={id} href={item.href || '/'} className={linkClass}>
                  {item.label}
                </Link>
              )
            }

            const open = openMenu === id
            return (
              <div
                key={id}
                className="relative"
                onMouseEnter={() => openWithDelay(id)}
                onMouseLeave={closeWithDelay}
              >
                <button
                  type="button"
                  className={linkClass}
                  aria-expanded={open}
                  aria-haspopup="menu"
                  onClick={() => setOpenMenu(open ? null : id)}
                  onFocus={() => openWithDelay(id)}
                >
                  {item.label}
                  <CaretDown size={14} weight="bold" className={`transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden />
                </button>
                <AnimatePresence>
                  {open && (
                    <motion.div
                      role="menu"
                      initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduceMotion ? undefined : { opacity: 0, y: 6 }}
                      transition={{ duration: 0.16 }}
                      className="absolute top-full left-0 mt-2 w-[22rem] rounded-lg border border-line bg-surface-raised p-2 text-ink shadow-3"
                      onMouseEnter={() => openWithDelay(id)}
                      onMouseLeave={closeWithDelay}
                    >
                      {item.children?.map((child) => (
                        <Link
                          key={child.id || child.href}
                          role="menuitem"
                          href={child.href}
                          onClick={() => setOpenMenu(null)}
                          className={`block rounded-md px-3 py-2.5 transition-colors hover:bg-copper-tint ${
                            isActive(child.href) ? 'bg-copper-tint/60' : ''
                          }`}
                        >
                          <span className="block font-sans text-[15px] font-medium text-ink">{child.label}</span>
                          {child.description && <span className="t-small block text-muted">{child.description}</span>}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </nav>

        {/* Right cluster */}
        <div className="flex items-center gap-2 sm:gap-3">
          {header.showWhatsAppInBar !== false && displayNumber && (
            <>
              <WhatsAppLink
                location="nav"
                className="hidden items-center gap-1.5 rounded-md px-2 py-1.5 font-sans text-sm text-on-dark/90 transition-colors hover:text-copper xl:flex"
                iconSize={18}
              >
                WhatsApp
              </WhatsAppLink>
              <a
                href={`tel:${displayNumber.replace(/[^+\d]/g, '')}`}
                className="hidden items-center gap-1.5 rounded-md px-2 py-1.5 font-sans text-sm text-on-dark/90 transition-colors hover:text-copper xl:flex"
              >
                <Phone size={18} weight="regular" aria-hidden />
                Call
              </a>
            </>
          )}
          <Link
            href={header.ctaHref || '/contact'}
            className="btn hidden min-h-10 bg-surface px-4 text-sm text-aubergine hover:bg-copper hover:text-white sm:inline-flex"
          >
            {header.ctaLabel || 'Contact'}
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className="flex h-11 w-11 items-center justify-center rounded-md text-on-dark transition-colors hover:bg-white/10 lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X size={24} weight="regular" /> : <List size={24} weight="regular" />}
          </button>
        </div>
      </div>

      {/* Mobile sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 0.61, 0.36, 1] }}
            className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-aubergine-deep lg:hidden"
          >
            <nav className="container-site flex min-h-full flex-col py-4" aria-label="Mobile">
              <ul className="flex flex-col divide-y divide-white/10">
                {navItems.map((item) => {
                  const id = item.id || item.label
                  const hasChildren = (item.children?.length ?? 0) > 0
                  if (!hasChildren) {
                    return (
                      <li key={id}>
                        <Link
                          href={item.href || '/'}
                          className={`flex min-h-14 items-center font-display text-lg ${
                            isActive(item.href) ? 'text-copper' : 'text-on-dark'
                          }`}
                        >
                          {item.label}
                        </Link>
                      </li>
                    )
                  }
                  const open = mobileGroup === id
                  return (
                    <li key={id}>
                      <button
                        type="button"
                        onClick={() => setMobileGroup(open ? null : id)}
                        aria-expanded={open}
                        className={`flex min-h-14 w-full items-center justify-between font-display text-lg ${
                          groupActive(item) ? 'text-copper' : 'text-on-dark'
                        }`}
                      >
                        {item.label}
                        <CaretDown size={18} weight="bold" className={`transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden />
                      </button>
                      {open && (
                        <ul className="mb-3 flex flex-col gap-1 pl-3">
                          {item.children?.map((child) => (
                            <li key={child.id || child.href}>
                              <Link
                                href={child.href}
                                className={`block rounded-md py-2.5 font-sans text-base ${
                                  isActive(child.href) ? 'text-copper' : 'text-on-dark-muted'
                                }`}
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  )
                })}
              </ul>

              <div className="mt-auto flex flex-col gap-3 pt-8 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
                {displayNumber && (
                  <>
                    <WhatsAppLink location="nav" className="btn-whatsapp w-full">
                      WhatsApp
                    </WhatsAppLink>
                    <a href={`tel:${displayNumber.replace(/[^+\d]/g, '')}`} className="btn-secondary-on-dark w-full">
                      Call {displayNumber}
                    </a>
                  </>
                )}
                <Link href={header.ctaHref || '/contact'} className="btn-secondary-on-dark w-full">
                  {header.ctaLabel || 'Contact'}
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
