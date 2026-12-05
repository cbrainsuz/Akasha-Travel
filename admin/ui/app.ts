import UI from './ui-strings.json';
type Any = any;
/* Admin interface language (English, Russian, Uzbek). Texts are keyed by their English wording. */
const UI_LANGS = [{ code: 'en', label: 'English' }, { code: 'ru', label: 'Русский' }, { code: 'uz', label: 'Oʻzbekcha' }];
let uiLang = (() => { try { const s = localStorage.getItem('admin-ui-lang'); if (s) return s; } catch {} const n = (navigator.language || 'en').slice(0, 2); return n === 'ru' || n === 'uz' ? n : 'en'; })();
function L(text: string, v: Record<string, Any> = {}) {
  const t = (uiLang !== 'en' && (UI as Any)[uiLang]?.[text]) || text;
  return t.replace(/\{(\w+)\}/g, (_: string, k: string) => String(v[k] ?? ''));
}
/* Light / dark theme: "system" follows the device setting. */
let themePref = (() => { try { return localStorage.getItem('admin-theme') || 'system'; } catch { return 'system'; } })();
const darkQuery = matchMedia('(prefers-color-scheme: dark)');
function applyTheme() {
  const dark = themePref === 'dark' || (themePref === 'system' && darkQuery.matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
}
function setTheme(v: string) { themePref = v; try { localStorage.setItem('admin-theme', v); } catch {} applyTheme(); }
darkQuery.addEventListener('change', applyTheme);
applyTheme();

function applyUi() {
  document.documentElement.lang = uiLang;
  document.querySelectorAll<HTMLElement>('[data-t]').forEach((el) => { el.textContent = L(el.dataset.t!); });
  document.querySelectorAll<HTMLElement>('[data-tp]').forEach((el) => { (el as Any).placeholder = L(el.dataset.tp!); });
  document.querySelectorAll<HTMLElement>('[data-tt]').forEach((el) => { el.title = L(el.dataset.tt!); });
  document.querySelectorAll<HTMLSelectElement>('select.ui-lang').forEach((sel) => {
    sel.title = L('Interface language');
    if (!sel.options.length) for (const l of UI_LANGS) sel.append(new Option(l.label, l.code));
    sel.value = uiLang;
  });
}
document.addEventListener('change', (e) => {
  const sel = e.target as HTMLSelectElement;
  if (!sel.classList?.contains('ui-lang')) return;
  uiLang = sel.value; try { localStorage.setItem('admin-ui-lang', uiLang); } catch {}
  applyUi();
  if (S.me) { renderStatus(null); renderBuild(); renderChat(); }
});
const $ = (s: string) => document.querySelector(s) as HTMLElement;
function h(tag: string, attrs: Any = {}, ...kids: Any[]): HTMLElement {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v as EventListener);
    else if (k === 'class') el.className = v as string;
    else if (k in el) (el as Any)[k] = v;
    else el.setAttribute(k, v === true ? '' : String(v));
  }
  for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid instanceof Node ? kid : String(kid));
  return el;
}
let toastTimer: Any;
function toast(msg: string, bad = false) {
  const t = $('#toast'); t.textContent = msg; t.className = bad ? 'bad' : ''; clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.add('hidden'), bad ? 8000 : 3500);
}
async function api(path: string, opts: { method?: string; body?: Any } = {}) {
  const res = await fetch('/admin/api/' + path, {
    method: opts.method || 'GET',
    headers: { 'x-admin': '1', ...(opts.body ? { 'content-type': 'application/json' } : {}) },
    body: opts.body ? JSON.stringify(opts.body) : undefined, credentials: 'same-origin',
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && path !== 'login') { showLogin(); throw new Error(L('Please log in again')); }
  if (!res.ok) throw new Error(data.error ? L(data.error) : L('Something went wrong ({status})', { status: res.status }));
  return data;
}

const S: Any = { me: null, page: '/', history: [], busy: false, atts: [] as Any[], status: null, build: { needed: false, state: 'none' } };
let buildTimer: Any = null;

/* ---------- login ---------- */
function showLogin() { $('#app').classList.add('hidden'); $('#login').classList.remove('hidden'); }
$('#login-form').addEventListener('submit', async (e) => {
  e.preventDefault(); const f = e.target as Any; $('#login-err').textContent = '';
  try { await api('login', { method: 'POST', body: { username: f.username.value, password: f.password.value } }); f.password.value = ''; boot(); }
  catch (x: Any) { $('#login-err').textContent = x.message; }
});
applyUi();

/** History is append-only; "mark-undone" events flag an earlier entry as undone. */
function applyMarks(list: Any[]) {
  const out: Any[] = [];
  for (const e of list) {
    if (e.role === 'event' && e.kind === 'mark-undone') { if (out[e.index]) out[e.index].undone = true; continue; }
    out.push(e);
  }
  return out;
}

async function boot() {
  try { S.me = await api('me'); } catch { showLogin(); return; }
  $('#login').classList.add('hidden'); $('#app').classList.remove('hidden');
  $('#site-name').textContent = S.me.siteName; $('#brand').title = S.me.siteName;
  if (S.me.liveUrl) ($('#brand') as HTMLAnchorElement).href = S.me.liveUrl;
  if (S.me.logo) { const img = $('#brand-logo') as HTMLImageElement; img.src = S.me.logo; img.alt = S.me.siteName; img.classList.remove('hidden'); $('#site-name').classList.add('hidden'); }
  $('#account-name').textContent = S.me.user.user;
  if (S.me.liveUrl) ($('#live-btn') as HTMLAnchorElement).href = S.me.liveUrl;
  S.pt = S.me.previewToken;
  renderStatus(S.me.status);
  try { S.page = localStorage.getItem('admin-page') || '/'; } catch { S.page = '/'; }
  // Site languages: the preview can show any of them.
  S.langs = S.me.languages || []; S.defLang = S.me.defaultLang || 'en';
  try { S.plang = localStorage.getItem('admin-plang') || S.defLang; } catch { S.plang = S.defLang; }
  if (!S.langs.some((l: Any) => l.code === S.plang)) S.plang = S.defLang;

  await refreshBuild();
  loadPages(); navigate(S.page);
  try { S.history = applyMarks(await api('ai/history')); } catch { S.history = []; }
  renderChat();
}

/* ---------- preview ----------
   The instant preview is served by the site Worker on the site's own address, never by the admin:
   site scripts then cannot reach the admin. A preview token in the address lets the site read the draft. */
const frame = $('#frame') as HTMLIFrameElement;
const siteOrigin = () => { try { return new URL(S.me.siteUrl).origin; } catch { return ''; } };
const previewBase = () => `${S.me.siteUrl}/admin/preview/${S.pt}`;
// Preview tokens last 12 hours; refresh them while the admin stays open.
setInterval(async () => { if (S.me) { try { S.pt = (await api('preview-token')).token; } catch {} } }, 30 * 60_000);

/* Chat panel: drag the divider to resize, the panel button hides it. Both are remembered. */
const split = $('#split');
try {
  const w = Number(localStorage.getItem('admin-chat-w'));
  if (w) document.documentElement.style.setProperty('--chat-w', w + 'px');
  if (localStorage.getItem('admin-chat-hidden') === '1') document.body.classList.add('nochat');
} catch {}
$('#hide-chat').addEventListener('click', () => {
  document.body.classList.toggle('nochat');
  try { localStorage.setItem('admin-chat-hidden', document.body.classList.contains('nochat') ? '1' : '0'); } catch {}
});
$('#resizer').addEventListener('pointerdown', (e: PointerEvent) => {
  const bar = e.currentTarget as HTMLElement; bar.classList.add('drag'); bar.setPointerCapture(e.pointerId);
  frame.style.pointerEvents = 'none';
  const move = (ev: PointerEvent) => {
    const w = Math.max(260, Math.min(ev.clientX, Math.round(innerWidth * 0.6)));
    document.documentElement.style.setProperty('--chat-w', w + 'px');
  };
  const up = (ev: PointerEvent) => {
    bar.classList.remove('drag'); frame.style.pointerEvents = '';
    bar.removeEventListener('pointermove', move); bar.removeEventListener('pointerup', up);
    try { localStorage.setItem('admin-chat-w', String(parseInt(getComputedStyle(document.documentElement).getPropertyValue('--chat-w')))); } catch {}
  };
  bar.addEventListener('pointermove', move); bar.addEventListener('pointerup', up);
});
function navigate(url: string, reload = false) {
  // Addresses from the AI or change list may carry a language prefix ("/ru/tours"): switch the preview language.
  const m = /^\/([a-z]{2,3})(\/.*|$)/.exec(url || '');
  if (m && (S.langs || []).some((l: Any) => l.code === m[1] && l.code !== S.defLang)) {
    S.plang = m[1]; url = m[2] || '/';
    try { localStorage.setItem('admin-plang', S.plang); } catch {}
  }
  S.page = url || '/';
  try { localStorage.setItem('admin-page', S.page); } catch {}
  const lp = S.plang && S.plang !== S.defLang ? '/' + S.plang + (S.page === '/' ? '' : S.page) : S.page;
  const path = lp === '/' ? '' : lp;
  const built = S.build.needed && S.build.state === 'success' && S.build.previewUrl;
  const src = built ? S.build.previewUrl.replace(/\/$/, '') + (path || '/') : previewBase() + path;
  $('#loading').classList.remove('hidden');
  // Setting the address again reloads the frame. (location.reload() is blocked when the preview is the
  // design build on its workers.dev address, a different origin.)
  frame.src = src;
  syncSelect();
}
frame.addEventListener('load', () => $('#loading').classList.add('hidden'));
window.addEventListener('message', (e) => {
  // Only the instant preview (served by the site, on the site's own address) reports where it is.
  if (e.source !== frame.contentWindow || e.origin !== siteOrigin() || e.data?.type !== 'preview-nav' || typeof e.data.path !== 'string') return;
  let path: string = e.data.path, lang = S.defLang;
  const m = /^\/([a-z]{2,3})(\/.*|$)/.exec(path);
  if (m && S.langs.some((l: Any) => l.code === m[1] && l.code !== S.defLang)) { lang = m[1]; path = m[2] || '/'; }
  S.page = path; S.plang = lang;
  try { localStorage.setItem('admin-page', S.page); localStorage.setItem('admin-plang', lang); } catch {}
  syncSelect();
});
let PAGES: Any[] = [];
/* What the AI is told about the page open in the preview, so "this page / this post" is unambiguous. */
function openPageNote() {
  const path = S.page.split('#')[0] || '/', lang = curLang();
  const addr = (lang !== S.defLang ? '/' + lang : '') + (path === '/' && lang !== S.defLang ? '' : path);
  const p = PAGES.find((x) => x.url === path);
  const langName = (S.langs.find((l: Any) => l.code === lang) || {}).label || lang;
  if (!p) return `Open in the preview: ${addr}${lang !== S.defLang ? ` (${langName} version)` : ''}. When the owner says "this page", "here" or "this post", they mean this page.`;
  const main = p.paths?.[S.defLang], tr = p.paths?.[lang];
  return [
    `Open in the preview: "${p.label}" (${p.group}), address ${addr}${lang !== S.defLang ? `, ${langName} version` : ''}.`,
    main ? `Its content file: ${main}.` : '',
    lang !== S.defLang ? (tr ? `Its ${langName} translation file: ${tr}.` : `It has no ${langName} translation yet; the preview shows the main language there.`) : '',
    `When the owner says "this page", "this post", "this tour", "here" or similar, they mean exactly this item (in the language shown). Change only it unless they clearly ask for more.`,
  ].filter(Boolean).join(' ');
}
async function loadPages(): Promise<Any[]> {
  try { PAGES = await api('pages'); renderPageList(); syncSelect(); return PAGES; } catch { return []; }
}
/* Page picker: language, type filter, sort, search. Built to stay usable with hundreds of items. */
const PM = (() => { try { return JSON.parse(localStorage.getItem('admin-pm') || '{}'); } catch { return {}; } })() as { type?: string; sort?: string };
PM.type ??= 'all'; PM.sort ??= 'site';
const pmExpanded = new Set<string>();
const savePM = () => { try { localStorage.setItem('admin-pm', JSON.stringify(PM)); } catch {} };
const curLang = () => S.plang || S.defLang;
const labelIn = (p: Any, lang = curLang()) => (p.labels && p.labels[lang]) || p.label;
const fmtDate = (d: string) => { try { return new Date(d + 'T00:00:00').toLocaleDateString(uiLang, { day: 'numeric', month: 'short', year: 'numeric' }); } catch { return d; } };
function renderPageList() {
  const q = (($('#page-q') as HTMLInputElement).value || '').trim().toLowerCase();
  const lang = curLang(), cur = S.page.split('#')[0] || '/';
  // languages
  const langs = $('#pm-langs'); langs.replaceChildren();
  if (S.langs.length > 1) for (const l of S.langs) langs.append(h('button', { type: 'button', class: l.code === lang ? 'on' : '', title: l.label,
    onclick: (e: Event) => { e.stopPropagation(); S.plang = l.code; try { localStorage.setItem('admin-plang', l.code); } catch {} navigate(S.page); renderPageList(); } }, l.label));
  // types with counts
  const groups: { id: string; label: string; items: Any[] }[] = [];
  for (const p of PAGES) { let g = groups.find((x) => x.id === p.groupId); if (!g) groups.push(g = { id: p.groupId, label: p.group, items: [] }); g.items.push(p); }
  if (PM.type !== 'all' && !groups.some((g) => g.id === PM.type)) PM.type = 'all';
  const types = $('#pm-types'); types.replaceChildren();
  const chip = (id: string, label: string, n: number) => types.append(h('button', { type: 'button', class: PM.type === id ? 'on' : '', onclick: (e: Event) => { e.stopPropagation(); PM.type = id; savePM(); renderPageList(); } }, label, h('b', {}, String(n))));
  chip('all', L('All'), PAGES.length);
  if (groups.length > 1) for (const g of groups) chip(g.id, g.label, g.items.length);
  // sort
  const sort = $('#pm-sort') as HTMLSelectElement;
  const hasDates = PAGES.some((p) => p.date);
  const opts: [string, string][] = [['site', L('Site order')], ['az', L('A–Z')], ...(hasDates ? [['new', L('Newest first')], ['old', L('Oldest first')]] as [string, string][] : [])];
  if (!opts.some(([v]) => v === PM.sort)) PM.sort = 'site';
  sort.replaceChildren(...opts.map(([v, t]) => h('option', { value: v, selected: v === PM.sort }, t)));
  const order = (a: Any, b: Any) => PM.sort === 'az' ? labelIn(a, lang).localeCompare(labelIn(b, lang), lang)
    : PM.sort === 'new' ? (b.date || '').localeCompare(a.date || '') || a.order - b.order
    : PM.sort === 'old' ? ((a.date || '9') > (b.date || '9') ? 1 : (a.date || '9') < (b.date || '9') ? -1 : a.order - b.order)
    : a.order - b.order;
  const match = (p: Any) => !q || [labelIn(p, lang), p.label, p.url, p.group].join(' ').toLowerCase().includes(q);
  // list
  const list = $('#page-list'); list.replaceChildren();
  const LIMIT = PM.type === 'all' && !q ? 8 : 300;
  let shown = 0;
  for (const g of groups) {
    if (PM.type !== 'all' && g.id !== PM.type) continue;
    const hits = g.items.filter(match).sort(order);
    if (!hits.length) continue;
    list.append(h('div', { class: 'g' }, h('span', {}, g.label), h('span', {}, String(hits.length))));
    const lim = pmExpanded.has(g.id) ? Infinity : LIMIT;
    for (const p of hits.slice(0, lim)) {
      const missing = lang !== S.defLang && !(p.paths && p.paths[lang]);
      list.append(h('button', { type: 'button', class: 'it' + (p.url === cur ? ' on' : ''), 'data-url': p.url, title: p.url, onclick: () => { closeMenus(); navigate(p.url); } },
        h('span', { class: 'ck' }, p.url === cur ? CHECK() : null), h('span', { class: 't' }, labelIn(p, lang)),
        missing ? h('span', { class: 'nt' }, L('Not translated')) : null,
        p.date ? h('span', { class: 's' }, fmtDate(p.date)) : null));
      shown++;
    }
    if (hits.length > lim) list.append(h('button', { type: 'button', class: 'more', onclick: (e: Event) => { e.stopPropagation(); pmExpanded.add(g.id); renderPageList(); } }, L('Show all {n}', { n: hits.length })));
  }
  if (!shown) list.append(h('div', { class: 'none' }, L('No pages found')));
}
$('#pm-sort').addEventListener('change', (e) => { PM.sort = (e.target as HTMLSelectElement).value; savePM(); renderPageList(); });
$('#pm-sort').addEventListener('click', (e) => e.stopPropagation());
function syncSelect() {
  const path = S.page.split('#')[0] || '/';
  const p = PAGES.find((x) => x.url === path);
  const lang = curLang();
  $('#page-name').textContent = (p ? labelIn(p, lang) : path) + (lang !== S.defLang ? ' · ' + lang.toUpperCase() : '');
  $('#page-btn').dataset.url = path;
  $('#page-list').querySelectorAll('.it').forEach((b) => b.classList.toggle('on', (b as HTMLElement).dataset.url === path));
}
/** Opens the page menu under its button, moved left or right as needed so it stays on screen. */
function placePageMenu() {
  const menu = $('#page-menu') as HTMLElement, btn = $('#page-btn') as HTMLElement;
  const pick = (btn.parentElement as HTMLElement).getBoundingClientRect(), b = btn.getBoundingClientRect();
  const vw = document.documentElement.clientWidth, w = Math.min(menu.offsetWidth, vw - 16);
  const x = Math.max(8, Math.min(b.left, vw - w - 8));
  menu.style.left = `${x - pick.left}px`;
}
window.addEventListener('resize', () => { if (!$('#page-menu').classList.contains('hidden')) placePageMenu(); });

function closeMenus() { $('#page-menu').classList.add('hidden'); $('#more-menu').classList.add('hidden'); }
$('#page-btn').addEventListener('click', (e) => {
  e.stopPropagation(); const open = $('#page-menu').classList.contains('hidden'); closeMenus();
  if (open) { ($('#page-q') as HTMLInputElement).value = ''; renderPageList(); $('#page-menu').classList.remove('hidden'); placePageMenu(); ($('#page-q') as HTMLInputElement).focus(); }
});
$('#page-q').addEventListener('input', () => { pmExpanded.clear(); renderPageList(); });
$('#page-q').addEventListener('keydown', (e: KeyboardEvent) => {
  const items = [...$('#page-list').querySelectorAll<HTMLButtonElement>('.it')];
  let i = items.findIndex((b) => b.classList.contains('act'));
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault(); items[i]?.classList.remove('act');
    i = e.key === 'ArrowDown' ? Math.min(items.length - 1, i + 1) : Math.max(0, i - 1);
    items[i]?.classList.add('act'); items[i]?.scrollIntoView({ block: 'nearest' });
  } else if (e.key === 'Enter') { (items[i] || items[0])?.click(); }
});
$('#page-menu').addEventListener('click', (e) => e.stopPropagation());
$('#more-btn').addEventListener('click', (e) => { e.stopPropagation(); const open = $('#more-menu').classList.contains('hidden'); closeMenus(); if (open) $('#more-menu').classList.remove('hidden'); });
document.addEventListener('click', (e) => { if (!(e.target as HTMLElement).closest('.menu')) closeMenus(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenus(); });

$('#reload-btn').addEventListener('click', () => navigate(S.page, true));
/* Open the draft in a full browser tab: the built preview when design changes are built, else the instant preview. */
$('#preview-btn').addEventListener('click', () => {
  const lp = S.plang && S.plang !== S.defLang ? '/' + S.plang + (S.page === '/' ? '' : S.page) : S.page;
  const built = S.build.needed && S.build.state === 'success' && S.build.previewUrl;
  window.open(built ? S.build.previewUrl.replace(/\/$/, '') + lp : previewBase() + (lp === '/' ? '' : lp), '_blank', 'noopener');
});
$('#dev-desktop').addEventListener('click', () => { $('#frame-wrap').classList.remove('mobile'); $('#dev-desktop').classList.add('on'); $('#dev-mobile').classList.remove('on'); });
$('#dev-mobile').addEventListener('click', () => { $('#frame-wrap').classList.add('mobile'); $('#dev-mobile').classList.add('on'); $('#dev-desktop').classList.remove('on'); });
const showTab = (preview: boolean) => { document.body.classList.toggle('show-preview', preview); $('#tab-preview').classList.toggle('on', preview); $('#tab-chat').classList.toggle('on', !preview); };
$('#tab-chat').addEventListener('click', () => showTab(false));
$('#tab-preview').addEventListener('click', () => showTab(true));

/* ---------- draft status / publish ---------- */
function renderStatus(st: Any) {
  if (st) S.status = st;
  st = S.status; if (!st) return;
  const n = st.files.length, has = st.hasDraft && n > 0;
  const chip = $('#draft-chip');
  $('#draft-text').textContent = has ? L('Not published yet') : L('All changes live');
  chip.classList.toggle('draft', has);
  const badge = $('#pub-count'); badge.textContent = String(n); badge.classList.toggle('hidden', !has);
  $('#publish-btn').setAttribute('aria-label', has ? L('Publish') + ' (' + L('{n} unpublished changes', { n }) + ')' : L('Publish'));
  const blocked = st.needsBuild && S.build.state !== 'success';
  ($('#publish-btn') as HTMLButtonElement).disabled = !has || S.busy || blocked;
  $('#publish-btn').title = blocked ? L('Waiting for the design changes to build successfully') : '';
  ($('#discard-btn') as HTMLButtonElement).disabled = !st.hasDraft;
}
function confirmDlg(title: string, body: Any[], okText: string, action: () => Promise<void>, danger = false) {
  const d = $('#dlg') as HTMLDialogElement;
  const ok = h('button', { class: danger ? 'btn d' : 'btn p', type: 'button', onclick: async () => {
    (ok as Any).disabled = true;
    try { await action(); d.close(); } catch (e: Any) { toast(e.message, true); (ok as Any).disabled = false; }
  } }, okText);
  d.replaceChildren(h('h2', {}, title), ...body, h('div', { class: 'acts' }, h('button', { class: 'btn', type: 'button', onclick: () => d.close() }, L('Cancel')), ok));
  d.showModal();
}
$('#publish-btn').addEventListener('click', () => {
  const n = S.status.files.length;
  confirmDlg(L('Publish changes?'), [h('p', {}, L('Changed files: {n}. They will go live on your website in about 1–2 minutes.', { n }))], L('Publish'), async () => {
    await api('publish', { method: 'POST' });
    renderStatus(await api('status')); await refreshBuild(); logEvent('Published'); toast(L('Published. Your site updates in 1–2 minutes.'));
  });
});
$('#discard-btn').addEventListener('click', () => (closeMenus(), confirmDlg(L('Discard all unpublished changes?'), [h('p', {}, L('The preview goes back to what is live now. The live site is not affected.'))], L('Discard'), async () => {
  await api('discard', { method: 'POST' });
  renderStatus(await api('status')); await refreshBuild(); logEvent('Draft discarded'); navigate(S.page, true); loadPages(); toast(L('Draft discarded.'));
}, true)));

/* ---------- account ---------- */
$('#account-btn').addEventListener('click', () => {
  const d = $('#dlg') as HTMLDialogElement;
  const pw = h('form', { class: 'card', onsubmit: async (e: Event) => {
    e.preventDefault(); const f = e.target as Any;
    try { await api('password', { method: 'POST', body: { current: f.cur.value, next: f.nxt.value } }); toast(L('Password changed.')); d.close(); } catch (x: Any) { toast(x.message, true); }
  } }, h('b', {}, L('Change my password')),
    h('label', { class: 'f' }, L('Current password'), h('input', { class: 'i', name: 'cur', type: 'password', required: true, autocomplete: 'current-password' })),
    h('label', { class: 'f' }, L('New password (10+ characters)'), h('input', { class: 'i', name: 'nxt', type: 'password', required: true, minLength: 10, autocomplete: 'new-password' })),
    h('div', {}, h('button', { class: 'btn p', type: 'submit' }, L('Change password'))));
  const langSel = h('select', { class: 'i', onchange: (e: Any) => { uiLang = e.target.value; try { localStorage.setItem('admin-ui-lang', uiLang); } catch {} applyUi(); renderStatus(null); renderBuild(); renderChat(); d.close(); } },
    UI_LANGS.map((l) => h('option', { value: l.code, selected: l.code === uiLang }, l.label))) as HTMLSelectElement;
  const themeSel = h('select', { class: 'i', onchange: (e: Any) => setTheme(e.target.value) },
    [['system', L('Same as device')], ['light', L('Light')], ['dark', L('Dark')]].map(([v, t]) => h('option', { value: v, selected: v === themePref }, t)));
  const prefs = h('div', { class: 'card' }, h('b', {}, L('Settings')),
    h('label', { class: 'f' }, L('Interface language'), langSel),
    h('label', { class: 'f' }, L('Theme'), themeSel));
  const kids: Any[] = [h('h2', {}, L('Signed in as {user}', { user: S.me.user.user })), h('div', { class: 'muted' }, L('Site owner')), prefs, pw];
  kids.push(h('div', { class: 'acts' }, h('button', { class: 'btn d', type: 'button', onclick: async () => { await api('logout', { method: 'POST' }); location.reload(); } }, L('Log out')), h('button', { class: 'btn', type: 'button', onclick: () => d.close() }, L('Close'))));
  d.replaceChildren(...kids); d.showModal();
});

/* ---------- chat ---------- */
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' } as Any)[c]);
function md(text: string) {
  // Small, safe Markdown: paragraphs, "- " lists, **bold**, `code`.
  const out: string[] = []; let list = false;
  for (const raw of text.split('\n')) {
    const line = esc(raw).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, '<code>$1</code>');
    const li = /^\s*(?:[-*•]|\d+\.)\s+(.*)$/.exec(line);
    if (li) { if (!list) { out.push('<ul>'); list = true; } out.push(`<li>${li[1]}</li>`); continue; }
    if (list) { out.push('</ul>'); list = false; }
    if (line.trim()) out.push(`<p>${line.replace(/^#+\s*/, '')}</p>`);
  }
  if (list) out.push('</ul>');
  const div = document.createElement('div'); div.innerHTML = out.join(''); return div;
}
const ACTION: Record<string, string> = { edited: 'Updated {x}', created: 'Added {x}', deleted: 'Deleted {x}' };
function lastUndoable() {
  // Only the most recent set of changes can be undone, and not after Publish or Discard.
  for (let i = S.history.length - 1; i >= 0; i--) {
    const e = S.history[i];
    if (e.role === 'event') { if (e.kind === 'undo') continue; return -1; }
    if (e.role === 'assistant' && e.changes?.length) return e.undone ? -1 : i;
  }
  return -1;
}
const CHECK = () => { const d = document.createElement('span'); d.className = 'ok-ic'; d.innerHTML = '<svg class="ic" viewBox="0 0 24 24"><path d="m5 12 5 5 9-10"/></svg>'; return d; };
const ICO = (path: string, cls = '') => { const d = document.createElement('span'); d.className = cls; d.style.display = 'inline-flex'; d.innerHTML = `<svg class="ic" viewBox="0 0 24 24">${path}</svg>`; return d; };
function changesBox(e: Any, i: number, open: boolean) {
  const canUndo = i === lastUndoable() && !S.busy && e.before !== undefined;
  const box = h('details', { class: 'changes' + (e.undone ? ' undone' : ''), 'data-undone': L('Undone') },
    h('summary', { class: 'hd' }, CHECK(), h('span', {}, L('Changes saved to draft: {n}', { n: e.changes.length })), h('span', { class: 'grow' }),
      canUndo ? h('button', { class: 'btn s', type: 'button', onclick: (ev: Event) => { ev.preventDefault(); ev.stopPropagation(); undo(i); } }, L('Undo')) : null,
      ICO('<path d="m6 9 6 6 6-6"/>', 'chev')),
    e.changes.map((c: Any) => h('a', { href: c.url || '#', title: c.url ? L('Show this page') : '', onclick: (ev: Event) => { ev.preventDefault(); if (c.url) { navigate(c.url); showTab(true); } } },
      CHECK(), h('span', { class: 'lb' }, L(ACTION[c.action] || '{x}', { x: c.label })), c.url ? ICO('<path d="m9 6 6 6-6 6"/>', 'go') : null)));
  if (open) box.setAttribute('open', '');
  return box;
}
function renderChat() {
  const box = $('#msgs'); box.replaceChildren();
  if (!S.history.length) {
    box.append(h('div', { class: 'welcome' }, h('h2', {}, L('Hi {user}, what would you like to change?', { user: S.me.user.user })),
      h('div', {}, L('Write in any language. You can attach photos or a PDF.')),
      h('div', { class: 'sugg' }, [
        'Change the price of the Samarkand Weekend tour to $420',
        'Translate the home page into Russian',
        'Improve the Google title and description of the home page',
        'Update our working hours to 9:00–21:00',
      ].map((t) => L(t)).map((t) => h('button', { type: 'button', onclick: () => { prompt.value = t; prompt.focus(); autosize(); } }, t)))));
  }
  let lastWithChanges = -1; S.history.forEach((e: Any, i: number) => { if (e.role === 'assistant' && e.changes?.length) lastWithChanges = i; });
  S.history.forEach((e: Any, i: number) => {
    if (e.role === 'user') box.append(h('div', { class: 'm user' }, e.text, e.attachments?.length ? h('div', { class: 'att' }, e.attachments.map((a: string) => h('span', {}, a))) : null));
    else if (e.role === 'event') box.append(h('div', { class: 'm event' }, h('span', {}, L(e.text))));
    else box.append(h('div', { class: 'm ai' }, md(e.text || ''), e.changes?.length ? changesBox(e, i, i === lastWithChanges) : null));
  });
  box.scrollTop = box.scrollHeight;
}
function logEvent(text: string, kind = 'status') {
  const e = { role: 'event', kind, text };
  S.history.push(e); renderChat();
  api('ai/history', { method: 'POST', body: { entries: [e] } }).catch(() => {});
}
function undo(i: number) {
  const e = S.history[i];
  confirmDlg(L('Undo these changes?'), [h('p', {}, L('The draft goes back to how it was before this request.'))], L('Undo'), async () => {
    const r = await api('ai/undo', { method: 'POST', body: { sha: e.before } });
    e.undone = true; renderStatus(r.status); await refreshBuild();
    api('ai/history', { method: 'POST', body: { entries: [{ role: 'event', kind: 'mark-undone', index: i }] } }).catch(() => {});
    logEvent('Changes undone', 'undo');
    const pages = await loadPages();
    navigate(S.page === '/' || pages.some((p: Any) => p.url === S.page.split('#')[0]) ? S.page : '/', true);
  });
}

