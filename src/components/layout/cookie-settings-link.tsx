'use client'

export function CookieSettingsLink() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event('umrah:consent-open'))}
      className="transition-colors hover:text-copper"
    >
      Cookie settings
    </button>
  )
}
