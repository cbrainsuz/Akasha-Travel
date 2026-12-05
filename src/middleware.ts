/* Site Worker, on top of the pre-built pages:
   Admin preview: /admin/preview/<token>/<page> renders the draft with the normal templates.
      The token comes from the admin; the admin Worker checks it and hands over the draft files
      (PreviewData in admin/worker.ts). This Worker holds no secrets and never talks to GitHub. */
import { defineMiddleware } from 'astro:middleware';
import { env } from 'cloudflare:workers';
import { useDraft } from './lib/content';

const E = env as any;
const KEEP = /^\/(admin|_astro|assets|favicon|robots|sitemap)/;
/** New photos are only in the draft until it is published. */
const UPLOADS = '/assets/img/uploads/';
const PREVIEW = /^\/admin\/preview\/([A-Za-z0-9_-]+\.[A-Za-z0-9_-]+)(\/.*)?$/;
const adminOrigin = () => { try { return new URL(E.ADMIN_URL).origin; } catch { return ''; } };

/** Headers for everything under /admin/preview: never indexed or cached, token never sent on, framed only by the admin. */
function previewHeaders(h: Headers) {
  h.set('cache-control', 'no-store');
  h.set('x-robots-tag', 'noindex, nofollow');
  h.set('referrer-policy', 'no-referrer');
  h.set('x-content-type-options', 'nosniff');
  h.set('content-security-policy', `frame-ancestors ${adminOrigin() || "'none'"}`);
}

/* Last draft version this Worker has seen: a preview page then costs one small call to the admin. */
let cached: { sha: string; files: Record<string, string> } | null = null;
async function draft(token: string) {
  if (!E.ADMIN) return null;
  let r = await E.ADMIN.draft(token, cached?.sha);
  if (!r?.ok) return null;
  if (!r.files) {
    if (cached && cached.sha === r.sha) return { ...r, files: cached.files };
    r = await E.ADMIN.draft(token);
    if (!r?.ok || !r.files) return null;
  }
  cached = { sha: r.sha, files: r.files };
  return r as { sha: string; cssChanged: boolean; files: Record<string, string> };
}

const expired = () => {
  const res = new Response('<!doctype html><meta charset="utf-8"><title>Preview</title><body style="font:16px system-ui;padding:40px;color:#444">This preview link has expired. Reload the admin page to see the preview again.</body>',
    { status: 401, headers: { 'content-type': 'text/html; charset=utf-8' } });
  previewHeaders(res.headers);
  return res;
};

export const onRequest = defineMiddleware(async (ctx, next) => {
  const m = PREVIEW.exec(ctx.url.pathname);
  if (!m) return next();
  const [, token, rest = '/'] = m;
  const prefix = `/admin/preview/${token}`;

  // Images that are only in the draft so far.
  if (rest === '/__img') {
    const img = E.ADMIN ? await E.ADMIN.image(token, ctx.url.searchParams.get('src') || '') : null;
    if (!img) return new Response('Not found', { status: 404 });
    const res = new Response(img.bytes, { headers: { 'content-type': img.type } });
    previewHeaders(res.headers);
    res.headers.set('cache-control', 'private, max-age=300');
    res.headers.set('content-security-policy', "default-src 'none'; sandbox");
    return res;
  }

  const d = await draft(token);
  if (!d) return expired();

  useDraft(d.sha, d.files);
  (ctx.locals as any).preview = true;
  const res = await next();
  if (!(res.headers.get('content-type') || '').includes('text/html')) { previewHeaders(res.headers); return res; }
  const fixUrl = (u: string) => (u.startsWith(UPLOADS) ? `${prefix}/__img?src=${encodeURIComponent(u)}` : u);
  const fixStyle = (s: string) => s.replace(/url\((['"]?)(\/assets\/img\/uploads\/[^'")]+)\1\)/g, (_m, q, u) => `url(${q}${fixUrl(u)}${q})`);
  const admin = adminOrigin();
  const out = new HTMLRewriter()
    .on('a[href^="/"]', { element(el) {
      const href = el.getAttribute('href')!;
      if (!KEEP.test(href)) el.setAttribute('href', prefix + (href === '/' ? '' : href.startsWith('/#') ? href.slice(1) : href));
    } })
    .on(`[src^="${UPLOADS}"]`, { element(el) { el.setAttribute('src', fixUrl(el.getAttribute('src')!)); } })
    .on(`[style*="${UPLOADS}"]`, { element(el) { el.setAttribute('style', fixStyle(el.getAttribute('style')!)); } })
    .on('head', { element(el) { el.append('<meta name="robots" content="noindex">', { html: true }); } })
    .on('body', { element(el) {
      if (!admin) return;
      // Tells the admin which page is open (only the admin's own address receives it).
      el.append(`<script>try{parent.postMessage({type:'preview-nav',path:location.pathname.slice(${JSON.stringify(prefix)}.length)||'/'},${JSON.stringify(admin)})}catch(e){}</script>`, { html: true });
    } })
    .transform(res);
  previewHeaders(out.headers);
  return out;
});
