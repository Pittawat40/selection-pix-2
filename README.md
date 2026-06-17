# Suffo — Real Estate (Nuxt 3 · SSG · Tailwind)

A static-site (SSG) rebuild of the Suffo real-estate landing page, with a layered
parallax hero (giant brand word + sky-removed cut-out house), scroll reveals, a
collection table, and stacked property cards.

## Stack
- **Nuxt 3** (`ssr: true`, statically generated via `nuxi generate`)
- **@nuxtjs/tailwindcss** — utility styling + custom design tokens
- **Inter** via Google Fonts
- Vanilla composables for the parallax / reveal / scroll-progress (no extra deps)

## Requirements
- Node.js **18.x or newer** (Node 20+ recommended)

## Setup

```bash
npm install        # or: pnpm install / yarn / bun install
```

## Develop

```bash
npm run dev        # http://localhost:3000
```

## Build static site (SSG)

```bash
npm run generate
```

The fully static output is written to **`.output/public/`**. Deploy that folder to
any static host (Netlify, Vercel, GitHub Pages, S3, Cloudflare Pages, nginx…).

Preview the production build locally:

```bash
npm run preview
```

## Project structure

```
.
├── app.vue                  # root: progress bar + nav + social + <NuxtPage/>
├── nuxt.config.ts           # SSG + Tailwind + fonts + prerender
├── tailwind.config.js       # brand colors, fluid type scale, keyframes
├── assets/css/main.css      # Tailwind directives + reveal / hero-load CSS
├── composables/
│   ├── useReveal.ts         # IntersectionObserver scroll reveals
│   └── useScrollProgress.ts # 0–100 scroll percentage
├── components/
│   ├── TheNav.vue
│   ├── SocialDock.vue
│   ├── HeroSection.vue      # cut-out house + multi-layer parallax
│   ├── ListingsSection.vue
│   ├── ConceptSection.vue
│   ├── AgentsSection.vue    # stacked tilted cards
│   ├── CoastSection.vue     # collection table (lime hover rows)
│   └── SiteFooter.vue
├── pages/index.vue
└── public/house-cutout.png  # sky-removed transparent hero image
```

## Notes
- The hero house (`public/house-cutout.png`) already has the sky removed (transparent PNG).
- Listing/agent thumbnails load from Unsplash; swap the URLs in the components for your own assets.
- All motion respects `prefers-reduced-motion`.
