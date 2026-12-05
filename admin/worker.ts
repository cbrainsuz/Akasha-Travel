/* Admin Worker: the admin page (/admin), its API (/admin/api/*) and every secret
   (ADMIN_USERS, SESSION_SECRET, GITHUB_TOKEN, ANTHROPIC_API_KEY).

   It is built only from admin code (admin/ and src/lib/), never from the site's templates or
   scripts, which the owner's AI can change. The site itself, including the draft preview, runs on
   the separate site Worker, which holds no secrets and gets the draft through PreviewData below.

   Addresses: the admin is at <site>/admin (ADMIN_URL is the site's own address). Cloudflare routes
   send only /admin and /admin/api/* there to this Worker; every other path goes to the site Worker.
   - /admin and /admin/api/* on ADMIN_URL's host: the admin.
   - /admin on any other host (e.g. a workers.dev address): redirects to ADMIN_URL/admin.
   - Anything else that reaches this Worker (e.g. while the live domain is still attached here
     instead of to the site Worker) is passed to the site Worker. */
import { WorkerEntrypoint, env } from 'cloudflare:workers';
import { html as UI_HTML, scriptHash } from './dist/ui.js';
import { handleApi, siteOrigin } from './api';
import { checkPreviewToken } from '../src/lib/admin/auth';
import * as gh from '../src/lib/admin/github';
import { siteSnapshot } from '../src/lib/admin/preview';

const E = env as any;
const adminOrigin = () => { try { return E.ADMIN_URL ? new URL(E.ADMIN_URL).origin : null; } catch { return null; } };
const isLocal = (u: URL) => ['localhost', '127.0.0.1', '[::1]'].includes(u.hostname);
/** Is this request on the admin's own address? */
const onAdminHost = (u: URL) => isLocal(u) || u.origin === adminOrigin();

function harden(res: Response, extra: Record<string, string> = {}) {
  const out = new Response(res.body, res);
  const h = out.headers;
  h.set('cache-control', 'no-store');
  h.set('x-content-type-options', 'nosniff');
  h.set('referrer-policy', 'no-referrer');
  h.set('x-frame-options', 'DENY');
  h.set('x-robots-tag', 'noindex, nofollow');
  h.set('cross-origin-opener-policy', 'same-origin');
  h.set('cross-origin-resource-policy', 'same-origin');
  h.set('strict-transport-security', 'max-age=31536000');
  h.set('permissions-policy', 'camera=(), microphone=(), geolocation=()');
  for (const [k, v] of Object.entries(extra)) h.set(k, v);
  return out;
}

function adminPage() {
  const site = siteOrigin();
  const csp = [
    "default-src 'none'",
    `script-src '${scriptHash}'`,
    "style-src 'unsafe-inline'",
    `img-src 'self' data: blob: https: ${site}`,
    "connect-src 'self'",
    `frame-src 'self' ${site} https://*.workers.dev`,
    "form-action 'self'",
    "base-uri 'none'",
    "frame-ancestors 'none'",
  ].join('; ');
  return harden(new Response(UI_HTML.replaceAll('%SITE_URL%', site), { headers: { 'content-type': 'text/html; charset=utf-8' } }), { 'content-security-policy': csp });
}

export default {
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);
    const p = url.pathname;
    const isAdminPath = p === '/admin' || p === '/admin/' || p.startsWith('/admin/api/');

    if (isAdminPath && onAdminHost(url)) {
      if (p.startsWith('/admin/api/')) return harden(await handleApi(request, p.slice('/admin/api/'.length)), { 'content-security-policy': "default-src 'none'; frame-ancestors 'none'" });
      if (p === '/admin/') return Response.redirect(url.origin + '/admin', 301);
      return request.method === 'GET' || request.method === 'HEAD' ? adminPage() : new Response('Method not allowed', { status: 405 });
    }
    if (isAdminPath) {
      const a = adminOrigin();
      return a && !p.startsWith('/admin/api/') ? Response.redirect(a + '/admin', 302) : new Response('Not found', { status: 404 });
    }
    // Everything else belongs to the site Worker.
    return E.SITE ? E.SITE.fetch(request) : new Response('Not found', { status: 404 });
  },
};

const PREVIEW_IMAGE = /\.(jpe?g|png|webp|gif|avif)$/i;
const CSS = 'src/styles/style.css';

/** What the site Worker may ask for, and only with a valid preview token: the draft to render it. */
export class PreviewData extends WorkerEntrypoint {
  /** The draft's files. `knownSha`: the caller already has this version, so files are left out if it is current. */
  async draft(token: string, knownSha?: string) {
    const user = await checkPreviewToken(token);
    if (!user) return { ok: false as const };
    const branch = await gh.readBranch();
    const snap = await siteSnapshot(branch);
    let cssChanged = false;
    if (branch === gh.DRAFT()) cssChanged = snap.files[CSS] !== (await siteSnapshot(gh.LIVE())).files[CSS];
    return { ok: true as const, sha: snap.sha, cssChanged, files: knownSha === snap.sha ? null : snap.files };
  }

  /** An image from the draft (new uploads are not on the live site yet). `src` is its address, e.g. /assets/img/uploads/x.jpg. */
  async image(token: string, src: string) {
    if (!(await checkPreviewToken(token))) return null;
    const path = 'public' + String(src || '');
    if (!path.startsWith('public/') || path.includes('..') || path.includes('//') || !PREVIEW_IMAGE.test(path)) return null;
    const bytes = await gh.readRaw(path, await gh.readBranch());
    if (!bytes) return null;
    return { type: `image/${path.split('.').pop()!.toLowerCase().replace('jpg', 'jpeg')}`, bytes };
  }
}
