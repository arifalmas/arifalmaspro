# Arif Almas · portfolio website

Next.js (App Router) + React + TypeScript. Every page is statically prerendered.

## Run

Needs Node.js 22 or newer.

    npm install
    npm run dev          # http://localhost:3000
    npm run build && npm start

## Deploy (for example Vercel)

1. Push this folder to GitHub and import the repository in Vercel.
2. Set `NEXT_PUBLIC_SITE_URL` to your real domain (see `.env.example`), then deploy.
   Canonical URLs, sitemap, robots and structured data all use it.
3. Add the domain in Google Search Console and submit `/sitemap.xml`.

## Where to edit

| What | File |
| --- | --- |
| Name, email, social links, menu, footer | `src/data/site.ts` |
| Work experience | `src/data/experience.ts` |
| Home, About, What I build, Blog text | `src/data/*.ts`, `src/app/*/page.tsx` |
| Images and logos | `public/images/` |
| Social share image | `public/og-cover.jpg` |

## Folders

    src/app          routes, sitemap, robots, fonts
    src/components   layout, shared UI, one component per section, SVG art
    src/data         content
    src/lib          SEO metadata, structured data, small hooks
    src/styles       base, layout, pages, one stylesheet per section

## SEO, GEO and AIO

- Unique title, description, canonical and Open Graph tags per page.
- JSON-LD: Person, WebSite, ProfilePage, AboutPage, CollectionPage, ContactPage, Blog, BlogPosting, BreadcrumbList.
- Text is in the server-rendered HTML, so crawlers do not need JavaScript to read it.
- One H1 per page, semantic headings, short direct answers, named author, cited sources.
- `sitemap.xml` and `robots.txt` are generated.
- No llms.txt and no FAQ schema: Google says AI search needs no special file, and FAQ rich results ended in May 2026.
  https://developers.google.com/search/docs/fundamentals/ai-optimization-guide

These help pages get crawled and understood. They do not guarantee rankings or AI citations.

## Fill in before launch

- [ ] Real domain in `NEXT_PUBLIC_SITE_URL`
- [ ] Original photo and company logos (the current ones are cropped from the design and are low resolution)
- [ ] Real experience and recommendation letter links (they point to /contact for now)
- [ ] Real testimonials, shared with permission (the four seats are placeholders)
- [ ] Review the draft blog article before publishing it
- [ ] Check SSC/HSC results, school name, certificate credential ID and the SeloraX link
- [ ] Check claims such as "Biggest Bangla Programming Blog Community"
- [ ] Ask Zarin Rafah before publishing the collaboration figures

## Writing a blog post

1. Copy `content/blog/_template.mdx` to `content/blog/my-post-title.mdx`.
2. Fill in the frontmatter (title, description, date, topic, cover) and write in Markdown.
3. Commit and push (or run `npm run build` again).

The post is then listed on `/blog`, gets its own page at `/blog/my-post-title`, and is added to the
sitemap with its meta tags and structured data. `npm run dev` shows it on refresh.
Extra blocks: `<ShortAnswer>`, `<Cards>` with `<Card title="">`, `<Skip>`, `<Steps>` and `<Hl>`.
Teasers marked "Coming soon" are in `src/data/blog.ts`; remove each one once its post is written.
