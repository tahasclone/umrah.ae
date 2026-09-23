# umrah.ae

The umrah.ae website: a WhatsApp-first, mobile-first site for pilgrims travelling from the UAE, built on the Umrah Nation brand identity.

- **Next.js 16** (App Router, TypeScript) - public site
- **Payload CMS 3** - admin at `/admin`, same app
- **PostgreSQL** - via `@payloadcms/db-postgres`
- **Tailwind CSS 4** - all brand tokens in [src/styles/tokens.css](src/styles/tokens.css)
- **Docker** - `docker compose up` boots app + database

## Quick start (Docker)

```bash
cp .env.example .env                    # set PAYLOAD_SECRET at minimum
docker compose up -d --build            # runs DB migrations on start
docker compose exec app npm run seed    # loads all content + images
```

Site: http://localhost:3000 · Admin: http://localhost:3000/admin
Seed creates **admin@umrah.ae** / `SEED_ADMIN_PASSWORD` (default `umrah-admin-2026`). Change it after first login.

## Quick start (local dev)

```bash
npm install
docker run -d --name umrah-pg -e POSTGRES_USER=umrah -e POSTGRES_PASSWORD=umrah -e POSTGRES_DB=umrah -p 5432:5432 postgres:17-alpine
cp .env.example .env
npm run migrate && npm run seed
npm run dev
```

## The one job: WhatsApp

Every conversion path ends in a `wa.me` link with a **pre-filled message** that tells the team the context.

- `src/lib/whatsapp.ts` builds links; `src/components/whatsapp/whatsapp-link.tsx` renders them and fires the GA4 event `whatsapp_click` (with `location`, `page_path`, `prefill_length`).
- Message cascade: block/tier/package `whatsappPrefill` → page `whatsappPrefill` → visitor's "Who is travelling?" choice → Site Settings default.
- The floating button (`floating-whatsapp.tsx`) follows the current page's message and hides while the mobile menu is open.
- Forms fire `form_submit`. Analytics only load after the visitor accepts the consent banner (Consent Mode v2 defaults denied).

## Content model

Everything renders from Payload; nothing critical is hardcoded.

- **Collections**: `pages` (block layouts, nested slugs like `packages/by-air`), `packages` (tiers, durations, itinerary, inclusions, departures, partners, prefill), `posts` (Insights), `faqs` (targeted by `pageKeys`), `testimonials` (approved only; honest empty state), `formSubmissions`, `media`, `users`
- **Globals**: `header` (nested nav), `footer`, `siteSettings` (contact, WhatsApp, founder, licence, hours, trust claims, SEO/schema, consent)
- **Blocks** (16): hero, travellerSelector, packageCards, packageDetail, trustStrip, founderBlock, testimonials, faqList, insightsTeaser, stepsHowTo, siteList, splitFeature, featureList, ctaBand, richText, contactSection

## SEO and AI visibility

- JSON-LD from CMS data (`src/lib/schema/`): Organization + TravelAgency + LocalBusiness and Person sitewide, WebSite on home, Service on package pages, HowTo on the visa page, FAQPage wherever FAQs render, BlogPosting on articles (3 image ratios), BreadcrumbList everywhere. AggregateRating stays off until real rated reviews exist.
- `/robots.txt` explicitly allows GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended, Bingbot and others.
- `/llms.txt` is generated from the CMS.
- `/sitemap.xml`, canonicals, OG images (default brand card, article featured images), `hreflang` infrastructure ready for Arabic.
- Old URLs 301 to the new IA (see `next.config.ts`).

## Design system

Brand tokens (aubergine, copper, off-white, Sora display + Poppins body, one radius scale, warm shadows) live in `src/styles/tokens.css`. Composite utilities (`btn-primary`, `btn-whatsapp`, `t-h1`, `section-dark`, `pattern-girih`, ...) are Tailwind v4 `@utility` definitions in `src/app/(frontend)/globals.css`. Icons are Phosphor (`light` weight). The girih pattern is `public/pattern-girih.svg`. Favicon (`src/app/icon.svg`) keeps the copper square legible at 16px.

## Pre-launch checklist (owner)

Marked `TODO` in Site Settings and hidden from the public site until filled:

- Hotel and airline partner names (Site Settings and each package)
- GA4 measurement id, SMTP credentials, `NEXT_PUBLIC_SITE_URL` (switch to `https://umrah.ae` at launch)
- First genuine testimonial (tick "approved"), then re-add the testimonials section to the Home page in the CMS
- Road departure dates once the coach schedule is confirmed

Done: founder name, photo and bio (Irshad Ali Khan), DET licence no. 1566795, WhatsApp number 97142807374, socials (Facebook `UmrahAE`, Instagram `umrah_ae` only).

## Scripts

| Script | What it does |
|---|---|
| `npm run dev` / `build` / `start` | Dev server / production build / serve |
| `npm run migrate` | Apply DB migrations |
| `npm run seed` | Wipe and reload all content, media, globals |
| `npm run generate:types` / `generate:importmap` | Regenerate Payload types / admin import map |
| `npm run lint` | ESLint |

## Deployment

Any Docker host. For UAE-near latency prefer AWS Bahrain (me-south-1) or Frankfurt (eu-central-1). Put the app behind TLS, set `NEXT_PUBLIC_SITE_URL` to the real domain, configure SMTP and the real WhatsApp number, and submit the sitemap to Google Search Console and Bing Webmaster Tools.
