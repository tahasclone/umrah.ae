import { RichText } from '@payloadcms/richtext-lexical/react'
import { ArrowDown } from '@phosphor-icons/react/dist/ssr'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { FaqAccordion } from '@/components/blocks/faq-accordion'
import { ArticleCard } from '@/components/insights/article-card'
import { JsonLd } from '@/components/seo/json-ld'
import { Breadcrumbs } from '@/components/ui/breadcrumbs'
import { Section } from '@/components/ui/section'
import { SetPagePrefill } from '@/components/whatsapp/set-page-prefill'
import { WhatsAppLink } from '@/components/whatsapp/whatsapp-link'
import { articlePrefill, isSectionKey, postsInSection, publishedWhere, SECTION_LABEL, SECTION_TITLE, type SectionKey } from '@/lib/insights'
import { mediaAlt, mediaUrl } from '@/lib/media'
import { getPayload } from '@/lib/payload'
import { blogPostingSchema, breadcrumbSchema, faqSchema, placeSchema } from '@/lib/schema'
import type { Author, InsightsHub, Post } from '@/payload-types'

interface PostPageProps {
  params: Promise<{ slug: string }>
}

async function getPost(slug: string) {
  const payload = await getPayload()
  const result = await payload.find({
    collection: 'posts',
    where: { and: [{ slug: { equals: slug } }, publishedWhere] },
    limit: 1,
    depth: 2,
  })
  return result.docs[0] ?? null
}

