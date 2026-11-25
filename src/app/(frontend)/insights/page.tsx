import type { Metadata } from 'next'
import Link from 'next/link'

import { ArticleCard } from '@/components/insights/article-card'
import { Reveal } from '@/components/motion/reveal'
import { JsonLd } from '@/components/seo/json-ld'
import { Breadcrumbs } from '@/components/ui/breadcrumbs'
import { Section } from '@/components/ui/section'
import { SetPagePrefill } from '@/components/whatsapp/set-page-prefill'
import { WhatsAppLink } from '@/components/whatsapp/whatsapp-link'
import { publishedWhere, SECTION_TITLE, postsInSection } from '@/lib/insights'
import { getPayload } from '@/lib/payload'
import { breadcrumbSchema } from '@/lib/schema'
import type { Post } from '@/payload-types'

export const metadata: Metadata = {
  title: 'Insights: Guides to the Holy Sites and Planning Umrah',
  description:
    'A guide library for pilgrims travelling from the UAE: the holy sites of Makkah and Madinah, place by place, and how to plan Umrah well.',
  alternates: { canonical: '/insights' },
}


function CityRow({ id, title, posts, moreHref, moreLabel }: { id: string; title: string; posts: Post[]; moreHref: string; moreLabel: string }) {
  if (!posts.length) return null
  const [lead, ...rest] = posts
  return (
    <Section id={id} tight>
      <div className="flex items-end justify-between gap-4">
        <h2 className="t-h2">{title}</h2>
        <Link href={moreHref} className="btn-link shrink-0">
          {moreLabel}
        </Link>
      </div>
      <div className="mt-8 space-y-10">
        <Reveal>
          <ArticleCard post={lead} lead />
        </Reveal>
        {rest.length > 0 && (
          <ul className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {rest.slice(0, 6).map((post, index) => (
              <Reveal key={post.id} as="li" delay={(index % 3) * 0.06}>
                <ArticleCard post={post} />
              </Reveal>
            ))}
          </ul>
        )}
      </div>
    </Section>
  )
}

export default async function InsightsPage() {
  const payload = await getPayload()
  const [featuredRes, hub, madinah, makkah, beyond, seasonalRes, planningAll] = await Promise.all([
    payload.find({ collection: 'posts', where: { and: [{ featured: { equals: true } }, publishedWhere] }, sort: '-publishedAt', limit: 1, depth: 1 }),
    payload.findGlobal({ slug: 'insightsHub', depth: 1 }),
    postsInSection('madinah', 7),
    postsInSection('makkah', 7),
    postsInSection('beyond', 3),
    payload.find({ collection: 'posts', where: { and: [{ seasonal: { equals: true } }, publishedWhere] }, sort: 'sortOrder', limit: 3, depth: 1 }),
    postsInSection('planning', 4),
  ])
  const featured = featuredRes.docs[0] ?? null
  // The featured story never repeats in the rows below it.
  const notFeatured = (list: Post[]) => list.filter((p) => p.id !== featured?.id)
  const planningPicks = (hub.planningPicks || []).filter((p): p is Post => typeof p === 'object' && p !== null)
  const planning = notFeatured(planningPicks.length ? planningPicks.slice(0, 4) : planningAll)
  const madinahRow = notFeatured(madinah)
  const makkahRow = notFeatured(makkah)
  const beyondRow = notFeatured(beyond)
  const seasonal = notFeatured(seasonalRes.docs)
  // Chips only for sections that actually render, so none of them lead nowhere.
  const chips = [
    planning.length ? { label: 'Planning', href: '#planning' } : null,
    madinahRow.length ? { label: 'Madinah', href: '#madinah' } : null,
    makkahRow.length ? { label: 'Makkah', href: '#makkah' } : null,
    beyondRow.length ? { label: 'Beyond', href: '#beyond' } : null,
  ].filter((c): c is { label: string; href: string } => c !== null)
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Insights', href: '/insights' },
  ]

  return (
    <>
      <SetPagePrefill text="Hello, I read one of your guides and have a question about planning Umrah from the UAE. Ref: Insights" />
      <JsonLd data={breadcrumbSchema(crumbs)} />

      <section className="bg-surface">
        <div className="container-site pt-8 pb-8 md:pt-10">
          <Breadcrumbs crumbs={crumbs} className="mb-6" />
          <h1 className="t-h1 max-w-2xl">Insights</h1>
          <p className="t-body mt-4 max-w-xl">
            A guide to the holy sites and to planning Umrah from the UAE, arranged like a guidebook: by place and by task.
          </p>
          <nav aria-label="Insights sections" className="mt-7 flex flex-wrap gap-2">
            {chips.map((chip) => (
              <a
                key={chip.href}
                href={chip.href}
                className="inline-flex min-h-10 items-center rounded-pill border border-line-strong bg-surface-raised px-4 font-sans text-sm text-ink transition-colors hover:border-copper hover:text-copper"
              >
                {chip.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {featured && (
        <Section tone="sunken" tight>
          <Reveal as="article">
            <ArticleCard post={featured} lead priority />
          </Reveal>
        </Section>
      )}

      {planning.length > 0 && (
        <Section id="planning" tight>
          <div className="flex items-end justify-between gap-4">
            <h2 className="t-h2">{SECTION_TITLE.planning}</h2>
            <Link href="/insights/planning" className="btn-link shrink-0">
              All planning guides
            </Link>
          </div>
          <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {planning.map((post, index) => (
              <Reveal key={post.id} as="li" delay={(index % 4) * 0.05}>
                <ArticleCard post={post} />
              </Reveal>
            ))}
          </ul>
        </Section>
      )}

      <CityRow id="madinah" title="Madinah" posts={madinahRow} moreHref="/insights/madinah" moreLabel="All of Madinah" />
      <CityRow id="makkah" title="Makkah" posts={makkahRow} moreHref="/insights/makkah" moreLabel="All of Makkah" />

      {beyondRow.length > 0 && (
        <Section id="beyond" tight>
          <div className="flex items-end justify-between gap-4">
            <h2 className="t-h2">{SECTION_TITLE.beyond}</h2>
            <Link href="/insights/beyond" className="btn-link shrink-0">
              All Beyond guides
            </Link>
          </div>
          <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-3">
            {beyondRow.map((post, index) => (
              <Reveal key={post.id} as="li" delay={index * 0.06}>
                <ArticleCard post={post} />
              </Reveal>
            ))}
          </ul>
        </Section>
      )}

      {seasonal.length > 0 && (
        <Section tone="sunken" tight>
          <h2 className="t-h2">In season</h2>
          <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-3">
            {seasonal.map((post) => (
              <li key={post.id}>
                <ArticleCard post={post} />
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section tone="dark">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="t-h2">Have a question these guides do not answer?</h2>
            <p className="t-body mt-3">Ask us directly. A person replies, usually within the hour, 9am to 9pm Gulf time.</p>
          </div>
          <WhatsAppLink location="cta-band">Chat on WhatsApp</WhatsAppLink>
        </div>
      </Section>
    </>
  )
}
