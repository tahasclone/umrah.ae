import Image from 'next/image'
import Link from 'next/link'

import { mediaAlt, mediaUrl } from '@/lib/media'
import type { Post } from '@/payload-types'

interface ArticleCardProps {
  post: Post
  /** Wide lead card (larger type, 16:9 on desktop). */
  lead?: boolean
  priority?: boolean
}

/** One card design everywhere: 3:2 image, headline, one-line standfirst, reading time. No publish dates. */
export function ArticleCard({ post, lead = false, priority = false }: ArticleCardProps) {
  const imageUrl = mediaUrl(post.featuredImage)
  return (
    <Link href={`/insights/${post.slug}`} className="group block">
      {imageUrl && (
        <div className={`relative overflow-hidden rounded-lg ${lead ? 'aspect-[3/2] md:aspect-[2/1]' : 'aspect-[3/2]'}`}>
          <Image
            src={imageUrl}
            alt={mediaAlt(post.featuredImage, post.title)}
            fill
            priority={priority}
            sizes={lead ? '(min-width: 1024px) 66vw, 100vw' : '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'}
            className="object-cover transition-transform duration-[var(--duration-slow)] group-hover:scale-[1.03]"
          />
        </div>
      )}
      {post.readingMinutes ? <p className="t-small mt-4 text-muted">{post.readingMinutes} min read</p> : null}
      <h3 className={`${lead ? 't-h2' : 't-h3'} mt-1.5 transition-colors group-hover:text-copper`}>{post.title}</h3>
      {post.excerpt && <p className={`t-small mt-2 text-body ${lead ? 'max-w-2xl' : ''}`}>{post.excerpt}</p>}
    </Link>
  )
}
