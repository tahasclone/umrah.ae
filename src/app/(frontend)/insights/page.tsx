import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { Reveal } from '@/components/motion/reveal'
import { JsonLd } from '@/components/seo/json-ld'
import { Breadcrumbs } from '@/components/ui/breadcrumbs'
import { Section } from '@/components/ui/section'
import { SetPagePrefill } from '@/components/whatsapp/set-page-prefill'
import { WhatsAppLink } from '@/components/whatsapp/whatsapp-link'
import { mediaAlt, mediaUrl } from '@/lib/media'
import { getPayload } from '@/lib/payload'
import { breadcrumbSchema } from '@/lib/schema'

export const metadata: Metadata = {
  title: 'Insights',
  description:
    'Practical, current guides for pilgrims travelling from the UAE: visa rules, checklists, permits, and how to plan well.',
  alternates: { canonical: '/insights' },
  openGraph: { images: [{ url: '/og-default.png', width: 1200, height: 630 }] },
}

const CATEGORY_LABEL: Record<string, string> = {
  guides: 'Guide',
  visa: 'Visa',
  planning: 'Planning',
  spiritual: 'Reflection',
}

export default async function InsightsPage() {
  const payload = await getPayload()
  const [posts, settings] = await Promise.all([
    payload.find({ collection: 'posts', sort: '-publishedAt', limit: 50, depth: 1 }),
    payload.findGlobal({ slug: 'siteSettings' }),
  ])
  const [lead, ...rest] = posts.docs
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Insights', href: '/insights' },
  ]

  return (
    <>
      <SetPagePrefill text="Hello, I read one of your guides and have a question about planning Umrah from the UAE." />
      <JsonLd data={breadcrumbSchema(crumbs)} />

      <section className="bg-surface">
        <div className="container-site pt-8 pb-10 md:pt-10 md:pb-12">
          <Breadcrumbs crumbs={crumbs} className="mb-6" />
          <h1 className="t-h1 max-w-2xl">Insights</h1>
          <p className="t-body mt-4 max-w-xl">
            Straight answers for pilgrims travelling from the UAE. Written by people who make this journey often, and kept
            current as the rules change.
          </p>
        </div>
      </section>

      {lead && (
        <Section tone="sunken" tight>
          <Reveal as="article" className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-14">
            {mediaUrl(lead.featuredImage) && (
              <Link href={`/insights/${lead.slug}`} className="relative block aspect-video overflow-hidden rounded-lg">
                <Image
                  src={mediaUrl(lead.featuredImage)!}
                  alt={mediaAlt(lead.featuredImage, lead.title)}
                  fill
                  priority
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </Link>
            )}
            <div>
              <p className="t-small text-muted">
                {lead.category ? CATEGORY_LABEL[lead.category] : 'Guide'}
                {lead.readingMinutes ? ` · ${lead.readingMinutes} min read` : ''}
              </p>
              <h2 className="t-h2 mt-2">
                <Link href={`/insights/${lead.slug}`} className="transition-colors hover:text-copper">
                  {lead.title}
                </Link>
              </h2>
              {lead.excerpt && <p className="t-body mt-4 max-w-prose">{lead.excerpt}</p>}
              <Link href={`/insights/${lead.slug}`} className="btn-link mt-6">
                Read the guide
              </Link>
            </div>
          </Reveal>
        </Section>
      )}

      {rest.length > 0 && (
        <Section>
          <ul className="mx-auto grid max-w-4xl grid-cols-1 justify-items-center gap-x-8 gap-y-12 sm:grid-cols-2">
            {rest.map((post, index) => {
              const imageUrl = mediaUrl(post.featuredImage)
              return (
                <Reveal key={post.id} delay={(index % 3) * 0.06} as="li">
                  <Link href={`/insights/${post.slug}`} className="group block">
                    {imageUrl && (
                      <div className="relative aspect-video overflow-hidden rounded-lg">
                        <Image
                          src={imageUrl}
                          alt={mediaAlt(post.featuredImage, post.title)}
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="object-cover transition-transform duration-[var(--duration-slow)] group-hover:scale-[1.03]"
                        />
                      </div>
                    )}
                    <p className="t-small mt-4 text-muted">
                      {post.category ? CATEGORY_LABEL[post.category] : 'Guide'}
                      {post.readingMinutes ? ` · ${post.readingMinutes} min read` : ''}
                    </p>
                    <h2 className="t-h3 mt-1.5 transition-colors group-hover:text-copper">{post.title}</h2>
                    {post.excerpt && <p className="t-small mt-2 text-body">{post.excerpt}</p>}
                  </Link>
                </Reveal>
              )
            })}
          </ul>
        </Section>
      )}

      <Section tone="dark">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="t-h2">Have a question these guides do not answer?</h2>
            <p className="t-body mt-3">Ask us directly. {settings.whatsapp?.hoursNote || 'A real person replies.'}</p>
          </div>
          <WhatsAppLink location="cta-band">Chat on WhatsApp</WhatsAppLink>
        </div>
      </Section>
    </>
  )
}
