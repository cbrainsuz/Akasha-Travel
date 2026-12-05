/* Everything the admin saves goes to GitHub. Edits pile up on a draft branch;
   Publish merges the draft into the live branch, and the normal auto-deploy takes it live. */
import { env } from 'cloudflare:workers';

const E = env as any;
const API = () => (E.GITHUB_API_URL || 'https://api.github.com').replace(/\/$/, '');
const REPO = () => E.GITHUB_REPO as string;
export const LIVE = () => (E.GITHUB_BRANCH || 'main') as string;
export const DRAFT = () => (E.DRAFT_BRANCH || 'admin-draft') as string;

export class GitHubError extends Error {
  constructor(public status: number, message: string) { super(message); }
}

async function gh(path: string, init: RequestInit = {}, okStatuses: number[] = []) {
  if (!E.GITHUB_TOKEN || !E.GITHUB_REPO) throw new GitHubError(500, 'GITHUB_TOKEN or GITHUB_REPO is not set');
  const res = await fetch(`${API()}/repos/${REPO()}${path}`, {
    ...init,
    headers: {
      authorization: `Bearer ${E.GITHUB_TOKEN}`,
      accept: 'application/vnd.github+json',
      'x-github-api-version': '2022-11-28',
      'user-agent': 'site-admin',
      ...(init.body ? { 'content-type': 'application/json' } : {}),
      ...(init.headers || {}),
    },
  });
  if (res.ok || okStatuses.includes(res.status)) {
    const text = await res.text();
    return { status: res.status, data: text ? JSON.parse(text) : null };
  }
  let msg = res.statusText;
  try { msg = (await res.json()).message || msg; } catch {}
  throw new GitHubError(res.status, `GitHub: ${msg}`);
}

const encPath = (p: string) => p.split('/').map(encodeURIComponent).join('/');

export const toB64 = (s: string) => {
  const bytes = new TextEncoder().encode(s);
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
};
const fromB64 = (b: string) => new TextDecoder().decode(Uint8Array.from(atob(b.replace(/\n/g, '')), (c) => c.charCodeAt(0)));

export async function branchSha(branch: string): Promise<string | null> {
  const r = await gh(`/git/ref/heads/${encodeURIComponent(branch)}`, {}, [404]);
  return r.status === 404 ? null : r.data.object.sha;
}

/** The branch the admin currently reads from: the draft if there is one, else live. */
export async function readBranch() {
  return (await branchSha(DRAFT())) ? DRAFT() : LIVE();
}

/** Make sure the draft exists and includes the latest live changes (e.g. a developer's push). */
export async function ensureDraft() {
  const draft = await branchSha(DRAFT());
  if (!draft) {
    const live = await branchSha(LIVE());
    if (!live) throw new GitHubError(500, `Branch ${LIVE()} not found`);
    await gh('/git/refs', { method: 'POST', body: JSON.stringify({ ref: `refs/heads/${DRAFT()}`, sha: live }) });
    return;
  }
  const r = await gh('/merges', {
    method: 'POST',
    body: JSON.stringify({ base: DRAFT(), head: LIVE(), commit_message: `Bring in latest changes from ${LIVE()}` }),
  }, [204, 409]);
  if (r.status === 409) throw new GitHubError(409, 'Your draft conflicts with a newer change on the live site. Ask your developer to resolve it, or discard the draft.');
}

export async function listFolder(folder: string, branch: string): Promise<{ name: string; path: string }[]> {
  const r = await gh(`/contents/${encPath(folder)}?ref=${encodeURIComponent(branch)}`, {}, [404]);
  if (r.status === 404) return [];
  return r.data.filter((f: any) => f.type === 'file').map((f: any) => ({ name: f.name, path: f.path }));
}

export async function readFile(path: string, ref: string): Promise<{ content: string; sha: string } | null> {
  const r = await gh(`/contents/${encPath(path)}?ref=${encodeURIComponent(ref)}`, {}, [404]);
  if (r.status === 404) return null;
  if (r.data.content === '' && r.data.size > 0) {
    // Files over 1 MB come back without content; fetch the blob instead.
    const blob = await gh(`/git/blobs/${r.data.sha}`);
    return { content: fromB64(blob.data.content), sha: r.data.sha };
  }
  return { content: fromB64(r.data.content || ''), sha: r.data.sha };
}

/** Write a file to the draft branch. `base64` is used for images. */
export async function writeFile(path: string, opts: { text?: string; base64?: string; message: string; author: string; skipEnsure?: boolean }) {
  if (!opts.skipEnsure) await ensureDraft();
  const existing = await gh(`/contents/${encPath(path)}?ref=${encodeURIComponent(DRAFT())}`, {}, [404]);
  const body: any = {
    message: opts.message,
    content: opts.base64 ?? toB64(opts.text ?? ''),
    branch: DRAFT(),
    committer: { name: `${opts.author} (site admin)`, email: 'admin@noreply.local' },
  };
  if (existing.status !== 404) body.sha = existing.data.sha;
  await gh(`/contents/${encPath(path)}`, { method: 'PUT', body: JSON.stringify(body) });
}

