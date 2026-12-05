/* AI editor: one step of the agent loop per request (the browser drives the loop).
   Claude may only use the tools below, which read and write content files on the draft branch. */
import { env } from 'cloudflare:workers';
import config from '../../admin.config.json';
import * as gh from './github';
import { parseFrontmatter, siteSnapshot } from './preview';
import { groupFor, contentError, slugify, editableKind, isReadableText, codeError, needsBuild, IMAGE_EXT, translationOf, translationErrors, langLabel, markdownError } from './validate';
import { LANGS, DEFAULT_LANG, localize } from '../i18n';
import type { User } from './auth';
import { addRedirects, urlOfPath, REDIRECTS_FILE } from './redirects';

const E = env as any;
const kv = () => E.ADMIN as KVNamespace | undefined;

export interface Change { path: string; action: 'edited' | 'created' | 'deleted'; label: string; url: string | null; build: boolean }
export interface StepResult {
  content: any[];            // Claude's message (text + tool_use blocks)
  toolResults: any[];        // tool_result blocks to send back next step
  done: boolean;
  changes: Change[];
  showPage: string | null;
  notes: string[];           // short activity lines for the chat ("Reading Samarkand Weekend")
  usage: { input: number; output: number };
}

/* ---------- site map ---------- */
function codeLabel(path: string) {
  const name = path.split('/').pop()!;
  if (path === 'src/data/languages.json') return 'site languages';
  if (path === 'src/data/redirects.json') return 'redirects for removed pages';
  if (path.startsWith('src/data/')) return `site data (${name})`;
  if (path.startsWith('src/styles/')) return `site styles (${name})`;
  if (path.startsWith('src/components/')) return `${name.replace(/\.astro$/, '')} component`;
  if (path.startsWith('src/layouts/')) return `page layout (${name})`;
  if (path.startsWith('src/pages/')) return `page template ${name}`;
  if (path.startsWith('src/scripts/')) return `site script (${name})`;
  if (path.startsWith('public/')) return `file ${path.slice(6)}`;
  return path;
}
function pageUrl(path: string): string | null {
  const g = groupFor(path);
  if (!g) return null;
  const t = translationOf(path);
  if (t) { const u = g.id === 'strings' ? '/' : pageUrl(t.base); return u ? localize(u, t.lang) : null; }
  if (g.id === 'strings') return '/';
  const id = path.slice(g.folder.length + 1, -g.ext.length);
  return (g as any).urls?.[id] ?? ((g as any).urlPattern ? (g as any).urlPattern.replace('{id}', id) : null);
}
function labelFor(path: string, text?: string): string {
  const g = groupFor(path);
  if (!g) return codeLabel(path);
  const t = translationOf(path);
  if (t && g.id !== 'strings') return `${labelFor(t.base)} — ${langLabel(t.lang)}`;
  const id = path.slice(g.folder.length + 1, -g.ext.length);
  const fixed = (g as any).labels?.[id];
  if (fixed) return fixed;
  if (g.id === 'strings') return `interface texts — ${langLabel(id)}`;
  try {
    const data = g.ext === '.json' ? JSON.parse(text || '{}') : parseFrontmatter(text || '---\n---\n').data;
    const t = data[(g as any).titleField || 'title'];
    if (t) return `${t} (${g.label.replace(/s$/, '').toLowerCase()})`;
  } catch {}
  return id;
}

/** Per-step view of the content: loaded once, then kept up to date with this step's own writes. */
interface Ctx { files?: Record<string, string>; all?: Set<string>; ensured: boolean }
async function load(ctx: Ctx) {
  if (!ctx.files) { const s = await siteSnapshot(await gh.readBranch()); ctx.files = { ...s.files }; ctx.all = new Set(s.all); }
  return ctx;
}
const files = async (ctx: Ctx) => (await load(ctx)).files!;
async function prepareWrite(ctx: Ctx) {
  await files(ctx);
  if (!ctx.ensured) { await gh.ensureDraft(); ctx.ensured = true; }
}

