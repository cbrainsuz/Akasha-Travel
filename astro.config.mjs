// @ts-check
import { defineConfig } from 'astro/config';
import { existsSync, renameSync, rmdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import languages from './src/data/languages.json' with { type: 'json' };

const LOCALES = languages.languages.map((l) => l.code);

/** Astro writes localized 404s as /fr/404/index.html; hosts (Cloudflare, Netlify) look for /fr/404.html. */
const flatten404 = {
  name: 'flatten-localized-404',
  hooks: {
    'astro:build:done': ({ dir }) => {
      for (const lang of LOCALES.filter((l) => l !== languages.default)) {
        const from = fileURLToPath(new URL(`${lang}/404/index.html`, dir));
        if (!existsSync(from)) continue;
        renameSync(from, fileURLToPath(new URL(`${lang}/404.html`, dir)));
        rmdirSync(fileURLToPath(new URL(`${lang}/404`, dir)));
      }
    },
  },
};

// https://astro.build/config
export default defineConfig({
  site: 'https://akashatravel.uz',
  build: { inlineStylesheets: 'never' },
  integrations: [flatten404],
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
