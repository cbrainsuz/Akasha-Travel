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

## Languages
English (default, at the root), French `/fr/`, Russian `/ru/`, Italian `/it/`, Spanish `/es/`, Chinese `/zh/` — Astro i18n routing, every page exists in all six.
- `src/i18n/ui.ts` — UI strings (nav, buttons, headings, form labels, footer, filters, months), one object per language
- `src/i18n/config.ts` — locales, switcher labels, `localizePath()` for internal links
- `src/data/i18n/<lang>.ts` — translated content (tours, posts, destinations, FAQ, comments, page copy). Text only: slugs, images, prices, regions/categories/months come from the English files. The build fails if a pack is missing a tour/post or a list length doesn't match English.
- `src/data/pages.ts` — English copy for the home, about, contact and Uzbekistan pages
- Strings used by `main.js` are rendered by the layout into `<script type="application/json" id="i18n-strings">`.
- When you add a tour or post in English, add its translation to each `src/data/i18n/<lang>.ts` too.
- Fonts: Cyrillic subsets of Oswald + Montserrat (mapped into the Poppins family, since Poppins has no Cyrillic) load only for Cyrillic text; Chinese uses the system CJK font (PingFang SC / Microsoft YaHei / Noto Sans SC).

## Structure
```
src/
  layouts/BaseLayout.astro     <head>, header, footer + CTA, main.js
  components/                  Header, Footer, PageHero, SectionTitle, TourCard, TourGrid,
                               MetaRow, PostCard, BlogSidebar, Social, Icon
  pages/[...lang]/             index, about, contact, destinations/{index,uzbekistan},
                               tours/{index,[slug]}, blog/{index,[slug]}  (lang = undefined for English)
  pages/404.astro, [lang]/404  404 pages (view in views/NotFound.astro)
  i18n/                        ui.ts (UI strings), config.ts (locales + URL helpers)
  lib/icons.ts                 inline SVG icons
  styles/global.css            fonts + Tailwind + small custom CSS (accordions, cards, lightbox)
public/assets/                 images, icons, fonts, js/main.js (vanilla JS interactions)
```
Styling: Tailwind 3 with the original tokens (`tailwind.config.cjs`: brand `#4997D3`, ink `#222`, Oswald + Poppins).

Forms are front-end only (as in the original) — connect them to Formspree, a Telegram bot or your backend.