const SECTION_META: Record<SectionKey, { title: string; description: string }> = {
  planning: {
    title: 'Planning Your Umrah: Guides for UAE Pilgrims',
    description: 'Visas, checklists, permits and timing: how to plan Umrah from the UAE properly, step by step.',
  },
  madinah: {
    title: 'Madinah: A Guide to the Holy Sites',
    description: 'The mosques, mountains and places of Madinah, in the order pilgrims visit them, with the story of each.',
  },
  makkah: {
    title: 'Makkah: A Guide to the Holy Sites',
    description: 'The holy sites of Makkah and the places around the Haram, explained for pilgrims from the UAE.',
  },
  beyond: {
    title: 'Beyond the Holy Cities',
    description: 'Journeys and places beyond Makkah and Madinah for pilgrims who want to see more.',
  },
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params
  if (isSectionKey(slug)) {
    const meta = SECTION_META[slug]
    return { title: { absolute: `${meta.title} | umrah.ae` }, description: meta.description, alternates: { canonical: `/insights/${slug}` } }
  }
  const post = await getPost(slug)
  if (!post) return {}
  const ogImage = mediaUrl(post.meta?.image ?? post.featuredImage)
  const description = post.meta?.description || post.excerpt || undefined
  // The layout's title template appends "| umrah.ae", so drop it from stored titles.
  const metaTitle = (post.meta?.title || post.title).replace(/\s*\|\s*umrah\.ae\s*$/i, '')

  return {
    title: metaTitle,
    description,
    alternates: { canonical: `/insights/${post.slug}` },
    openGraph: {
      title: post.meta?.title || post.title,
      description,
      type: 'article',
      url: `/insights/${post.slug}`,
      publishedTime: post.publishedAt || undefined,
      modifiedTime: post.updatedAt,
      images: [{ url: ogImage || '/og-default.png', width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image', images: [ogImage || '/og-default.png'] },
  }
}

const isTodo = (v?: string | null) => !v || /todo/i.test(v)

/* ---------- Section page (/insights/madinah etc.) ---------- */

async function SectionPage({ section }: { section: SectionKey }) {
  const payload = await getPayload()
  const [posts, hub] = await Promise.all([postsInSection(section), payload.findGlobal({ slug: 'insightsHub' })])
  const introKey = `${section}Intro` as keyof Pick<InsightsHub, 'madinahIntro' | 'makkahIntro' | 'planningIntro' | 'beyondIntro'>
  const intro = hub[introKey]
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Insights', href: '/insights' },
    { label: SECTION_LABEL[section], href: `/insights/${section}` },
  ]

  return (
    <>
      <SetPagePrefill text={`Hello, I was reading your ${SECTION_LABEL[section]} guides and would like to ask about Umrah. Ref: Insights-${section}`} />
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <section className="bg-surface">
        <div className="container-site pt-8 pb-8 md:pt-10">
          <Breadcrumbs crumbs={crumbs} className="mb-6" />
          <h1 className="t-h1 max-w-2xl">{SECTION_TITLE[section]}</h1>
          {intro ? (
            <div className="rich-text mt-5 max-w-2xl">
              <RichText data={intro} />
            </div>
          ) : null}
        </div>
      </section>
      <Section tight>
        {posts.length > 0 ? (
          <ul className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <li key={post.id}>
                <ArticleCard post={post} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="max-w-xl">
            <p className="t-body">New guides are added regularly. Ask us anything on WhatsApp.</p>
            <WhatsAppLink location="inline" className="btn-whatsapp mt-5">
              Chat on WhatsApp
            </WhatsAppLink>
          </div>
        )}
      </Section>
    </>
  )
}

/* ---------- Article page ---------- */

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params
  if (isSectionKey(slug)) return <SectionPage section={slug} />

  const post = await getPost(slug)
  if (!post) notFound()

  const payload = await getPayload()
  const settings = await payload.findGlobal({ slug: 'siteSettings' })
  const section = (post.section || 'planning') as SectionKey
  const sectionPosts = await postsInSection(section)

  const imageUrl = mediaUrl(post.featuredImage)
  const path = `/insights/${post.slug}`
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Insights', href: '/insights' },
    { label: SECTION_LABEL[section], href: `/insights/${section}` },
    { label: post.title, href: path },
  ]

  const author = typeof post.author === 'object' && post.author ? (post.author as Author) : null
  const reviewer = typeof post.reviewer === 'object' && post.reviewer ? (post.reviewer as Author) : null
  const founder = settings.founder
  const founderByline = !author && post.authorIsFounder !== false && !isTodo(founder?.name)
  const prefill = articlePrefill(post)
  const updated = new Date(post.updatedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

  const hasVisiting = Boolean(post.visiting?.where)
  const visitingRows = hasVisiting
    ? ([
        ['Where', post.visiting?.where],
        ['Getting there', post.visiting?.gettingThere],
        ['Best time', post.visiting?.bestTime],
        ['Time needed', post.visiting?.timeNeeded],
        ['Good to know', post.visiting?.goodToKnow],
      ].filter(([, v]) => Boolean(v)) as [string, string][])
    : []

  const faqs = (post.articleFaqs || []).map((f) => ({ id: f.id, question: f.question, answer: f.answer }))

  const index = sectionPosts.findIndex((p) => p.id === post.id)
  const nextPost = index >= 0 ? (sectionPosts[index + 1] ?? null) : null
  const relatedPicks = (post.related || []).filter((p): p is Post => typeof p === 'object' && p !== null)
  const related = (relatedPicks.length ? relatedPicks : sectionPosts.filter((p) => p.id !== post.id)).slice(0, 3)

  return (
    <>
      <SetPagePrefill text={prefill} />
      <JsonLd data={[breadcrumbSchema(crumbs), blogPostingSchema(post, settings, path), placeSchema(post), faqs.length ? faqSchema(faqs) : null]} />

      <article>
        {/* 1. Hero: full-width image, label + headline beneath it */}
        {imageUrl && (
          <div className="relative aspect-[3/2] max-h-[560px] w-full overflow-hidden sm:aspect-[2/1]">
            <Image src={imageUrl} alt={mediaAlt(post.featuredImage, post.title)} fill priority sizes="100vw" className="object-cover" />
          </div>
        )}
        <header className="bg-surface">
          <div className="container-site max-w-[720px] pt-8 md:pt-10">
            <Breadcrumbs crumbs={crumbs.slice(0, 3)} className="mb-5" />
            <Link href={`/insights/${section}`} className="eyebrow">
              {SECTION_LABEL[section]}
            </Link>
            <h1 className="t-h1 mt-2">{post.title}</h1>

            {/* 2. Standfirst */}
            {(post.standfirst || post.excerpt) && (
              <p className="t-caption mt-4 !text-[1.2rem] leading-relaxed text-body">{post.standfirst || post.excerpt}</p>
            )}

            {/* 3. Byline: author, reviewed by, reading time, updated date only */}
            <p className="t-small mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-muted">
              {author ? (
                <Link href={`/insights/authors/${author.slug}`} className="text-ink transition-colors hover:text-copper">
                  {author.name}
                </Link>
              ) : (
                <Link href="/about" className="text-ink transition-colors hover:text-copper">
                  {founderByline ? founder?.name : 'The umrah.ae team'}
                </Link>
              )}
              {reviewer && (
                <span>
                  Reviewed by{' '}
                  <Link href={`/insights/authors/${reviewer.slug}`} className="text-ink transition-colors hover:text-copper">
                    {reviewer.name}
                  </Link>
                </span>
              )}
              {post.readingMinutes ? <span>{post.readingMinutes} min read</span> : null}
              <span>Updated {updated}</span>
            </p>

            {/* 4. Jump link */}
            {hasVisiting && (
              <a href="#visiting" className="btn-link mt-5 text-sm">
                Planning a visit? Jump to the visiting guide
                <ArrowDown size={16} weight="bold" aria-hidden />
              </a>
            )}
          </div>
        </header>

        {/* 5. Body (+ 6. pull-quote styling via .rich-text-article) */}
        <div className="container-site max-w-[720px] py-10 md:py-12">
          <div className="rich-text rich-text-article">
            <RichText data={post.body} />
          </div>

          {!hasVisiting && (
            <WhatsAppLink location="article-end" text={prefill} className="btn-whatsapp mt-10">
              Ask us about your Umrah
            </WhatsAppLink>
          )}

          {/* 7. Visiting panel */}
          {hasVisiting && (
            <aside id="visiting" className="mt-12 scroll-mt-24 rounded-lg bg-surface-sunken p-6 md:p-8">
              <div className="divider-copper mb-5" aria-hidden />
              <h2 className="t-h3">Visiting {post.title}</h2>
              <dl className="mt-5 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-[auto_1fr]">
                {visitingRows.map(([label, value]) => (
                  <div key={label} className="sm:col-span-2 sm:grid sm:grid-cols-subgrid">
                    <dt className="t-small font-medium text-ink">{label}</dt>
                    <dd className="t-small mt-0.5 text-body sm:mt-0">{value}</dd>
                  </div>
                ))}
              </dl>
              {post.visiting?.packagesNote && <p className="t-body mt-5">{post.visiting.packagesNote}</p>}
              <WhatsAppLink location="visiting-panel" text={prefill} className="btn-whatsapp mt-6">
                Plan this visit with us
              </WhatsAppLink>
            </aside>
          )}

          {/* 8. Questions */}
          {faqs.length > 0 && (
            <div className="mt-12">
              <h2 className="t-h3 mb-4">Questions</h2>
              <FaqAccordion faqs={faqs} openFirst={false} />
            </div>
          )}
        </div>
      </article>

      {/* 9. Continue through */}
      {(nextPost || true) && (
        <Section tone="sunken" tight>
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            {nextPost ? (
              <Link
                href={`/insights/${nextPost.slug}`}
                className="group block max-w-xl rounded-lg border border-line bg-surface-raised p-6 transition-colors hover:border-copper"
              >
                <p className="t-small text-muted">Continue through {SECTION_LABEL[section]}</p>
                <p className="t-h3 mt-1.5 transition-colors group-hover:text-copper">{nextPost.title}</p>
                {nextPost.excerpt && <p className="t-small mt-2 text-body">{nextPost.excerpt}</p>}
              </Link>
            ) : (
              <div />
            )}
            <Link href={`/insights/${section}`} className="btn-link shrink-0">
              Back to all of {SECTION_LABEL[section]}
            </Link>
          </div>
        </Section>
      )}

      {/* 10. Related reading */}
      {related.length > 0 && (
        <Section tight>
          <h2 className="t-h3">Related reading</h2>
          <ul className="mt-6 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-3">
            {related.map((p) => (
              <li key={p.id}>
                <ArticleCard post={p} />
              </li>
            ))}
          </ul>
        </Section>
      )}
    </>
  )
}