/* ---------- attachments ---------- */
$('#attach-btn').addEventListener('click', () => ($('#file-in') as HTMLInputElement).click());
$('#file-in').addEventListener('change', async (e: Any) => {
  for (const f of [...e.target.files] as File[]) {
    try { S.atts.push(await readAttachment(f)); } catch (x: Any) { toast(x.message, true); }
  }
  e.target.value = ''; renderAtts();
});
function renderAtts() {
  $('#atts').replaceChildren(...S.atts.map((a: Any, i: number) => h('div', { class: 'a' }, a.kind === 'image' ? h('img', { src: a.preview, alt: '' }) : h('span', {}, 'PDF'), a.name,
    h('button', { type: 'button', title: 'Remove', onclick: () => { S.atts.splice(i, 1); renderAtts(); } }, '✕'))));
}
const readUrl = (blob: Blob) => new Promise<string>((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result)); r.onerror = rej; r.readAsDataURL(blob); });
async function readAttachment(f: File) {
  if (f.type === 'application/pdf') {
    if (f.size > 8 * 1024 * 1024) throw new Error(L('{name} is over 8 MB', { name: f.name }));
    return { kind: 'pdf', name: f.name, data: (await readUrl(f)).split(',')[1] };
  }
  if (!f.type.startsWith('image/')) throw new Error(L('{name}: only photos and PDFs can be attached', { name: f.name }));
  // A 2000px WebP for the site, and a 1200px copy for the AI to look at.
  const bmp = await createImageBitmap(f);
  const size = async (max: number, q: number) => {
    const s = Math.min(1, max / Math.max(bmp.width, bmp.height));
    const c = document.createElement('canvas'); c.width = Math.round(bmp.width * s); c.height = Math.round(bmp.height * s);
    c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height);
    return readUrl(await new Promise<Blob>((res) => c.toBlob((b) => res(b!), 'image/webp', q)));
  };
  const full = await size(2000, 0.82), small = await size(1200, 0.75);
  return { kind: 'image', name: f.name.replace(/\.[^.]+$/, '') + '.webp', data: full.split(',')[1], ai: small.split(',')[1], preview: small };
}

