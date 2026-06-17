# Content Mesh Studios — AI Video Production Agency Website

A complete, production-ready, SEO-optimized marketing website for **Content Mesh Studios**, an AI video production agency. Built to generate qualified inbound leads from businesses, creators, startups, educators and brands.

Built with **Next.js 15 (App Router)**, **TypeScript** and **Tailwind CSS**.

## Features

- ⚡️ **Fast & static** — every page is statically generated (SSG) for top performance and SEO
- 🎨 **Premium SaaS UI** — Apple-level polish, dark/light mode, responsive
- 🔍 **SEO optimized** — per-page meta titles/descriptions, canonical URLs, Open Graph & Twitter cards
- 🧩 **Structured data** — Organization / LocalBusiness, WebSite, Service, FAQ, BlogPosting, VideoObject & Breadcrumb JSON-LD schema
- 🗺️ **Auto sitemap & robots** — generated from content at `/sitemap.xml` and `/robots.txt`
- 🖼️ **Dynamic OG images** — generated on the edge at `/api/og`
- 📝 **Blog system** — categories, markdown content, related posts, reading time
- 🎬 **Reusable portfolio & case study components**
- 📨 **Lead generation** — contact form, lead capture forms, newsletter signup, sticky CTA
- 📊 **Analytics ready** — drop in a Google Analytics 4 ID via env var

## Pages

| Route | Description |
| --- | --- |
| `/` | Homepage (hero, trusted by, services, portfolio, case studies, workflow, why AI, testimonials, FAQ, CTA) |
| `/ai-video-production-agency` | Service page |
| `/ai-documentary-production` | Service page |
| `/ai-commercial-production` | Service page |
| `/ai-youtube-video-production` | Service page |
| `/ai-explainer-video-production` | Service page |
| `/ai-social-media-video-production` | Service page |
| `/portfolio` & `/portfolio/[slug]` | Filterable portfolio + project detail |
| `/case-studies` & `/case-studies/[slug]` | Case studies index + detail |
| `/blog` & `/blog/[slug]` | Blog index (category filter) + post |
| `/contact` | Contact + discovery call booking |
| `/privacy`, `/terms` | Legal |

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

Build & run production:

```bash
npm run build
npm run start
```

## Configuration

Edit `src/lib/site.ts` to set your domain, contact details, social links and address. **Update `url` to your production domain before deploying** (used for canonical URLs, sitemap and schema).

### Environment variables

Create `.env.local` (all optional):

```bash
# Google Analytics 4 — enables analytics when set
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Forward captured leads to a CRM / email service / Zapier / webhook
LEAD_WEBHOOK_URL=https://hooks.example.com/lead
```

If `LEAD_WEBHOOK_URL` is not set, submitted leads are logged to the server console. The form handler lives in `src/app/api/lead/route.ts`.

## Content

All content is data-driven and easy to edit:

- **Services** — `src/content/services.ts`
- **Portfolio** — `src/content/portfolio.ts`
- **Case studies** — `src/content/case-studies.ts`
- **Testimonials** — `src/content/testimonials.ts`
- **FAQs** — `src/content/faqs.ts`
- **Blog posts** — `src/content/blog/posts/*.ts` (registered in `src/content/blog/index.ts`)

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import the project in [Vercel](https://vercel.com/new).
3. Set environment variables (optional) in the Vercel dashboard.
4. Deploy. Next.js is auto-detected — no extra configuration needed.

## Tech

- Next.js 15 · React 19 · TypeScript
- Tailwind CSS 3
- next-themes (dark/light)
- react-markdown + remark-gfm (blog)
- lucide-react (icons)

---

© Content Mesh Studios. Replace placeholder copy, contact details and portfolio video IDs with your own before launch.