export async function deleteFile(path: string, message: string, author: string, skipEnsure = false) {
  if (!skipEnsure) await ensureDraft();
  const existing = await gh(`/contents/${encPath(path)}?ref=${encodeURIComponent(DRAFT())}`, {}, [404]);
  if (existing.status === 404) return;
  await gh(`/contents/${encPath(path)}`, {
    method: 'DELETE',
    body: JSON.stringify({ message, sha: existing.data.sha, branch: DRAFT(), committer: { name: `${author} (site admin)`, email: 'admin@noreply.local' } }),
  });
}

/** Files changed in the draft compared with the live site. */
export async function draftStatus() {
  if (!(await branchSha(DRAFT()))) return { hasDraft: false, files: [] as { path: string; status: string }[], commits: 0 };
  const r = await gh(`/compare/${encodeURIComponent(LIVE())}...${encodeURIComponent(DRAFT())}`);
  return {
    hasDraft: true,
    commits: r.data.ahead_by as number,
    files: (r.data.files || []).map((f: any) => ({ path: f.filename, status: f.status })),
    head: r.data.commits?.length ? r.data.commits[r.data.commits.length - 1].sha : await branchSha(DRAFT()),
  };
}

export async function publishDraft(author: string) {
  const status = await draftStatus();
  if (!status.hasDraft) return { published: false, reason: 'Nothing to publish' };
  if (status.commits > 0) {
    const r = await gh('/merges', {
      method: 'POST',
      body: JSON.stringify({ base: LIVE(), head: DRAFT(), commit_message: `Publish changes from the site admin (${author})` }),
    }, [204, 409]);
    if (r.status === 409) throw new GitHubError(409, 'The draft conflicts with the live site. Ask your developer to resolve it.');
  }
  await gh(`/git/refs/heads/${encodeURIComponent(DRAFT())}`, { method: 'DELETE' }, [422]);
  return { published: true };
}

export async function discardDraft() {
  await gh(`/git/refs/heads/${encodeURIComponent(DRAFT())}`, { method: 'DELETE' }, [404, 422]);
}

/** Past versions of one file on the live branch, newest first. */
export async function fileHistory(path: string) {
  const r = await gh(`/commits?sha=${encodeURIComponent(LIVE())}&path=${encodeURIComponent(path)}&per_page=20`);
  return r.data.map((c: any) => ({ sha: c.sha, date: c.commit.committer.date, message: c.commit.message.split('\n')[0], author: c.commit.committer.name }));
}

/** Raw bytes of a file (used to preview images that are only in the draft). */
export async function readRaw(path: string, ref: string): Promise<Uint8Array | null> {
  const r = await gh(`/contents/${encPath(path)}?ref=${encodeURIComponent(ref)}`, {}, [404]);
  if (r.status === 404) return null;
  const b64 = r.data.content ? r.data.content : (await gh(`/git/blobs/${r.data.sha}`)).data.content;
  return Uint8Array.from(atob(b64.replace(/\n/g, '')), (c) => c.charCodeAt(0));
}

/** Every file path at a commit (one request). */
export async function tree(sha: string): Promise<{ path: string; size: number }[]> {
  const r = await gh(`/git/trees/${sha}?recursive=1`);
  return (r.data.tree || []).filter((t: any) => t.type === 'blob').map((t: any) => ({ path: t.path, size: t.size || 0 }));
}

/** Text of many files at one commit, in as few GraphQL requests as possible. */
async function blobsAt(sha: string, paths: string[]): Promise<Record<string, string>> {
  const [owner, name] = REPO().split('/');
  const out: Record<string, string> = {};
  for (let i = 0; i < paths.length; i += 120) {
    const chunk = paths.slice(i, i + 120);
    const fields = chunk.map((p, j) => `f${j}: object(expression: ${JSON.stringify(`${sha}:${p}`)}) { ... on Blob { text isBinary } }`).join('\n');
    const res = await fetch(`${API()}/graphql`, {
      method: 'POST',
      headers: { authorization: `Bearer ${E.GITHUB_TOKEN}`, 'content-type': 'application/json', 'user-agent': 'site-admin' },
      body: JSON.stringify({ query: `query { repository(owner: ${JSON.stringify(owner)}, name: ${JSON.stringify(name)}) { ${fields} } }` }),
    });
    const body: any = await res.json().catch(() => ({}));
    if (!res.ok || body.errors) throw new GitHubError(res.status || 502, `GitHub: ${body.errors?.[0]?.message || body.message || res.statusText}`);
    chunk.forEach((p, j) => { const b = body.data.repository[`f${j}`]; if (b && !b.isBinary && typeof b.text === 'string') out[p] = b.text; });
  }
  return out;
}