/* ---------- sending a prompt ---------- */
const prompt = $('#prompt') as HTMLTextAreaElement;
function autosize() { prompt.style.height = 'auto'; prompt.style.height = Math.min(260, Math.max(84, prompt.scrollHeight)) + 'px'; }
prompt.addEventListener('input', autosize);
prompt.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); ($('#composer') as HTMLFormElement).requestSubmit(); } });
$('#composer').addEventListener('submit', (e) => { e.preventDefault(); send(); });
function setBusy(b: boolean) {
  S.busy = b; ($('#send-btn') as Any).disabled = b; ($('#attach-btn') as Any).disabled = b; prompt.disabled = b;
  renderStatus(null);
}

async function send() {
  const text = prompt.value.trim();
  if (S.busy || (!text && !S.atts.length)) return;
  const atts = S.atts; S.atts = []; renderAtts(); prompt.value = ''; autosize();
  const earlier = S.history.filter((e: Any) => e.role !== 'event').slice(-6);
  const userEntry = { role: 'user', text: text || L('(see attachments)'), attachments: atts.map((a: Any) => a.name) };
  S.history.push(userEntry); renderChat(); setBusy(true);
  const live = h('div', { class: 'm ai' }, h('div', { class: 'working' }, h('span', { class: 'dot' }), h('span', {}, L('Working…'))), h('div', { class: 'notes' }));
  $('#msgs').append(live); $('#msgs').scrollTop = 1e9;
  // Activity lines come from the server in English: translate their fixed start.
  const NOTE = [/^(Reading) (.*)$/, /^(Updated) (.*)$/, /^(Created) (.*)$/, /^(Deleted) (.*)$/, /^(Searching for) (.*)$/, /^(Uploading) (.*)$/];
  const note = (t: string) => {
    let out = L(t);
    for (const r of NOTE) { const m = r.exec(t); if (m) { out = m[1] === 'Uploading' ? L('Uploading {name}', { name: m[2] }) : L(`${m[1]} {x}`, { x: m[2] }); break; } }
    live.querySelector('.notes')!.append(h('div', {}, out)); $('#msgs').scrollTop = 1e9;
  };

  const entry: Any = { role: 'assistant', text: '', changes: [] };
  try {
    const blocks: Any[] = [], uploaded: string[] = [];
    for (const a of atts) {
      if (a.kind === 'image') {
        note(`Uploading ${a.name}`);
        const r = await api('upload', { method: 'POST', body: { name: a.name, data: a.data } });
        uploaded.push(`- ${a.name} is saved at ${r.url}`); renderStatus(r.status);
        blocks.push({ type: 'image', source: { type: 'base64', media_type: 'image/webp', data: a.ai } });
      } else blocks.push({ type: 'document', source: { type: 'base64', media_type: 'application/pdf', data: a.data }, title: a.name });
    }
    const recent = earlier.map((e: Any) => `${e.role === 'user' ? 'Owner' : 'You'}: ${String(e.text).slice(0, 600)}`).join('\n');
    const intro = [
      recent ? `Earlier in this chat:\n${recent}\n` : '',
      uploaded.length ? `Attached photos (already uploaded):\n${uploaded.join('\n')}\n` : '',
      openPageNote(),
      `Request: ${text || 'Please use the attached files.'}`,
    ].filter(Boolean).join('\n');
    const messages: Any[] = [{ role: 'user', content: [...blocks, { type: 'text', text: intro }] }];
    const max = S.me.maxSteps || 14;
    let used = 0;
    for (let stepNo = 0; stepNo < max; stepNo++) {
      const r = await api('ai/step', { method: 'POST', body: { messages, page: S.page, first: stepNo === 0 } });
      if (stepNo === 0) entry.before = r.before ?? null;
      r.notes.forEach(note);
      for (const b of r.content) if (b.type === 'text' && b.text.trim()) entry.text = b.text;
      entry.changes.push(...r.changes);
      if (r.status) renderStatus(r.status);
      if (r.showPage) navigate(r.showPage);
      else if (r.changes.length) navigate(S.page, true);
      if (r.done) break;
      used += (r.usage?.input || 0) + (r.usage?.output || 0);
      if (S.me.maxTokens && used > S.me.maxTokens) {
        entry.text = (entry.text ? entry.text + '\n\n' : '') + L('I stopped here because this request was getting too large and expensive. Check the preview, then ask for the rest in a smaller, more specific request.');
        break;
      }
      messages.push({ role: 'assistant', content: r.content }, { role: 'user', content: r.toolResults });
      if (stepNo === max - 1) entry.text = (entry.text ? entry.text + '\n\n' : '') + L('I stopped because this request needed too many steps. Check the preview and tell me what is still missing.');
    }
    if (!entry.text) entry.text = entry.changes.length ? L('Done.') : L('I did not change anything.');
  } catch (e: Any) {
    entry.text = L('Sorry, something went wrong: {msg}', { msg: e.message });
  }
  const seen = new Map<string, Any>();
  for (const c of entry.changes) seen.set(c.path, seen.get(c.path)?.action === 'created' && c.action !== 'deleted' ? { ...c, action: 'created' } : c);
  entry.changes = [...seen.values()];
  live.remove(); S.history.push(entry); setBusy(false); renderChat();
  api('ai/history', { method: 'POST', body: { entries: [userEntry, entry] } }).catch(() => {});
  if (entry.changes.length) loadPages();
  if (entry.changes.some((c: Any) => c.build)) { S.build = { ...S.build, needed: true, state: 'queued' }; renderBuild(); setTimeout(refreshBuild, 6000); }
}

