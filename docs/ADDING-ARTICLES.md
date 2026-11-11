# Adding an Insights article (for the umrah.ae team)

Everything happens in the admin panel at **www.umrah.ae/admin** → **Insights**. No developer, no code release. The live site updates within seconds of saving.

## Add an article

1. **Insights → Create New.**
2. Fill in:
   - **Title** — the headline.
   - **Slug** — the address, e.g. `masjid-quba` publishes at `/insights/masjid-quba`. Lowercase, hyphens, never change it after publishing.
   - **Standfirst** — one or two sentences shown under the headline, larger and italic.
   - **Excerpt** — the one-line standfirst on cards, and the fallback meta description.
   - **Body** — the article. Use one level of subheadings (H2). For a Qur'an verse or hadith, use a quote block: the last line of the quote becomes the reference line automatically.
   - **Featured image** — 3:2 works best. Required for cards.
3. In the sidebar:
   - **Section** — Planning, Madinah, Makkah or Beyond. One per article; moving it later needs no redirect.
   - **Sort order** — position within the section (lowest first). Use the order pilgrims visit the sites.
   - **Author** and **Reviewed by** — pick from Authors. Create new authors under **Authors** (they get a public page at `/insights/authors/{slug}`).
   - **Published at** — set a **future date to schedule**: the article stays hidden (and out of the sitemap) until that date, then appears by itself.
4. **SEO tab** (set separately from the headline, often different on purpose): SEO title, meta description, social image.
5. Save. Done.

## Place articles: the visiting panel

Fill in the **Visiting panel** fields (Where, Getting there, Best time, Time needed, Good to know, How the visit fits our packages, and the latitude/longitude we supply). The tinted visiting panel, the "Jump to the visiting guide" link and the Place structured data all appear automatically once **Where** is filled. Leave it empty for planning articles — they get a WhatsApp button after the body instead.

## Questions

Add Q&As under **Questions**. They render as the accordion at the end of the article and produce FAQ structured data on their own.

## Controlling the Insights page

- **Featured** (checkbox, sidebar) — makes the article the big story at the top of /insights. Tick it on the new one, untick the old.
- **Seasonal** (checkbox) — puts it in the "In season" row. The row hides itself when nothing is marked.
- **Planning row** — the four hand-picked planning cards are chosen under **Globals → Insights hub → Planning picks**, in the order listed there.
- **Section intros** — the introductions on /insights/madinah, /makkah, /planning and /beyond are edited under **Globals → Insights hub**.
- Sections with no articles hide themselves on /insights; a section page with none shows the intro and a WhatsApp invitation. Nothing ever looks empty or broken.

## WhatsApp and tracking

Every article's WhatsApp buttons automatically pre-fill:
`Hello, I was reading your guide to {title} and would like to ask about Umrah. Ref: Insights-{slug}` — so enquiries name the article. To use different wording, set **WhatsApp prefill** on the article (keep a `Ref:` at the end). Each tap also sends a Google Analytics `whatsapp_click` event carrying the button's position (visiting panel, end of article, floating).

## Related and reading order

- **Related** (sidebar) — hand-pick up to three related articles; otherwise the section's order is used.
- The "Continue through" card at the end links to the next article in the section's sort order automatically.
