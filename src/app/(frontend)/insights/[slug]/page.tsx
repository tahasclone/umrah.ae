import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { JsonLd } from '@/components/seo/json-ld'
import { Breadcrumbs } from '@/components/ui/breadcrumbs'
import { Section } from '@/components/ui/section'
import { SetPagePrefill } from '@/components/whatsapp/set-page-prefill'
import { WhatsAppLink } from '@/components/whatsapp/whatsapp-link'
import { mediaAlt, mediaUrl } from '@/lib/media'
import { getPayload } from '@/lib/payload'
import { blogPostingSchema, breadcrumbSchema } from '@/lib/schema'

interface PostPageProps {
  params: Promise<{ slug: string }>
}

async function getPost(slug: string) {
  const payload = await getPayload()
  const result = await payload.find({
    collection: 'posts',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 1,
  })
  return result.docs[0] ?? null
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return {}
  const ogImage = mediaUrl(post.meta?.image ?? post.featuredImage)
  const description = post.meta?.description || post.excerpt || undefined

  return {
    title: post.meta?.title || post.title,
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

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()

  const payload = await getPayload()
  const [settings, more] = await Promise.all([
    payload.findGlobal({ slug: 'siteSettings' }),
    payload.find({
      collection: 'posts',
      where: { slug: { not_equals: slug } },
      sort: '-publishedAt',
      limit: 2,
      depth: 0,
    }),
  ])

  const imageUrl = mediaUrl(post.featuredImage)
  const path = `/insights/${post.slug}`
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Insights', href: '/insights' },
    { label: post.title, href: path },
  ]
  const founder = settings.founder
  const showFounder = post.authorIsFounder !== false && !isTodo(founder?.name)
  const prefill = post.whatsappPrefill || `Hello, I read "${post.title}" on umrah.ae and would like to plan my Umrah.`
  const published = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
    : null

  return (
    <>
      <SetPagePrefill text={prefill} />
      <JsonLd data={[breadcrumbSchema(crumbs), blogPostingSchema(post, settings, path)]} />

      <article>
        <header className="bg-surface">
          <div className="container-site max-w-3xl pt-8 pb-8 md:pt-10">
            <Breadcrumbs crumbs={crumbs.slice(0, 2)} className="mb-6" />
            <h1 className="t-h1">{post.title}</h1>
            <p className="t-small mt-4 flex flex-wrap items-center gap-x-3 text-muted">
              <Link href="/about" className="text-ink transition-colors hover:text-copper">
                {showFounder ? founder?.name : 'The umrah.ae team'}
              </Link>
              {published && <span>{published}</span>}
              {post.readingMinutes ? <span>{post.readingMinutes} min read</span> : null}
            </p>
          </div>
        </header>

        {imageUrl && (
          <div className="container-site max-w-4xl">
            <div className="relative aspect-video overflow-hidden rounded-lg">
              <Image
                src={imageUrl}
                alt={mediaAlt(post.featuredImage, post.title)}
                fill
                priority
                sizes="(min-width: 896px) 896px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        )}

        <div className="container-site max-w-3xl py-10 md:py-14">
          <div className="rich-text">
            <RichText data={post.body} />
          </div>

          {showFounder && (
            <aside className="mt-14 flex items-start gap-4 border-t border-line pt-8">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-aubergine font-display font-semibold text-on-dark">
                {founder?.name
                  ?.split(/\s+/)
                  .map((w) => w[0])
                  .slice(0, 2)
                  .join('')}
              </span>
              <div>
                <p className="font-sans text-sm font-medium text-ink">{founder?.name}</p>
                {founder?.jobTitle && <p className="t-small text-muted">{founder.jobTitle}</p>}
                {founder?.shortBio && <p className="t-small mt-2 max-w-prose text-body">{founder.shortBio}</p>}
                <Link href="/about" className="btn-link mt-2 text-sm">
                  About umrah.ae
                </Link>
              </div>
            </aside>
          )}
        </div>
      </article>

      <Section tone="dark">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="t-h2">Ready to plan your Umrah?</h2>
            <p className="t-body mt-3">Tell us your dates and who is travelling. We will come back with a plan and a quote.</p>
          </div>
          <WhatsAppLink location="article" text={prefill}>
            Chat with us on WhatsApp
          </WhatsAppLink>
        </div>
      </Section>

      {more.docs.length > 0 && (
        <Section tight>
          <p className="t-small font-medium text-ink">More insights</p>
          <ul className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {more.docs.map((p) => (
              <li key={p.id}>
                <Link href={`/insights/${p.slug}`} className="group block rounded-lg border border-line bg-surface-raised p-5 transition-colors hover:border-copper">
                  <p className="t-h3 text-lg transition-colors group-hover:text-copper">{p.title}</p>
                  {p.excerpt && <p className="t-small mt-2 text-body">{p.excerpt}</p>}
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}
    </>
  )
}
