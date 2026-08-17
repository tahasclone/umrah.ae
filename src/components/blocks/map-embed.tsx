interface MapEmbedProps {
  embedUrl?: string | null
}

export function MapEmbed({ embedUrl }: MapEmbedProps) {
  const url = embedUrl || process.env.GOOGLE_MAPS_EMBED_URL
  if (!url) return null

  return (
    <section aria-label="Office location">
      <iframe
        src={url}
        title="Office location on Google Maps"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        className="h-80 w-full border-0 grayscale-[35%]"
      />
    </section>
  )
}