/** All text files the admin works with, at the tip of a branch. Cached in KV by commit sha.
    `files` has the text of every readable file; `all` lists every editable path (images included). */
export async function snapshot(branch: string, include: (path: string) => boolean, readable: (path: string) => boolean): Promise<{ sha: string; files: Record<string, string>; all: string[] }> {
  const sha = await branchSha(branch);
  if (!sha) throw new GitHubError(404, `Branch ${branch} not found`);
  const kv = E.ADMIN as KVNamespace | undefined;
  const key = `snap3:${sha}`;
  const hit = kv ? ((await kv.get(key, 'json')) as any) : null;
  if (hit) return { sha, ...hit };
  const all = (await tree(sha)).filter((f) => include(f.path)).map((f) => f.path);
  const files = await blobsAt(sha, all.filter((p) => readable(p)));
  if (kv) await kv.put(key, JSON.stringify({ files, all }), { expirationTtl: 86400 });
  return { sha, files, all };
}

/** Moves the draft back to an earlier commit (Undo), or removes it if there was no draft before. */
export async function resetDraft(sha: string | null) {
  if (!sha) return discardDraft();
  const r = await gh(`/git/refs/heads/${encodeURIComponent(DRAFT())}`, { method: 'PATCH', body: JSON.stringify({ sha, force: true }) }, [422]);
  if (r.status === 422) await gh('/git/refs', { method: 'POST', body: JSON.stringify({ ref: `refs/heads/${DRAFT()}`, sha }) });
}

/** Latest GitHub Actions run of the preview build for a commit. */
export async function buildFor(sha: string): Promise<{ state: 'none' | 'queued' | 'running' | 'success' | 'failure' | 'unavailable'; runId?: number; url?: string }> {
  const r = await gh(`/actions/runs?branch=${encodeURIComponent(DRAFT())}&head_sha=${sha}&per_page=5`, {}, [404, 403]);
  // 403/404: the GitHub token cannot read Actions (it needs "Actions: Read-only"), so the build status is unknown.
  if (r.status !== 200) return { state: 'unavailable' };
  const run = (r.data.workflow_runs || []).find((x: any) => x.head_sha === sha && /preview/i.test(x.name || x.path || ''));
  if (!run) return { state: 'none' };
  if (run.status !== 'completed') return { state: run.status === 'in_progress' ? 'running' : 'queued', runId: run.id, url: run.html_url };
  return { state: run.conclusion === 'success' ? 'success' : 'failure', runId: run.id, url: run.html_url };
}

/** The useful end of a failed build log (error lines and what came just before them). */
export async function buildErrors(runId: number): Promise<string> {
  const jobs = await gh(`/actions/runs/${runId}/jobs`);
  const job = (jobs.data.jobs || []).find((j: any) => j.conclusion === 'failure') || jobs.data.jobs?.[0];
  if (!job) return '';
  const res = await fetch(`${API()}/repos/${REPO()}/actions/jobs/${job.id}/logs`, { headers: { authorization: `Bearer ${E.GITHUB_TOKEN}`, 'user-agent': 'site-admin' } });
  if (!res.ok) return `Build failed in step "${job.steps?.find((s: any) => s.conclusion === 'failure')?.name || 'build'}".`;
  const lines = (await res.text()).split('\n').map((l) => l.replace(/^\S+Z\s/, '').replace(/\x1b\[[0-9;]*m/g, ''));
  const idx = lines.findIndex((l) => /error|Error|ERR!|failed/.test(l) && !/^##\[/.test(l));
  const from = idx < 0 ? Math.max(0, lines.length - 40) : Math.max(0, idx - 5);
  return lines.slice(from, from + 40).join('\n').slice(0, 4000);
}

/** The draft preview address printed by `wrangler versions upload` in a successful build.
    Read only from the upload job (the build job runs site code, which could print anything),
    and only an address of this site's own Worker is accepted. */
export async function previewUrlFromRun(runId: number, siteWorker: string): Promise<string | null> {
  if (!siteWorker) return null;
  const jobs = await gh(`/actions/runs/${runId}/jobs`);
  const esc = siteWorker.replace(/[^a-z0-9-]/gi, '');
  const re = new RegExp(`(https://draft-${esc}\\.[a-z0-9-]+\\.workers\\.dev)\\b`, 'i');
  for (const job of (jobs.data.jobs || []).filter((j: any) => /upload/i.test(j.name || ''))) {
    const res = await fetch(`${API()}/repos/${REPO()}/actions/jobs/${job.id}/logs`, { headers: { authorization: `Bearer ${E.GITHUB_TOKEN}`, 'user-agent': 'site-admin' } });
    if (!res.ok) continue;
    const m = (await res.text()).match(re);
    if (m) return m[1];
  }
  return null;
}