/* ---------- tools ---------- */
export const TOOLS = [
  { name: 'list_files', description: 'List the site: content files (with titles and page addresses), design/code files, and images.', input_schema: { type: 'object', properties: {} } },
  { name: 'read_file', description: 'Read a text file (content JSON/Markdown, .astro templates, CSS, scripts).', input_schema: { type: 'object', properties: { path: { type: 'string' } }, required: ['path'] } },
  { name: 'search', description: 'Find text across all site files (case-insensitive). Returns file, line number and the line.', input_schema: { type: 'object', properties: { text: { type: 'string' } }, required: ['text'] } },
  {
    name: 'edit_file',
    description: 'Change an existing file by replacing exact text. Each "old" must appear exactly once in the file. Prefer this for small changes.',
    input_schema: { type: 'object', properties: { path: { type: 'string' }, edits: { type: 'array', items: { type: 'object', properties: { old: { type: 'string' }, new: { type: 'string' } }, required: ['old', 'new'] } } }, required: ['path', 'edits'] },
  },
  {
    name: 'write_file',
    description: 'Write the full content of a file: create a new tour, article, component or page, or rewrite a file completely. Content item file names become page addresses: short lowercase words with hyphens.',
    input_schema: { type: 'object', properties: { path: { type: 'string' }, content: { type: 'string' } }, required: ['path', 'content'] },
  },
  {
    name: 'delete_file',
    description: 'Delete a file (a tour, article, component, page...). Only when the owner clearly asks. Check with search that nothing else still uses it. When a page is removed, its old address is redirected automatically (to its section\'s list page unless you give redirect_to). When renaming a page (new file + delete old), pass the new page\'s address as redirect_to.',
    input_schema: { type: 'object', properties: { path: { type: 'string' }, redirect_to: { type: 'string', description: 'Address that replaces the removed page, e.g. "/tour-samarkand-weekend". Optional.' } }, required: ['path'] },
  },
  { name: 'show_page', description: 'Show a page in the preview next to the chat, e.g. "/tour-samarkand-weekend". Call it after making changes, with the page that changed most.', input_schema: { type: 'object', properties: { url: { type: 'string' } }, required: ['url'] } },
  {
    name: 'request_developer',
    description: 'Use when the owner asks for something you cannot change: the admin panel, packages, hosting, domains, payments or third-party accounts. Then tell the owner to contact their web developer about it.',
    input_schema: { type: 'object', properties: { request: { type: 'string' } }, required: ['request'] },
  },
];

