/**
 * Build step for search engines, run on the finished static site:
 * - sitemap.xml: every public page, with its language versions (hreflang, x-default).
 * - robots.txt: allows everything except the admin, and points to the sitemap (unless public/robots.txt exists).
 * - _redirects: old addresses of removed pages (src/data/redirects.json, kept by the admin) → their replacement.
 *   A redirect is skipped when a page exists at its old address again.
 */
import { readdir, readFile, writeFile, stat } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

async function walk(dir, out = []) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) { if (!['admin', '_astro', '_worker.js', 'img', 'uploads', 'fonts'].includes(e.name)) await walk(p, out); }
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}
const exists = (p) => stat(p).then(() => true, () => false);
const xml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export default function seo() {
  let root, srcDir, site;
  return {
    name: 'seo',
    hooks: {
      'astro:config:done': ({ config }) => {
        root = fileURLToPath(config.build.client ?? config.outDir);
        srcDir = fileURLToPath(config.srcDir);
        site = (config.site || '').replace(/\/$/, '');
      },
      'astro:build:done': async ({ logger }) => {
        const langs = JSON.parse(await readFile(join(srcDir, 'data/languages.json'), 'utf8'));
        const others = langs.languages.map((l) => l.code).filter((c) => c !== langs.default);
        const hreflang = Object.fromEntries(langs.languages.map((l) => [l.code, l.html || l.code]));

        // Page addresses (build.format "file": /tours.html is served at /tours, /ru.html at /ru).
        const pages = new Set();
        for (const file of await walk(root)) {
          const rel = relative(root, file).split(sep).join('/').replace(/\.html$/, '');
          if (rel === '404' || rel === '500') continue;
          const html = await readFile(file, 'utf8');
          if (/<meta[^>]+name="robots"[^>]+noindex/i.test(html)) continue;
          pages.add(rel === 'index' ? '/' : '/' + rel.replace(/\/index$/, ''));
        }

        // sitemap.xml with language alternates, grouped by the main-language address.
        const split = (u) => { const m = /^\/([a-z]{2,3})(\/.*|$)/.exec(u); return m && others.includes(m[1]) ? { lang: m[1], base: m[2] || '/' } : { lang: langs.default, base: u }; };
        const local = (base, lang) => (lang === langs.default ? base : `/${lang}${base === '/' ? '' : base}`);
        const abs = (u) => site + (u === '/' ? '/' : u);
        const groups = new Map();
        for (const u of [...pages].sort()) { const { lang, base } = split(u); if (!groups.has(base)) groups.set(base, new Set()); groups.get(base).add(lang); }
        const entries = [];
        for (const [base, have] of groups) {
          const alts = have.size > 1 ? [...have].map((l) => `<xhtml:link rel="alternate" hreflang="${hreflang[l]}" href="${xml(abs(local(base, l)))}"/>`).concat(have.has(langs.default) ? [`<xhtml:link rel="alternate" hreflang="x-default" href="${xml(abs(base))}"/>`] : []) : [];
          for (const l of have) entries.push(`<url><loc>${xml(abs(local(base, l)))}</loc>${alts.join('')}</url>`);
        }
        if (site) {
          await writeFile(join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`);
          if (!(await exists(join(root, 'robots.txt')))) await writeFile(join(root, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${site}/sitemap.xml\n`);
        } else logger.warn('No `site` in astro.config: sitemap.xml and robots.txt skipped.');

        // _redirects for removed pages.
        let redirects = [];
        try { redirects = JSON.parse(await readFile(join(srcDir, 'data/redirects.json'), 'utf8')).redirects || []; } catch {}
        const safe = /^\/(?!\/)[^\s\\]*$/;
        const lines = redirects
          .filter((r) => typeof r?.from === 'string' && typeof r?.to === 'string' && safe.test(r.from) && safe.test(r.to) && r.from !== r.to)
          .filter((r) => !pages.has(r.from.replace(/\/$/, '') || '/'))
          .slice(0, 1900)
          .map((r) => `${r.from} ${r.to} 301`);
        if (lines.length) {
          const file = join(root, '_redirects');
          const before = (await exists(file)) ? (await readFile(file, 'utf8')).trimEnd() + '\n' : '';
          await writeFile(file, before + '# Removed pages (src/data/redirects.json)\n' + lines.join('\n') + '\n');
        }
        logger.info(`sitemap: ${entries.length} addresses; redirects: ${lines.length}`);
      },
    },
  };
}
