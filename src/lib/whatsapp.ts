/** Digits only, no leading "+" (wa.me format). */
export function normaliseNumber(value?: string | null): string {
  return (value || '').replace(/\D/g, '')
}

export function buildWhatsAppLink({ number, text }: { number?: string | null; text?: string | null }): string {
  const digits = normaliseNumber(number) || normaliseNumber(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER)
  const base = `https://wa.me/${digits}`
  const trimmed = (text || '').trim()
  return trimmed ? `${base}?text=${encodeURIComponent(trimmed)}` : base
}

/** First non-empty candidate wins. */
export function resolvePrefill(...candidates: Array<string | null | undefined>): string {
  for (const candidate of candidates) {
    const value = (candidate || '').trim()
    if (value) return value
  }
  return ''
}
