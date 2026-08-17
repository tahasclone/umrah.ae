import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { RenderBlocks } from '@/components/blocks/render-blocks'
import { JsonLd } from '@/components/seo/json-ld'
import { SetPagePrefill } from '@/components/whatsapp/set-page-prefill'
import { crumbsForPage } from '@/lib/breadcrumbs'
import { mediaUrl } from '@/lib/media'
import { getPayload } from '@/lib/payload'
import { breadcrumbSchema, serviceSchema, websiteSchema } from '@/lib/schema'
import { resolvePrefill } from '@/lib/whatsapp'
import type { Package } from '@/payload-types'

interface PageProps {
  params: Promise<{ slug?: string[] }>
}

async function getPage(slugSegments?: string[]) {
  const slug = slugSegments?.length ? slugSegments.join('/') : 'home'
  const payload = await getPayload()
  const result = await payload.find({
    collection: 'pages',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 2,
  })
  return result.docs[0] ?? null
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const page = await getPage(slug)
  if (!page) return {}
  const ogImage = mediaUrl(page.meta?.image)
  const path = page.slug === 'home' ? '/' : `/${page.slug}`
  const title = page.meta?.title || page.title

  return {
    title: { absolute: page.meta?.title || `${page.title} | umrah.ae` },
    description: page.meta?.description || undefined,
    alternates: { canonical: path },
    openGraph: {
      title,
      description: page.meta?.description || undefined,
      url: path,
      images: [{ url: ogImage || '/og-default.png', width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image', images: [ogImage || '/og-default.png'] },
  }
}

export default async function CMSPage({ params }: PageProps) {
  const { slug } = await params
  const page = await getPage(slug)
  if (!page) notFound()

  const payload = await getPayload()
  const settings = await payload.findGlobal({ slug: 'siteSettings' })
  const pagePrefill = resolvePrefill(page.whatsappPrefill, settings.whatsapp?.defaultPrefill)
  const crumbs = crumbsForPage(page)
  const path = page.slug === 'home' ? '/' : `/${page.slug}`

  const packageBlock = page.layout?.find((b) => b.blockType === 'packageDetail')
  const pkg = packageBlock && typeof packageBlock.package === 'object' ? (packageBlock.package as Package) : null

  return (
    <>
      <SetPagePrefill text={pagePrefill} />
      <JsonLd
        data={[
          page.pageKey === 'home' ? websiteSchema(settings) : null,
          page.slug !== 'home' ? breadcrumbSchema(crumbs) : null,
          pkg ? serviceSchema(pkg, path) : null,
        ]}
      />
      <RenderBlocks blocks={page.layout} ctx={{ settings, page, pagePrefill }} crumbs={crumbs} />
    </>
  )
}
