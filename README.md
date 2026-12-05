# Akasha Travel — Astro

Astro rebuild of the Akasha Travel static site, driven by components and JSON content files, with a chat-based
admin for the owner at `/admin`.

## Run
```
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
npm run preview
```

## Deploy
GitHub Actions deploys on every push to `main` (`.github/workflows/deploy.yml`); see "Site admin" below.
From your computer: `npm run deploy` (both Workers). Only for code you wrote or checked yourself: a local
build runs the site's code with your Cloudflare login.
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
The site owner edits everything by chatting in the admin (`/admin`, see below). By hand:
all content lives in `src/content/` as JSON, read through `src/lib/content.ts` (`getContent(lang)`).
Add a tour or post there and its page, cards, menus and filters are generated automatically.
- `src/content/tours/<slug>.json` — a tour (itinerary, gallery, price, filters: region/category/months; `order` = position)
- `src/content/blog/<slug>.json` — a blog post (`order` = position)
- `src/content/pages/{home,about,contact,uzbekistan}.json` — page copy
- `src/content/settings/site.json` — company details (phone, email, address, share image), destinations, FAQ,
  blog categories, popular/recent order, comments
- Types: `src/data/{tours,posts,site,pages}.ts`

## Site admin

The owner edits the site by chatting: the left side is a chat with Claude (text, photos, PDFs),
the right side is a live preview of the draft. Changes are saved as commits to the `admin-draft`
branch; **Publish** merges that branch into `main`, and the deploy takes it live. Each request can be undone.

The AI can change anything about the site: content in `src/content/` (instant preview) and design/code —
templates, components, styles, interface labels (`src/i18n/ui.ts`), scripts, new pages (built by GitHub Actions, preview in 1–2 minutes, Publish is
blocked until the build passes). It cannot touch the admin (`admin/`, `src/lib/`, `src/middleware.ts`,
`src/pages/admin/`, `src/admin.config.json`), packages, Wrangler configs, `.github/`, `scripts/`,
`integrations/`, `public/_*` or dot files; for those the AI tells the owner to contact their web developer.

### Two Workers (security)

Because the owner's AI can change the site's code, the site and the admin run apart:

| Worker | Config | What it does | Secrets |
|---|---|---|---|
| **Site** `akasha-travel` | `wrangler.jsonc` | Public pages, and the draft preview at `/admin/preview/<token>/…` | **None** |
| **Admin** `akasha-travel-admin` | `wrangler.admin.jsonc` | Admin page and API, logins, GitHub and Claude | All of them |

- The owner opens the admin at **`https://akashatravel.uz/admin`**. Two Cloudflare routes in
  `wrangler.admin.jsonc` (`/admin` and `/admin/api/*`) send just those paths to the admin Worker; they win
  over the site Worker's custom domain. The admin Worker is built only from `admin/` and `src/lib/`,
  never from site code, so the keys never sit next to code the AI wrote.
- The preview (`/admin/preview/<token>/…`) is served by the site Worker. It gets the draft from the admin
  through one narrow call (`PreviewData` in `admin/worker.ts`), with a preview token that only allows
  reading the draft and expires with the session. The login cookie is limited to `/admin/api`, so the
  site Worker never receives it.
- Accepted trade-off of `/admin` on the site's own domain: a harmful script on the site (only possible if
  the AI were tricked into writing one) could act as the owner while the owner is logged in. There is no
  higher login to take over, and changing the password needs the current one.
- GitHub Actions builds the site in a job **without secrets**; a second job uploads the result with
  a config written from the trusted `wrangler.jsonc` (`scripts/prepare-site-deploy.mjs`) and runs no
  code from the build. Don't deploy a draft with AI changes from your own computer for the same reason.
- Logins: hashed passwords, signed `HttpOnly`/`SameSite=Strict` cookie for 12 hours, lockout after
  8 wrong tries per address or 30 per user in 15 minutes, and changing a password ends that user's other
  sessions. Changes need the admin's own Origin plus an `x-admin` header. Strict CSP on the admin page.
- Uploads: images only (no SVG, which can carry scripts).
- If the live domain is still attached to the admin Worker, the admin Worker passes every site request
  to the site Worker. Moving the domain to the site Worker saves that extra hop (see setup).

| What | Where |
|---|---|
| Which files the AI can edit, page labels, the AI's notes about this site, model | `src/admin.config.json` |
| Admin Worker (routes, headers, preview data) | `admin/worker.ts` |
| Admin API | `admin/api.ts` |
| Admin page (markup + script, built by `npm run build:admin`) | `admin/ui/` |
| AI tools and prompt | `src/lib/admin/ai.ts` |
| Login, GitHub logic, redirects for removed pages | `src/lib/admin/` |
| Draft preview on the site Worker | `src/middleware.ts`, `src/pages/admin/preview/`, `src/lib/preview-source.ts` |

One login per site: the owner's. The developer works on the site through the repository instead.
AI usage per month is in the Anthropic console (one Claude key per site), capped by `AI_MONTHLY_TOKENS`.
The admin checks every save: valid JSON, no missing fields, no changed field types.

### One-time setup

1. `npx wrangler login` (once per computer).
2. `npm run admin:setup` creates the owner's login with a random password, prints it once and saves
   `ADMIN_USERS` and `SESSION_SECRET` as secrets of the admin Worker. Option: `--owner=name`.
   **Password reset:** run it again (`npm run admin:setup -- --owner=name`); it also replaces a password
   the owner changed in the admin, and signs everyone out.
