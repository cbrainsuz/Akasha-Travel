// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import seo from './integrations/seo.mjs';
import languages from './src/data/languages.json' with { type: 'json' };

const LOCALES = languages.languages.map((l) => l.code);


// https://astro.build/config
export default defineConfig({
  site: 'https://akashatravel.uz',
  build: { inlineStylesheets: 'never' },
  // Static pages, plus the admin preview rendered on demand by the site Worker (see src/middleware.ts).
  adapter: cloudflare({ imageService: 'passthrough', imagesBindingName: false }),
  // Then sitemap.xml, robots.txt and redirects for removed pages (see integrations/seo.mjs).
  integrations: [seo()],
  // English stays at the root (/tours/…); other languages get a prefix (/fr/tours/…)
  i18n: {
    locales: LOCALES,
    defaultLocale: languages.default,
    routing: { prefixDefaultLocale: false },
  },
  vite: {
    // keep classic @media (min-width:…) syntax so older iOS Safari (<16.4) gets the responsive layout
    build: { cssTarget: ['chrome87', 'edge88', 'firefox78', 'safari13'] },
  },
});
