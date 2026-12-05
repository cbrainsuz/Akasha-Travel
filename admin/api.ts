/* Admin JSON API (/admin/api/*). Every route except /login needs a valid session cookie.
   Every request that changes something must come from the admin page itself: same Origin and the
   `x-admin: 1` header (a custom header forces a CORS preflight, which this API never allows). */
import { env } from 'cloudflare:workers';
import config from '../src/admin.config.json';
import { currentUser, login, makeCookie, clearCookie, setPassword, checkPassword, makePreviewToken, type User } from '../src/lib/admin/auth';
import * as gh from '../src/lib/admin/github';
import { groupFor, contentError, slugify, needsBuild, translationOf, type Group } from '../src/lib/admin/validate';
import { LANGS, DEFAULT_LANG } from '../src/lib/i18n';
import * as ai from '../src/lib/admin/ai';
import { siteSnapshot } from '../src/lib/admin/preview';
import { addRedirects } from '../src/lib/admin/redirects';

const E = env as any;

const json = (data: unknown, status = 200, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...headers } });
const fail = (message: string, status = 400) => json({ error: message }, status);
/** Address of the public site (the preview is served from there, never from the admin's own origin). */
export const siteOrigin = () => String(E.SITE_URL || E.LIVE_URL || '').replace(/\/$/, '');

// No SVG: an SVG file can carry scripts.
const IMAGE_EXT = /\.(jpe?g|png|webp|gif|avif)$/i;

/** Draft status plus whether it contains design/code changes that need a build before Publish. */
async function draftStatus() {
  const s = await gh.draftStatus();
  return { ...s, needsBuild: s.files.some((f) => needsBuild(f.path)) };
}

/** Preview build state for the draft's latest commit (design/code changes only). */
async function buildState() {
  const st = await draftStatus();
  if (!st.hasDraft || !st.needsBuild || !st.head) return { needed: false as const, state: 'none' as const, previewUrl: null, head: st.head };
  const b = await gh.buildFor(st.head);
  let errors: string | null = null;
  if (b.state === 'failure' && b.runId) {
    const kv = (E as any).ADMIN as KVNamespace | undefined;
    errors = kv ? await kv.get(`builderr:${b.runId}`) : null;
    if (errors === null) {
      errors = await gh.buildErrors(b.runId).catch(() => 'The build failed.');
      if (kv) await kv.put(`builderr:${b.runId}`, errors, { expirationTtl: 86400 * 7 });
    }
  }
  // Preview address: set by hand in wrangler.admin.jsonc, or found in a successful build's log and remembered.
  const kv = (E as any).ADMIN as KVNamespace | undefined;
  let previewUrl: string | null = E.PREVIEW_URL || (kv ? await kv.get('preview-url:' + E.SITE_WORKER) : null);
  if (!previewUrl && b.state === 'success' && b.runId) {
    previewUrl = await gh.previewUrlFromRun(b.runId, E.SITE_WORKER).catch(() => null);
    if (previewUrl && kv) await kv.put('preview-url:' + E.SITE_WORKER, previewUrl);
  }
  const stylesOnly = st.files.filter((f) => needsBuild(f.path)).every((f) => f.path.startsWith('src/styles/'));
  return { needed: true as const, ...b, errors, head: st.head, previewUrl, stylesOnly };
}

async function body(request: Request) {
  try { return await request.json(); } catch { return {}; }
}