/* ---------- design/code builds ---------- */
async function refreshBuild() {
  clearTimeout(buildTimer);
  const was = S.build.state;
  try { S.build = await api('build'); } catch { return; }
  renderBuild(); renderStatus(null);
  if (S.build.needed && (S.build.state === 'queued' || S.build.state === 'running' || S.build.state === 'none')) {
    S.buildWaitSince ??= Date.now();
    buildTimer = setTimeout(refreshBuild, 8000);
  } else S.buildWaitSince = null;
  if (was !== 'success' && S.build.state === 'success') navigate(S.page);
  if (was === 'success' && S.build.state !== 'success') navigate(S.page);
}
function renderBuild() {
  const bar = $('#build-bar'); const b = S.build;
  bar.className = ''; bar.replaceChildren();
  if (!b.needed) { bar.classList.add('hidden'); return; }
  if (b.state === 'success') {
    bar.classList.add('ok');
    bar.append(h('span', { class: 'grow' }, b.previewUrl ? L('Design changes are built. The preview shows the full draft.') : L('Design changes built successfully. (The preview shows content only until the preview address is set up.)')));
  } else if (b.state === 'failure') {
    bar.classList.add('bad');
    const details = h('pre', { class: 'hidden' }, b.errors || L('No details available.'));
    bar.append(h('div', { class: 'grow' }, h('b', {}, L('The design changes did not build.') + ' '), L('The live site is fine; Publish is blocked until this is fixed.'), details),
      h('button', { class: 'btn s', type: 'button', onclick: () => details.classList.toggle('hidden') }, L('Details')),
      h('button', { class: 'btn s p', type: 'button', disabled: S.busy, onclick: () => {
        prompt.value = 'The automatic build of the draft failed. Please find the cause and fix it, without changing anything else. Build log:\n' + (b.errors || '(no log)');
        send();
      } }, L('Ask AI to fix')));
  } else if (b.state === 'unavailable') {
    bar.classList.add('bad');
    bar.append(h('span', { class: 'grow' }, L('This draft has design changes, but their build status cannot be read (the GitHub token needs "Actions: Read-only"). Publish is blocked. Ask your developer, or undo the design change.')));
  } else if (b.state === 'none' && S.buildWaitSince && Date.now() - S.buildWaitSince > 4 * 60_000) {
    bar.classList.add('bad');
    bar.append(h('span', { class: 'grow' }, L('The build of the design changes has not started after several minutes. Ask your developer to check GitHub Actions, or undo the design change.')));
  } else {
    bar.append(h('span', { class: 'dot' }), h('span', { class: 'grow' }, b.stylesOnly
      ? L('Style changes are already shown in the preview. Checking the build before Publish (about 30 seconds).')
      : L('Building the design changes (about 1–2 minutes). Meanwhile the preview shows content changes only.')));
  }
}

boot();
