// Prepares the site build for upload to Cloudflare. Runs in the deploy job of GitHub Actions, which
// holds the Cloudflare token, on a build made in a separate job WITHOUT any secrets.
//
// That build ran the site's templates and scripts, which the owner's AI can change, so nothing in it
// is trusted here: this script never runs code from it, writes a fresh Wrangler config from the
// trusted wrangler.jsonc (so the build cannot add bindings, build commands or other Workers), removes
// dot files Wrangler might read, and adds the hosting headers below.
//
// Usage: node scripts/prepare-site-deploy.mjs [dist folder]   → then: npx wrangler deploy -c deploy/site/wrangler.json
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync, existsSync, lstatSync } from 'node:fs';
import { join, resolve, relative } from 'node:path';

const root = resolve(process.argv[2] || 'dist');
const server = join(root, 'server'), client = join(root, 'client');
const fail = (m) => { console.error('prepare-site-deploy: ' + m); process.exit(1); };

// Trusted settings, from the repository's wrangler.jsonc (comments stripped).
const jsonc = (p) => JSON.parse(readFileSync(p, 'utf8').replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, ''));
const trusted = jsonc('wrangler.jsonc');
const built = JSON.parse(readFileSync(join(server, 'wrangler.json'), 'utf8'));

// Only plain files and folders: no links pointing outside the build, no dot files.
function clean(dir) {
  for (const e of readdirSync(dir)) {
    const p = join(dir, e), st = lstatSync(p);
    if (st.isSymbolicLink()) fail(`link in build output: ${relative(root, p)}`);
    if (e.startsWith('.')) { rmSync(p, { recursive: true, force: true }); continue; }
    if (st.isDirectory()) clean(p);
  }
}
clean(root);
if (!existsSync(join(server, 'entry.mjs'))) fail('dist/server/entry.mjs is missing');

const config = {
  name: trusted.name,
  main: join(server, 'entry.mjs'),
  compatibility_date: trusted.compatibility_date,
  compatibility_flags: trusted.compatibility_flags,
  observability: trusted.observability,
  workers_dev: trusted.workers_dev,
  preview_urls: trusted.preview_urls,
  assets: { binding: 'ASSETS', directory: client, ...(trusted.assets?.html_handling ? { html_handling: trusted.assets.html_handling } : {}) },
  // Module rules come from the build (which files are modules), limited to the usual kinds.
  rules: (built.rules || []).filter((r) => ['ESModule', 'CommonJS', 'Text', 'Data', 'CompiledWasm'].includes(r.type)),
  ...(built.no_bundle ? { no_bundle: true } : {}),
  ...(built.find_additional_modules ? { find_additional_modules: true, base_dir: server } : {}),
  services: trusted.services || [],
  vars: trusted.vars || {},
  ...(trusted.routes ? { routes: trusted.routes } : {}),
};

// Hosting headers for the static pages (Worker responses set their own).
const live = (() => { try { return new URL(trusted.vars.LIVE_URL).host; } catch { return null; } })();
const headers = [
  '',
  '# Added at deploy (scripts/prepare-site-deploy.mjs)',
  '/*',
  '  X-Content-Type-Options: nosniff',
  '  Referrer-Policy: strict-origin-when-cross-origin',
  '  Permissions-Policy: camera=(), microphone=(), geolocation=()',
  // workers.dev addresses (the Worker's own address and draft previews) must not show up in search results.
  'https://:version.:subdomain.workers.dev/*',
  '  X-Robots-Tag: noindex',
  ...(live ? [`https://${live}/*`, '  Strict-Transport-Security: max-age=31536000', '  X-Frame-Options: SAMEORIGIN'] : []),
  '',
].join('\n');
const hfile = join(client, '_headers');
writeFileSync(hfile, (existsSync(hfile) ? readFileSync(hfile, 'utf8').trimEnd() + '\n' : '') + headers);

mkdirSync('deploy/site', { recursive: true });
writeFileSync('deploy/site/wrangler.json', JSON.stringify(config, null, 2));
console.log(`prepared ${config.name}: bindings ${config.services.map((s) => s.binding).join(', ') || 'none'}; config deploy/site/wrangler.json`);
