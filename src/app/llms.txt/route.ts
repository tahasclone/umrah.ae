import { getPayload } from '@/lib/payload'

export const dynamic = 'force-dynamic'

/**
 * /llms.txt: a plain-Markdown summary of the site for AI assistants.
 * Built from the CMS so it stays current without a deploy.
 */
export async function GET() {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '')
  const payload = await getPayload()
  const [settings, pages, posts, faqs] = await Promise.all([
    payload.findGlobal({ slug: 'siteSettings' }),
    payload.find({ collection: 'pages', limit: 100, depth: 0, sort: 'slug' }),
    payload.find({ collection: 'posts', limit: 50, depth: 0, sort: '-publishedAt' }),
    payload.find({ collection: 'faqs', limit: 30, depth: 0, sort: 'order' }),
  ])

  const brand = settings.brandName || 'umrah.ae'
  const lines: string[] = []
  lines.push(`# ${brand}`)
  lines.push('')
  lines.push(`> ${settings.tagline || 'Umrah packages, visa services and guided Ziyarat for pilgrims travelling from the UAE.'}`)
  lines.push('')
  if (settings.defaultSEO?.description) lines.push(settings.defaultSEO.description, '')
  lines.push(`Operated by ${settings.legalName || brand} in Dubai, United Arab Emirates.`)
  if (settings.founder?.name && !/todo/i.test(settings.founder.name)) {
    lines.push(`Founder: ${settings.founder.name}${settings.founder.jobTitle ? `, ${settings.founder.jobTitle}` : ''}.`)
  }
  if (settings.licence?.number && !/todo/i.test(settings.licence.number)) {
    lines.push(`Licence: ${settings.licence.issuer || 'DET'} no. ${settings.licence.number}.`)
  }
  lines.push(`Contact: WhatsApp ${settings.whatsapp?.displayNumber || settings.phone || ''}, ${settings.email || ''}.`)
  lines.push('')

  lines.push('## Pages')
  for (const page of pages.docs) {
    const url = page.slug === 'home' ? siteUrl : `${siteUrl}/${page.slug}`
    const desc = page.meta?.description ? `: ${page.meta.description}` : ''
    lines.push(`- [${page.title}](${url})${desc}`)
  }
  lines.push(`- [Insights](${siteUrl}/insights): practical guides for UAE pilgrims`)
  lines.push('')

  if (posts.docs.length) {
    lines.push('## Insights')
    for (const post of posts.docs) {
      lines.push(`- [${post.title}](${siteUrl}/insights/${post.slug})${post.excerpt ? `: ${post.excerpt}` : ''}`)
    }
    lines.push('')
  }

  if (faqs.docs.length) {
    lines.push('## Frequently asked questions')
    for (const faq of faqs.docs) {
      lines.push(`- **${faq.question}** ${faq.answer}`)
    }
    lines.push('')
  }

  lines.push('## Notes')
  lines.push('- No prices are published online. Quotes are given on WhatsApp.')
  lines.push('- Serving pilgrims across all seven emirates.')
  lines.push(`- Full sitemap: ${siteUrl}/sitemap.xml`)

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  })
}
