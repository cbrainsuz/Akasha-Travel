# Akasha Travel — Astro

Astro rebuild of the Akasha Travel static site: the same 29 pages, design and behaviour, now driven by components and data files.

## Run
```
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
npm run preview
```

## Deploy
- **Cloudflare Workers:** `npm run build && npx wrangler deploy` (uses `wrangler.jsonc`)
- **Cloudflare Pages / Netlify / Vercel:** build command `npm run build`, output `dist`
- `public/_redirects` sends the old `*.html` URLs to the new ones (301).

## URLs
| Page | Old | New |
|---|---|---|
| Home | `index.html` | `/` |
| Destinations | `destinations.html` | `/destinations` |
| Uzbekistan | `destination-uzbekistan.html` | `/destinations/uzbekistan` |
| Tours | `tours.html` | `/tours` |
| Single tour | `tour-<slug>.html` | `/tours/<slug>` |
| About / Blog / Contact | `about.html` … | `/about`, `/blog`, `/contact` |
| Blog post | `blog-<slug>.html` | `/blog/<slug>` |

## Editing content
All content lives in `src/data/` — add a tour or post there and its page, cards, menus and filters are generated automatically.
- `src/data/tours.ts` — tours (itinerary, gallery, price, filters: region/category/months)
- `src/data/posts.ts` — blog posts, categories, popular/recent order, comments
- `src/data/site.ts` — destinations, FAQ

## Structure
```
src/
  layouts/BaseLayout.astro     <head>, header, footer + CTA, main.js
  components/                  Header, Footer, PageHero, SectionTitle, TourCard, TourGrid,
                               MetaRow, PostCard, BlogSidebar, Social, Icon
  pages/                       index, about, contact, 404,
                               destinations/{index,uzbekistan}, tours/{index,[slug]}, blog/{index,[slug]}
  lib/icons.ts                 inline SVG icons
  styles/global.css            fonts + Tailwind + small custom CSS (accordions, cards, lightbox)
public/assets/                 images, icons, fonts, js/main.js (vanilla JS interactions)
```
Styling: Tailwind 3 with the original tokens (`tailwind.config.cjs`: brand `#4997D3`, ink `#222`, Oswald + Poppins).

Forms are front-end only (as in the original) — connect them to Formspree, a Telegram bot or your backend.