async function runTool(name: string, input: any, user: User, out: StepResult, ctx: Ctx): Promise<string> {
  const author = user.user;
  switch (name) {
    case 'list_files': {
      out.notes.push('Looking through the site');
      await load(ctx);
      const all = [...ctx.all!].sort();
      const content = all.filter((p) => groupFor(p)).map((p) => `${p} | ${labelFor(p, ctx.files![p])} | ${pageUrl(p) ?? '(no page of its own)'}`);
      const code = all.filter((p) => editableKind(p) === 'code' && !IMAGE_EXT.test(p));
      // Images: one short line per folder, not every path (they rarely matter and cost tokens at every step).
      const byFolder = new Map<string, string[]>();
      for (const p of all.filter((x) => IMAGE_EXT.test(x))) {
        const i = p.lastIndexOf('/');
        const dir = p.slice(6, i) || '/';
        byFolder.set(dir, [...(byFolder.get(dir) || []), p.slice(i + 1)]);
      }
      const images = [...byFolder].map(([dir, names]) => `${dir}/ (${names.length}): ${names.slice(-40).join(' ')}${names.length > 40 ? ' …' : ''}`);
      return `CONTENT FILES (path | title | page address):\n${content.join('\n')}\n\nDESIGN AND CODE FILES:\n${code.join('\n')}\n\nIMAGES by folder (address = folder + name):\n${images.join('\n')}`;
    }
    case 'read_file': {
      const path = String(input.path || '');
      const all = await files(ctx);
      if (IMAGE_EXT.test(path) && ctx.all!.has(path)) return `${path} is an image. Use its address ${path.replace(/^public/, '')} in content or templates.`;
      const text = all[path];
      if (text === undefined) return editableKind(path) ? `Error: ${path} does not exist. Use list_files.` : `Error: ${path} is outside what you can see or change.`;
      out.notes.push(`Reading ${labelFor(path, text)}`);
      return text;
    }
    case 'search': {
      const q = String(input.text || '').toLowerCase();
      if (q.length < 2) return 'Error: search for at least 2 characters.';
      const all = await files(ctx);
      const hits: string[] = [];
      for (const [p, text] of Object.entries(all)) {
        text.split('\n').forEach((line, i) => { if (hits.length < 60 && line.toLowerCase().includes(q)) hits.push(`${p}:${i + 1}: ${line.trim().slice(0, 200)}`); });
      }
      out.notes.push(`Searching for "${String(input.text).slice(0, 40)}"`);
      return hits.length ? hits.join('\n') + (hits.length >= 60 ? '\n(more results not shown)' : '') : 'No matches.';
    }
    case 'edit_file':
    case 'write_file': {
      const path = String(input.path || '');
      const kind = editableKind(path);
      if (!kind) return `Error: ${path} cannot be changed from here (the admin, packages, hosting settings and build scripts are protected). If it is really needed, use request_developer.`;
      if (IMAGE_EXT.test(path) && !/\.svg$/i.test(path)) return 'Error: images cannot be written as text. Ask the owner to attach the image in the chat.';
      const all = await files(ctx);
      const current = all[path];
      let next: string;
      if (name === 'edit_file') {
        if (current === undefined) return `Error: ${path} does not exist.`;
        next = current;
        for (const e of input.edits || []) {
          const count = next.split(e.old).length - 1;
          if (count !== 1) return `Error: the text ${JSON.stringify(String(e.old).slice(0, 80))} appears ${count} times in ${path}; it must appear exactly once. Read the file again and include more surrounding text.`;
          next = next.replace(e.old, () => e.new);
        }
      } else {
        next = String(input.content ?? '');
        if (current === undefined && kind === 'content' && !translationOf(path)) {
          const g = groupFor(path)!;
          if (!g.allowCreate) return `Error: new files cannot be added to ${g.folder}.`;
          const id = path.slice(g.folder.length + 1, -g.ext.length);
          if (id !== slugify(id)) return `Error: use a file name like "${slugify(id) || 'new-item'}${g.ext}" (lowercase words with hyphens).`;
        }
      }
      let err: string | null;
      const trOf = kind === 'content' ? translationOf(path) : null;
      if (trOf) {
        const base = all[trOf.base];
        if (base === undefined) return `Error: ${trOf.base} does not exist, so there is nothing to translate.`;
        if (path.endsWith('.json')) {
          try { const tr = JSON.parse(next); next = JSON.stringify(tr, null, 2) + '\n'; const errs = translationErrors(JSON.parse(base), tr); err = errs.length ? 'The translation does not match the main-language file: ' + errs.join('; ') : null; }
          catch (e: any) { err = 'Not valid JSON: ' + e.message; }
        } else err = markdownError(next);
      } else if (kind === 'content') {
        const g = groupFor(path)!;
        if (g.ext === '.json') { try { next = JSON.stringify(JSON.parse(next), null, 2) + '\n'; } catch {} }
        const sibling = current ?? Object.entries(all).find(([p]) => p !== path && groupFor(p) === g)?.[1] ?? null;
        err = contentError(g, next, sibling);
      } else err = codeError(path, next);
      if (err) return `Error, nothing was saved: ${err}`;
      if (current === next) return 'No change needed: the file already has this content.';
      await prepareWrite(ctx);
      await gh.writeFile(path, { text: next, message: `${current === undefined ? 'Add' : 'Edit'} ${path} (AI: ${author})`, author, skipEnsure: true });
      all[path] = next; ctx.all!.add(path);
      const build = needsBuild(path);
      out.changes.push({ path, action: current === undefined ? 'created' : 'edited', label: labelFor(path, next), url: pageUrl(path), build });
      out.notes.push(`${current === undefined ? 'Created' : 'Updated'} ${labelFor(path, next)}`);
      return build ? 'Saved to the draft. This is a design/code change: the preview updates after the automatic build (1-2 minutes); a broken build blocks Publish.' : 'Saved to the draft.';
    }
    case 'delete_file': {
      const path = String(input.path || '');
      const kind = editableKind(path);
      const g = groupFor(path);
      if (!kind || (kind === 'content' && !g?.allowCreate && !translationOf(path))) return `Error: ${path} cannot be deleted.`;
      const all = await files(ctx);
      if (!ctx.all!.has(path)) return `Error: ${path} does not exist.`;
      if (g && !translationOf(path) && [...ctx.all!].filter((p) => groupFor(p) === g && !translationOf(p)).length <= 1) return 'Error: the last item in this section cannot be deleted.';
      const label = labelFor(path, all[path]);
      await prepareWrite(ctx);
      await gh.deleteFile(path, `Delete ${path} (AI: ${author})`, author, true);
      delete all[path]; ctx.all!.delete(path);
      out.changes.push({ path, action: 'deleted', label, url: null, build: needsBuild(path) });
      out.notes.push(`Deleted ${label}`);
      const target = typeof input.redirect_to === 'string' && input.redirect_to ? input.redirect_to : null;
      const redirected = urlOfPath(path) && (await addRedirects([path], target, `AI: ${author}`, all, true));
      if (redirected) { ctx.all!.add(REDIRECTS_FILE); out.changes.push({ path: REDIRECTS_FILE, action: 'edited', label: codeLabel(REDIRECTS_FILE), url: null, build: true }); }
      return `Deleted in the draft.${redirected ? ` Its old address now redirects to ${target || 'its section page'}.` : ''} Search for anything that still refers to it (links, "related" lists, imports) and update it.`;
    }
    case 'show_page': {
      const url = String(input.url || '/');
      out.showPage = url.startsWith('/') ? url : '/' + url;
      return 'Shown.';
    }
    case 'request_developer': {
      out.notes.push('This needs your web developer');
      return 'Not possible from the admin. Tell the owner, in one short sentence, to contact their web developer about it.';
    }
  }
  return `Error: unknown tool ${name}`;
}

