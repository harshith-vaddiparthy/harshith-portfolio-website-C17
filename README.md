# Harshith Vaddiparthy — Portfolio Website

Production-grade personal portfolio for **Harshith Vaddiparthy** (`harshith.com`), built with **Astro** and **Tailwind CSS** for maximum performance, technical SEO, and **GEO (Generative Engine Optimization)**.

## Why Astro?

- **Zero JavaScript by default**: Search engines (Googlebot, Bingbot) and AI crawlers (GPTBot, ClaudeBot, PerplexityBot, OAI-SearchBot) receive pure, semantic HTML immediately without needing JavaScript hydration.
- **100/100 Core Web Vitals architecture**: Self-hosted fonts (`@fontsource-variable`), static pre-rendered routes, and clean asset delivery.
- **Built-in SEO & GEO layer**:
  - Multi-entity Schema.org `@graph` JSON-LD (`Person`, `WebSite`, `ProfilePage`, `FAQPage`, `OfferCatalog`, `BreadcrumbList`) in `src/lib/schema.ts`
  - AI crawler context files: `public/llms.txt` and `public/llms-full.txt`
  - Automatic XML sitemap via `@astrojs/sitemap` (`/sitemap-index.xml`)
  - Crawler permissions in `public/robots.txt`
  - Canonical tags, OpenGraph, and Twitter Cards across all pages

## Updating Your Information (No Coding Needed)

All profile data—experience, training modules, credentials, skills, FAQs, and contact links—lives in one single file:

- `src/data/profile.ts`

If you change your bio, add a new role, or update your email, edit `src/data/profile.ts` (and optionally update `public/llms.txt` and `public/llms-full.txt` to match).

## Commands

```bash
# Start local preview while editing
npm run dev

# Build production site into ./dist
npm run build

# Preview the production build locally
npm run preview
```

## Deploying (1-Click Options)

Because `npm run build` outputs a pure static site to `dist/`, you can deploy for free with automatic HTTPS on any major host:

- **Vercel**: Import this repository -> Framework Preset: **Astro** -> Deploy.
- **Cloudflare Pages**: Connect repository -> Build command: `npm run build` -> Output directory: `dist`.
- **Netlify**: Connect repository -> Build command: `npm run build` -> Publish directory: `dist`.

Once deployed, point your custom domain `harshith.com` to the host and submit `https://harshith.com/sitemap-index.xml` in Google Search Console.