async function handle(route: string, request: Request, user: User, url: URL): Promise<Response> {
  const method = request.method;

  if (route === 'me' && method === 'GET') {
    const status = await draftStatus();
    const site = siteOrigin();
    const logo = (config as any).logo as string | undefined;
    return json({ user, siteName: config.siteName, logo: logo ? (/^https?:/.test(logo) ? logo : site + logo) : null, status, liveUrl: E.LIVE_URL || null, siteUrl: site, previewToken: await makePreviewToken(user), maxSteps: config.ai.maxStepsPerPrompt, maxTokens: config.ai.maxTokensPerRequest, languages: LANGS, defaultLang: DEFAULT_LANG, aiReady: Boolean(E.ANTHROPIC_API_KEY) });
  }

  if (route === 'preview-token' && method === 'GET') return json({ token: await makePreviewToken(user) });

  if (route === 'logout' && method === 'POST') return json({ ok: true }, 200, { 'set-cookie': clearCookie() });

  if (route === 'status' && method === 'GET') return json(await draftStatus());

  if (route === 'list' && method === 'GET') {
    const g = config.groups.find((x) => x.id === url.searchParams.get('group'));
    if (!g) return fail('Unknown section', 404);
    const files = await gh.listFolder(g.folder, await gh.readBranch());
    return json(files.filter((f) => f.name.endsWith(g.ext)).map((f) => ({ id: f.name.slice(0, -g.ext.length), path: f.path })));
  }

  if (route === 'file' && method === 'GET') {
    const path = url.searchParams.get('path') || '';
    if (!groupFor(path)) return fail('This file cannot be edited here', 403);
    const ref = url.searchParams.get('ref') || (await gh.readBranch());
    const f = await gh.readFile(path, ref);
    return f ? json({ path, content: f.content, ref }) : fail('Not found', 404);
  }

  if (route === 'file' && method === 'PUT') {
    const { path, content } = await body(request);
    const g = groupFor(path);
    if (!g || typeof content !== 'string') return fail('This file cannot be edited here', 403);
    if (content.length > 500_000) return fail('This file is too large');
    const old = await gh.readFile(path, await gh.readBranch());
    const err = contentError(g, content, old?.content ?? null);
    if (err) return fail(err);
    if (old && old.content === content) return json({ ok: true, unchanged: true });
    await gh.writeFile(path, { text: content, message: `Edit ${path.split('/').pop()}`, author: user.user });
    return json({ ok: true, status: await draftStatus() });
  }

  if (route === 'create' && method === 'POST') {
    const { group, title, copyFrom } = await body(request);
    const g = config.groups.find((x) => x.id === group);
    if (!g || !g.allowCreate) return fail('New items cannot be added here', 403);
    const id = slugify(String(title || ''));
    if (!id) return fail('Please enter a name');
    const path = `${g.folder}/${id}${g.ext}`;
    const branch = await gh.readBranch();
    if (await gh.readFile(path, branch)) return fail('An item with this name already exists');
    const source = groupFor(copyFrom) === g ? await gh.readFile(copyFrom, branch) : null;
    if (!source) return fail('Pick an existing item to copy');
    let content = source.content;
    if (g.ext === '.json') {
      const data = JSON.parse(content);
      if (g.titleField) data[g.titleField] = String(title);
      if (typeof data.order === 'number') data.order = data.order + 1000;
      content = JSON.stringify(data, null, 2) + '\n';
    } else if (g.titleField) {
      content = content.replace(new RegExp(`^${g.titleField}: .*$`, 'm'), `${g.titleField}: ${JSON.stringify(String(title))}`);
    }
    await gh.writeFile(path, { text: content, message: `Add ${id}${g.ext}`, author: user.user });
    return json({ ok: true, id, path, status: await draftStatus() });
  }

  if (route === 'file' && method === 'DELETE') {
    const { path } = await body(request);
    const g = groupFor(path);
    if (!g || !g.allowCreate) return fail('This item cannot be deleted', 403);
    const remaining = (await gh.listFolder(g.folder, await gh.readBranch())).filter((f) => f.name.endsWith(g.ext));
    if (remaining.length <= 1) return fail('The last item cannot be deleted');
    await gh.deleteFile(path, `Delete ${path.split('/').pop()}`, user.user);
    await addRedirects([path], null, user.user, undefined, true);
    return json({ ok: true, status: await draftStatus() });
  }

  if (route === 'upload' && method === 'POST') {
    const { name, data } = await body(request);
    if (typeof data !== 'string' || typeof name !== 'string') return fail('No file received');
    const bytes = Math.floor((data.length * 3) / 4);
    if (bytes > config.maxUploadMB * 1024 * 1024) return fail(`Files must be under ${config.maxUploadMB} MB`);
    const ext = (name.match(IMAGE_EXT)?.[0] || '').toLowerCase();
    if (!ext) return fail('Only images can be uploaded (jpg, png, webp, gif, avif)');
    const stamp = new Date().toISOString().slice(0, 10);
    const base = slugify(name.replace(IMAGE_EXT, '')) || 'image';
    const path = `${config.uploadsFolder}/${stamp}-${base}-${crypto.randomUUID().slice(0, 6)}${ext}`;
    await gh.writeFile(path, { base64: data, message: `Upload ${path.split('/').pop()}`, author: user.user });
    return json({ ok: true, url: path.replace(/^public/, ''), status: await draftStatus() });
  }

  if (route === 'history' && method === 'GET') {
    const path = url.searchParams.get('path') || '';
    if (!groupFor(path)) return fail('This file cannot be edited here', 403);
    return json(await gh.fileHistory(path));
  }

  if (route === 'pages' && method === 'GET') {
    // Every page of the site for the page picker: title per language, which languages exist, date if any.
    const files = (await siteSnapshot(await gh.readBranch())).files;
    const titleOf = (g: any, text: string | undefined): string | null => {
      if (!text) return null;
      try {
        if (g.ext === '.md') { const m = text.match(new RegExp(`^${g.titleField}: (.*)$`, 'm')); return m ? JSON.parse(m[1]) : null; }
        return g.titleField ? JSON.parse(text)[g.titleField] ?? null : null;
      } catch { return null; }
    };
    const dateOf = (g: any, text: string | undefined): string | null => {
      if (!text) return null;
      try {
        if (g.ext === '.md') { const m = text.match(/^date: "?([0-9]{4}-[0-9]{2}-[0-9]{2})/m); return m ? m[1] : null; }
        const d = JSON.parse(text); const v = d.date || d.updated || d.published; return typeof v === 'string' ? v.slice(0, 10) : null;
      } catch { return null; }
    };
    const out: any[] = [];
    for (const g of config.groups as any[]) {
      let order = 0;
      for (const path of Object.keys(files).filter((p) => groupFor(p) === g && !translationOf(p)).sort()) {
        const id = path.slice(g.folder.length + 1, -g.ext.length);
        const url = g.urls?.[id] ?? (g.urlPattern ? g.urlPattern.replace('{id}', id) : null);
        if (!url) continue;
        const labels: Record<string, string> = {}, paths: Record<string, string> = { [DEFAULT_LANG]: path };
        labels[DEFAULT_LANG] = g.labels?.[id] || titleOf(g, files[path]) || id;
        for (const l of LANGS) {
          if (l.code === DEFAULT_LANG) continue;
          const tp = `${g.folder}/${l.code}/${id}${g.ext}`;
          if (files[tp] !== undefined) { paths[l.code] = tp; const t = g.labels ? null : titleOf(g, files[tp]); if (t) labels[l.code] = t; }
        }
        out.push({ url, label: labels[DEFAULT_LANG], labels, paths, group: g.label, groupId: g.id, date: dateOf(g, files[path]), order: order++ });
      }
    }
    return json(out);
  }

  if (route === 'ai/step' && method === 'POST') {
    const { messages, page, first } = await body(request);
    if (!Array.isArray(messages) || !messages.length) return fail('Empty request');
    const before = first ? await gh.branchSha(gh.DRAFT()) : undefined;
    const r = await ai.step(messages, user, String(page || '/'));
    return json({ ...r, before, status: r.changes.length ? await draftStatus() : undefined });
  }

  if (route === 'ai/undo' && method === 'POST') {
    const { sha } = await body(request);
    await gh.resetDraft(typeof sha === 'string' && /^[0-9a-f]{7,64}$/.test(sha) ? sha : null);
    return json({ ok: true, status: await draftStatus() });
  }

  if (route === 'ai/history' && method === 'GET') return json(await ai.getHistory());
  if (route === 'ai/history' && method === 'POST') {
    const { entries } = await body(request);
    if (!Array.isArray(entries) || JSON.stringify(entries).length > 60_000) return fail('Bad history entry');
    await ai.addHistory(entries.map((e: any) => ({ ...e, user: user.user, at: new Date().toISOString() })));
    return json({ ok: true });
  }

  if (route === 'build' && method === 'GET') return json(await buildState());

  if (route === 'publish' && method === 'POST') {
    const b = await buildState();
    if (b.needed && b.state !== 'success') {
      return fail(b.state === 'failure' ? 'The preview build failed. Fix it (or undo the last change) before publishing.'
        : b.state === 'unavailable' ? 'The build status cannot be read: the GitHub token needs the "Actions: Read-only" permission. Ask your developer.'
        : b.state === 'none' ? 'The design changes have not been built yet. If this does not change within a few minutes, ask your developer to check the GitHub Actions setup.'
        : 'The preview build is still running. Publish becomes available when it finishes.', 409);
    }
    return json(await gh.publishDraft(user.user));
  }

  if (route === 'discard' && method === 'POST') {
    await gh.discardDraft();
    return json({ ok: true });
  }

  if (route === 'password' && method === 'POST') {
    const { current, next } = await body(request);
    if (typeof next !== 'string' || next.length < 10) return fail('The new password must be at least 10 characters');
    if (!(await checkPassword(user.user, String(current || '')))) return fail('The current password is wrong', 403);
    await setPassword(user.user, next);
    return json({ ok: true });
  }

  return fail('Not found', 404);
}

export async function handleApi(request: Request, route: string): Promise<Response> {
  const url = new URL(request.url);
  try {
    if (request.method !== 'GET' && (request.headers.get('x-admin') !== '1' || request.headers.get('origin') !== url.origin)) return fail('Bad request', 400);

    if (route === 'login' && request.method === 'POST') {
      const { username, password } = await body(request);
      const ip = request.headers.get('cf-connecting-ip') || 'unknown';
      const u = await login(String(username || '').trim().toLowerCase(), String(password || ''), ip);
      if (u === 'locked') return fail('Too many attempts. Try again in 15 minutes.', 429);
      if (!u) return fail('Wrong username or password', 401);
      return json({ ok: true, user: u }, 200, { 'set-cookie': await makeCookie(u) });
    }

    const user = await currentUser(request);
    if (!user) return fail('Please log in', 401);
    return await handle(route, request, user, url);
  } catch (e: any) {
    const status = e instanceof gh.GitHubError ? (e.status === 409 ? 409 : 502) : 500;
    return fail(e?.message || 'Something went wrong', status);
  }
}
