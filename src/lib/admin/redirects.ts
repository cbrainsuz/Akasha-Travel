/* Redirects for removed pages, so old addresses keep working and keep their place in search results.
   They are kept in src/data/redirects.json (the owner can also change them by prompt);
   the build turns them into Cloudflare's _redirects file (integrations/seo.mjs). */
import * as gh from './github';
import { groupFor, translationOf } from './validate';
import { OTHER_LANGS, localize } from '../i18n';

export const REDIRECTS_FILE = 'src/data/redirects.json';
export interface Redirect { from: string; to: string }

/** Main-language address of a content item or a page template, or null if it has no page of its own. */
export function urlOfPath(path: string): string | null {
  const g = groupFor(path) as any;
  if (g) {
    if (translationOf(path)) return null;
    const id = path.slice(g.folder.length + 1, -g.ext.length);
    return g.urls?.[id] ?? (g.urlPattern ? g.urlPattern.replace('{id}', id) : null);
  }
  const m = /^src\/pages\/([a-z0-9-]+)\.astro$/.exec(path);
  return m && m[1] !== 'index' ? '/' + m[1] : null;
}

/** Where a removed page sends visitors when no better page is given: its section's list page, else home. */
export const fallbackFor = (path: string) => ((groupFor(path) as any)?.listUrl as string | undefined) || '/';

export const isSafeTarget = (to: string) => /^\/(?!\/)[^\s\\]*$/.test(to);

export function parseRedirects(text: string | undefined): Redirect[] {
  try {
    const data = JSON.parse(text || '{}');
    return (Array.isArray(data.redirects) ? data.redirects : []).filter((r: any) => typeof r?.from === 'string' && typeof r?.to === 'string');
  } catch {
    return [];
  }
}

/** New redirects file text with redirects from the removed pages added (in every site language). */
export function withRedirects(current: string | undefined, paths: string[], target: string | null): string | null {
  const add: Redirect[] = [];
  for (const p of paths) {
    const from = urlOfPath(p);
    if (!from || from === '/') continue;
    const to = target && isSafeTarget(target) ? target : fallbackFor(p);
    if (to === from) continue;
    add.push({ from, to });
    for (const lang of OTHER_LANGS) add.push({ from: localize(from, lang), to: localize(to, lang) });
  }
  if (!add.length) return null;
  let list = parseRedirects(current);
  for (const r of add) {
    list = list.filter((x) => x.from !== r.from && x.from !== r.to);
    for (const x of list) if (x.to === r.from) x.to = r.to;   // no chains: old redirects point straight to the new page
    list.push(r);
  }
  return JSON.stringify({ redirects: list }, null, 2) + '\n';
}

/** Adds redirects for removed pages to the draft. `files` is the AI step's view of the draft, kept in sync. */
export async function addRedirects(paths: string[], target: string | null, author: string, files?: Record<string, string>, skipEnsure = false) {
  const current = files ? files[REDIRECTS_FILE] : (await gh.readFile(REDIRECTS_FILE, await gh.readBranch()))?.content;
  const next = withRedirects(current, paths, target);
  if (!next || next === current) return false;
  await gh.writeFile(REDIRECTS_FILE, { text: next, message: `Redirect removed pages (${author})`, author, skipEnsure });
  if (files) files[REDIRECTS_FILE] = next;
  return true;
}