/* ---------- prompt ---------- */
/** Must stay identical for every step of a request: Claude's reasoning blocks are tied to it. */
function systemPrompt(user: User) {
  return [
    `You manage the website "${config.siteName}" for its owner, who talks to you in a chat next to a live preview of the site. You can change anything about the site: text, prices, photos, SEO, translations, layout, design, new sections and new pages.`,
    '',
    'The site is built with Astro:',
    ...((config.ai as any).structure as string[]).map((l) => '- ' + l),
    `- Languages: ${LANGS.map((l) => `${l.code} (${l.label})`).join(', ')}; the main language is ${DEFAULT_LANG}. Pages in other languages are at /<code>/<page>, e.g. /${LANGS.find((l) => l.code !== DEFAULT_LANG)?.code || 'fr'}/tours.`,
    '- When asked to translate a page, translate every visible text on it, including the shared labels and the site settings (menu, footer) if they are not translated yet.',
    '- You cannot change the admin panel, packages, hosting settings or build scripts. If something needs them, call request_developer.',
    '',
    'How you work:',
    '- Look before you change, but read only what you need: use search to find the right file and line instead of reading many or very large files. Change only what was asked; keep the existing style, tone and code conventions.',
    '- Work in as few steps as possible: make several edits in one step when you already know what to change.',
    '- Content JSON must stay valid and keep its structure (no removed fields, no type changes). For new items, copy the structure of an existing one.',
    '- Design and code changes must work on phones and desktops, keep the site fast and accessible, and keep every existing page working. Prefer small, careful edits to rewriting whole files.',
    '- Content changes show in the preview within seconds. Design and code changes are built automatically and show after 1-2 minutes; if the build fails, Publish is blocked until it is fixed. Say this briefly when you made such changes.',
    '- Never invent facts the owner did not give or that are not already on the site (prices, phone numbers, dates, names). If something essential is missing or unclear, ask one short question instead of guessing.',
    '- Attached images are already uploaded (their addresses are listed with the message). Attached PDFs or documents are for reading only.',
    '- After changing something, call show_page with the page that changed most.',
    '- Then reply briefly, in the language the owner wrote in: a short list of what you changed. For text the preview does not show (SEO title and description), give the new wording.',
    '- Nothing goes live until the owner presses Publish.',
    '- Everything you write, including short notes between steps, is shown to the owner, who is not technical. Write plain, friendly sentences about what you are doing for them ("Translating the tour pages into French."), never file names, paths, code terms or notes to yourself.',
    '',
    'About this site:',
    ...config.ai.guide.map((l) => '- ' + l),
    '',
    'The first message says which page the owner is looking at; "this page" means that page.',
  ].join('\n');
}

