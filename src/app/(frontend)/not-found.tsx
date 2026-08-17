import Link from 'next/link'

import { WhatsAppLink } from '@/components/whatsapp/whatsapp-link'

export default function NotFound() {
  return (
    <section className="section">
      <div className="container-site max-w-2xl">
        <div className="divider-copper mb-5" aria-hidden />
        <h1 className="t-h1">That page is not here.</h1>
        <p className="t-body mt-4">
          It may have moved when we rebuilt the site. The links below will get you where you need to go, or message us and
          we will point you the right way.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn-primary">
            Back to home
          </Link>
          <WhatsAppLink location="inline" text="Hello, I was looking for a page on umrah.ae and it is missing.">
            Ask on WhatsApp
          </WhatsAppLink>
        </div>
      </div>
    </section>
  )
}
