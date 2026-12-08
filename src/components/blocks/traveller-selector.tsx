'use client'

import { ArrowRight } from '@phosphor-icons/react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

import { Icon } from '@/components/ui/icon'
import { WhatsAppLink } from '@/components/whatsapp/whatsapp-link'
import { useWhatsApp } from '@/components/whatsapp/whatsapp-provider'
import { track } from '@/lib/analytics'
import type { TravellerSelectorBlock } from '@/payload-types'

const STORAGE_KEY = 'umrah.traveller'

export function TravellerSelector({ block }: { block: TravellerSelectorBlock }) {
  const router = useRouter()
  const { setVisitorPrefill } = useWhatsApp()
  const options = block.options ?? []
  const [selected, setSelected] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null
    try {
      const saved = window.sessionStorage.getItem(STORAGE_KEY)
      return saved && options.some((o) => o.key === saved && o.mode === 'prefill') ? saved : null
    } catch {
      return null
    }
  })

  const choose = (option: (typeof options)[number]) => {
    track('traveller_select', { traveller: option.key })
    if (option.mode === 'link' && option.href) {
      router.push(option.href)
      return
    }
    const next = selected === option.key ? null : option.key
    setSelected(next)
    setVisitorPrefill(next ? option.prefill || null : null)
    try {
      if (next) window.sessionStorage.setItem(STORAGE_KEY, next)
      else window.sessionStorage.removeItem(STORAGE_KEY)
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new CustomEvent('umrah:traveller', { detail: next }))
  }

  const active = options.find((o) => o.key === selected)

  return (
    <section className="section-sunken section-tight">
      <div className="container-site">
        <div className="max-w-2xl">
          {block.title && <h2 className="t-h3">{block.title}</h2>}
          {block.intro && <p className="t-small mt-2 text-muted">{block.intro}</p>}
        </div>

        <div role="group" aria-label={block.title || 'Who is travelling?'} className="mt-6 flex flex-wrap gap-2.5">
          {options.map((option) => {
            const isActive = option.key === selected
            const chipClass = `inline-flex min-h-12 items-center gap-2 rounded-md border px-4 font-sans text-[15px] transition-colors duration-[var(--duration-fast)] ${
              isActive
                ? 'border-aubergine bg-aubergine text-on-dark'
                : 'border-line-strong bg-surface-raised text-ink hover:border-copper hover:text-copper'
            }`
            // Link-type options are real links, so they navigate even before hydration.
            if (option.mode === 'link' && option.href) {
              return (
                <Link
                  key={option.id || option.key}
                  href={option.href}
                  onClick={() => track('traveller_select', { traveller: option.key })}
                  className={chipClass}
                >
                  <Icon name={option.icon} size={20} weight="light" />
                  {option.label}
                  <ArrowRight size={14} weight="bold" aria-hidden />
                </Link>
              )
            }
            return (
              <button
                key={option.id || option.key}
                type="button"
                onClick={() => choose(option)}
                aria-pressed={isActive}
                className={chipClass}
              >
                <Icon name={option.icon} size={20} weight="light" />
                {option.label}
              </button>
            )
          })}
        </div>

        <div className="mt-5 min-h-12" aria-live="polite">
          {active && (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              {active.note && <p className="t-small text-body">{active.note}</p>}
              <WhatsAppLink location="selector" context={active.key} text={active.prefill} className="btn-link" iconSize={18}>
                Your WhatsApp message is ready
              </WhatsAppLink>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