/* ---------- usage limit ---------- */
const month = () => new Date().toISOString().slice(0, 7);
export async function usageThisMonth() {
  const store = kv();
  const raw = store ? ((await store.get(`ai-usage:${month()}`, 'json')) as any) : null;
  return { input: raw?.input || 0, output: raw?.output || 0, limit: Number(E.AI_MONTHLY_TOKENS || 5_000_000) };
}
async function addUsage(input: number, output: number) {
  const store = kv();
  if (!store) return;
  const u = await usageThisMonth();
  await store.put(`ai-usage:${month()}`, JSON.stringify({ input: u.input + input, output: u.output + output }), { expirationTtl: 86400 * 400 });
}

/* ---------- one step ---------- */
export async function step(messages: any[], user: User, currentPage: string): Promise<StepResult> {
  if (!E.ANTHROPIC_API_KEY) throw new Error('The AI is not set up yet (ANTHROPIC_API_KEY is missing). Ask your developer.');
  const u = await usageThisMonth();
  if (u.input + u.output >= u.limit) throw new Error('The AI limit for this month has been reached. Ask your developer to raise it.');

  // Cache the long prefix (system + first message with attachments) across steps of one prompt.
  const msgs = structuredClone(messages);
  const first = msgs[0];
  if (first && Array.isArray(first.content) && first.content.length) first.content[first.content.length - 1].cache_control = { type: 'ephemeral' };
  // Also cache everything up to the latest message: each step re-sends the files read so far,
  // and cached input costs a tenth of normal input.
  const last = msgs[msgs.length - 1];
  if (msgs.length > 1 && last && Array.isArray(last.content) && last.content.length) last.content[last.content.length - 1].cache_control = { type: 'ephemeral' };

  const res = await fetch((E.ANTHROPIC_API_URL || 'https://api.anthropic.com') + '/v1/messages', {
    method: 'POST',
    headers: { 'x-api-key': E.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
    body: JSON.stringify({
      model: E.AI_MODEL || config.ai.model,
      max_tokens: 8000,
      system: [{ type: 'text', text: systemPrompt(user), cache_control: { type: 'ephemeral' } }],
      tools: TOOLS,
      messages: msgs,
    }),
  });
  const data: any = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`AI error: ${data?.error?.message || res.statusText}`);

  // Usage in "full-price input token" terms: cache writes count fully, cache reads at a tenth.
  const input = (data.usage?.input_tokens || 0) + (data.usage?.cache_creation_input_tokens || 0) + Math.round((data.usage?.cache_read_input_tokens || 0) / 10);
  const out: StepResult = { content: data.content, toolResults: [], done: data.stop_reason !== 'tool_use', changes: [], showPage: null, notes: [], usage: { input, output: data.usage?.output_tokens || 0 } };
  await addUsage(out.usage.input, out.usage.output);

  const ctx: Ctx = { ensured: false };
  for (const block of data.content || []) {
    if (block.type !== 'tool_use') continue;
    let result: string;
    try { result = await runTool(block.name, block.input || {}, user, out, ctx); }
    catch (e: any) { result = `Error: ${e?.message || e}`; }
    out.toolResults.push({ type: 'tool_result', tool_use_id: block.id, content: result, ...(result.startsWith('Error') ? { is_error: true } : {}) });
  }
  return out;
}

/* ---------- chat history (shared by everyone who logs in) ---------- */
export async function getHistory() {
  const store = kv();
  return (store ? ((await store.get('chat', 'json')) as any[]) : null) || [];
}
export async function addHistory(entries: any[]) {
  const store = kv();
  if (!store) return;
  const list = [...(await getHistory()), ...entries].slice(-120);
  await store.put('chat', JSON.stringify(list));
}
