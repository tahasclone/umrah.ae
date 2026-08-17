interface JsonLdProps {
  data: Record<string, unknown> | Array<Record<string, unknown> | null | undefined> | null | undefined
}

/** Emits JSON-LD in a script tag. Accepts one node or a list; nulls are dropped. */
export function JsonLd({ data }: JsonLdProps) {
  const nodes = (Array.isArray(data) ? data : [data]).filter(Boolean)
  if (!nodes.length) return null
  const payload = nodes.length === 1 ? nodes[0] : nodes
  return (
    <script
      type="application/ld+json"
      // JSON is escaped so a "</script>" inside content can't break out
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload).replace(/</g, '\\u003c') }}
    />
  )
}
