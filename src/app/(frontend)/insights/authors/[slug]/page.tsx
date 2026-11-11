import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'

import { ArticleCard } from '@/components/insights/article-card'
import { JsonLd } from '@/components/seo/json-ld'
import { Breadcrumbs } from '@/components/ui/breadcrumbs'
import { Section } from '@/components/ui/section'
import { publishedWhere } from '@/lib/insights'
import { mediaAlt, mediaUrl } from '@/lib/media'
import { getPayload } from '@/lib/payload'
import { breadcrumbSchema } from '@/lib/schema'

interface AuthorPageProps {
  params: Promise<{ slug: string }>
}

async function getAuthor(slug: string) {
  const payload = await getPayload()
  const res = await payload.find({ collection: 'authors', where: { slug: { equals: slug } }, limit: 1, depth: 1 })
  return res.docs[0] ?? null
}

export async function generateMetadata({ params }: AuthorPageProps): Promise<Metadata> {
  const { slug } = await params
  const author = await getAuthor(slug)
  if (!author) return {}
  return {
    title: author.name,
    description: author.bio || `Guides on umrah.ae written or reviewed by ${author.name}.`,
    alternates: { canonical: `/insights/authors/${author.slug}` },
  }
}

export default async function AuthorPage({ params }: AuthorPageProps) {
  const { slug } = await params
  const author = await getAuthor(slug)
  if (!author) notFound()

  const payload = await getPayload()
  const posts = await payload.find({
    collection: 'posts',
    where: { and: [{ or: [{ author: { equals: author.id } }, { reviewer: { equals: author.id } }] }, publishedWhere] },
    sort: 'sortOrder',
    limit: 24,
    depth: 1,
  })

  const photoUrl = mediaUrl(author.photo)
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Insights', href: '/insights' },
    { label: author.name, href: `/insights/authors/${author.slug}` },
  ]

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <section className="bg-surface">
        <div className="container-site pt-8 pb-10 md:pt-10">
          <Breadcrumbs crumbs={crumbs} className="mb-6" />
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
            {photoUrl && (
              <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-lg">
                <Image src={photoUrl} alt={mediaAlt(author.photo, author.name)} fill sizes="112px" className="object-cover" />
              </div>
            )}
            <div>
              <h1 className="t-h1">{author.name}</h1>
              {author.role && <p className="t-small mt-1.5 text-muted">{author.role}</p>}
              {author.bio && <p className="t-body mt-4 max-w-2xl">{author.bio}</p>}
              {author.credentials && <p className="t-small mt-3 max-w-2xl text-muted">{author.credentials}</p>}
            </div>
          </div>
        </div>
      </section>
      {posts.docs.length > 0 && (
        <Section tight>
          <h2 className="t-h3">Guides by {author.name}</h2>
          <ul className="mt-6 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {posts.docs.map((post) => (
              <li key={post.id}>
                <ArticleCard post={post} />
              </li>
            ))}
          </ul>
        </Section>
      )}
    </>
  )
}