3. Create a GitHub fine-grained token: GitHub → Settings → Developer settings → Fine-grained tokens.
   Repository access: only this repo. Permissions: **Contents: Read and write** and **Actions: Read-only**.
   Then `npx wrangler secret put GITHUB_TOKEN -c wrangler.admin.jsonc` and paste it.
4. Claude API key (console.anthropic.com → API keys): `npx wrangler secret put ANTHROPIC_API_KEY -c wrangler.admin.jsonc`.
   Optional: `AI_MONTHLY_TOKENS` (var in `wrangler.admin.jsonc`, default 5000000) caps monthly AI use.
5. Automatic builds and deploys (GitHub Actions): in Cloudflare, create an API token with the
   **Edit Cloudflare Workers** template. In the GitHub repo → Settings → Secrets and variables → Actions,
   add `CLOUDFLARE_API_TOKEN` (that token) and `CLOUDFLARE_ACCOUNT_ID` (Cloudflare dashboard → Workers → Account ID).
   Every push to `main` then deploys both Workers (`.github/workflows/deploy.yml`) and every draft change
   is built as a preview (`.github/workflows/preview.yml`). The admin finds the preview address itself.
6. `LIVE_URL`, `SITE_URL` and `ADMIN_URL` in both Wrangler configs are the site's address; the two
   `routes` in `wrangler.admin.jsonc` name its domain (the domain must be on this Cloudflare account).
7. The live domain stays on the **site** Worker `akasha-travel` (custom domain). The deploy adds the two
   `/admin` routes for the admin Worker `akasha-travel-admin`; the domain must be on this Cloudflare account.

## SEO

- Every page has a canonical address, `hreflang` links for each language plus `x-default`, Open Graph
  (title, description, address, share image, locale) and structured data (`src/layouts/BaseLayout.astro`):
  the company (TravelAgency) on every page; TouristTrip with price on tours and BlogPosting on posts,
  with breadcrumbs. Views pass `image` and `jsonLd` to the layout.
- `integrations/seo.mjs` writes `sitemap.xml` (with language versions) and `robots.txt` at build time.
- Removed pages: when a tour, article, destination or page is deleted in the admin, its old address (in
  every language) redirects to its section page (or to the page the AI names, e.g. after a rename).
  The list is `src/data/redirects.json`; the build turns it into `_redirects`. Set `listUrl` per section
  in `src/admin.config.json`.
- `workers.dev` addresses (the Worker's own and draft previews) send `X-Robots-Tag: noindex`, so only the
  live domain is indexed. Company details and the default share image: `company` in `src/content/settings/site.json`.

## Languages
English (default, at the root), French `/fr/`, Russian `/ru/`, Italian `/it/`, Spanish `/es/`, Chinese `/zh/` — Astro i18n routing, every page exists in all six.
- `src/i18n/ui.ts` — UI strings (nav, buttons, headings, form labels, footer, filters, months), one object per language
- `src/data/languages.json` — the list of languages (code, labels, html/Intl locale); `src/i18n/config.ts` builds on it
- `src/content/<folder>/<lang>/<file>.json` — translated content (tours, posts, pages, settings). Text only: slugs, images, prices, regions/categories/months come from the English files; itinerary stops and post sections are matched by position. A missing translation falls back to English; the build fails if a list length doesn't match English.
- Strings used by `main.js` are rendered by the layout into `<script type="application/json" id="i18n-strings">`.
- When you add a tour or post in English, add its translations as `src/content/tours/<lang>/<slug>.json` (or ask the admin's AI to translate it).
- Fonts: Cyrillic subsets of Oswald + Montserrat (mapped into the Poppins family, since Poppins has no Cyrillic) load only for Cyrillic text; Chinese uses the system CJK font (PingFang SC / Microsoft YaHei / Noto Sans SC).

## Structure
```
src/
  layouts/BaseLayout.astro     <head>, header, footer + CTA, main.js
  components/                  Header, Footer, PageHero, SectionTitle, TourCard, TourGrid,
                               MetaRow, PostCard, BlogSidebar, Social, Icon
  views/                       page bodies: Home, About, Contact, Destinations, Uzbekistan, Tours, Tour, Blog, Post, NotFound
  pages/[...lang]/             the addresses of each view: index, about, contact, destinations/{index,uzbekistan},
                               tours/{index,[slug]}, blog/{index,[slug]}  (lang = undefined for English)
  pages/404.astro              404 page in the address's language (rendered by the site Worker)
  pages/admin/                 admin preview (preview/) and /admin redirect on other addresses
  content/                     the content (JSON), see above
  i18n/                        ui.ts (UI strings), config.ts (locales + URL helpers)
  lib/content.ts               reads src/content/ (or the admin draft)
  lib/admin/, lib/i18n.ts      admin code (built into the admin Worker)
  middleware.ts                admin preview on the site Worker
  utils/                       icons.ts (inline SVG icons), html.ts
admin/                         admin Worker: worker.ts, api.ts, ui/ (admin page)
  styles/global.css            fonts + Tailwind + small custom CSS (accordions, cards, lightbox)
public/assets/                 images, icons, fonts, js/main.js (vanilla JS interactions)
```
Styling: Tailwind 3 with the original tokens (`tailwind.config.cjs`: brand `#4997D3`, ink `#222`, Oswald + Poppins).

Forms are front-end only (as in the original) — connect them to Formspree, a Telegram bot or your backend.
