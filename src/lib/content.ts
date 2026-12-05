/* Site content: the JSON files in src/content/, with each language's translation laid over English.
     src/content/tours/<slug>.json        a tour (English)        tours/<lang>/<slug>.json   its translated text
     src/content/blog/<slug>.json         a blog post             blog/<lang>/<slug>.json
     src/content/pages/<page>.json        home/about/contact/uzbekistan page texts   pages/<lang>/<page>.json
     src/content/settings/site.json       destinations, FAQ, blog lists and comments settings/<lang>/site.json
   Translations hold text only; slugs, images, prices, regions, categories and months come from English.

   On the built site these are the files as built. In the admin preview the middleware hands in the
   draft's files (useDraft), so the same templates show unpublished changes. */
import type { Lang } from '../i18n/config';
import { DEFAULT_LANG } from '../i18n/config';
import type { Tour } from '../data/tours';
import type { Post, Comment } from '../data/posts';
import type { Destination } from '../data/site';
import type { PagesText } from '../data/pages';

const BUILT = Object.fromEntries(
  Object.entries(import.meta.glob('../content/**/*.json', { eager: true, import: 'default' })).map(([k, v]) => [k.replace('../content/', 'src/content/'), v]),
) as Record<string, any>;

let source = { key: 'built', files: BUILT };
const cache = new Map<string, Content>();

/** Admin preview: use the draft's content files (path -> JSON text). `key` identifies the draft version. */
export function useDraft(key: string, texts: Record<string, string>) {
  if (source.key === key) return;
  const files: Record<string, any> = {};
  for (const [path, text] of Object.entries(texts)) if (path.startsWith('src/content/') && path.endsWith('.json')) files[path] = JSON.parse(text);
  source = { key, files };
  cache.clear();
}

export interface Content {
  tours: Tour[];
  toursBySlug: Record<string, Tour>;
  posts: Post[];
  postsBySlug: Record<string, Post>;
  destinations: Destination[];
  faq: { q: string; a: string }[];
  comments: Comment[];
  /** blog sidebar "Popular" and /blog "Recent" lists (slugs), and the blog categories */
  popular: string[];
  recent: string[];
  categories: string[];
  pages: PagesText;
  /** company details used for search engines (structured data) and sharing */
  company: Record<string, string>;
}

const isObj = (v: unknown): v is Record<string, any> => !!v && typeof v === 'object' && !Array.isArray(v);
/** Translation over English: objects merge key by key, anything else (text, lists) is replaced. */
function overlay<T>(base: T, tr: unknown): T {
  if (tr === undefined || tr === null) return base;
  if (!isObj(base) || !isObj(tr)) return tr as T;
  const out: Record<string, any> = { ...base };
  for (const [k, v] of Object.entries(tr)) out[k] = overlay(out[k], v);
  return out as T;
}

/** Items of a folder (no subfolders), sorted by their "order", with the file name as slug. */
function items(files: Record<string, any>, folder: string) {
  const prefix = `src/content/${folder}/`;
  return Object.entries(files)
    .filter(([p]) => p.startsWith(prefix) && !p.slice(prefix.length).includes('/'))
    .map(([p, v]) => ({ slug: p.slice(prefix.length, -5), ...v }))
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0) || a.slug.localeCompare(b.slug));
}

/** Fail loudly if a translation's lists don't line up with English (they are matched by position). */
function check(lang: string, files: Record<string, any>, tours: Tour[], posts: Post[]) {
  const err = (m: string) => { throw new Error(`[content:${lang}] ${m}`); };
  for (const t of tours) {
    const o = files[`src/content/tours/${lang}/${t.slug}.json`];
    if (o?.itinerary && o.itinerary.length !== t.itinerary.length) err(`tour "${t.slug}": ${o.itinerary.length} itinerary stops, expected ${t.itinerary.length}`);
  }
  for (const p of posts) {
    const o = files[`src/content/blog/${lang}/${p.slug}.json`];
    if (o?.sections && o.sections.length !== p.sections.length) err(`post "${p.slug}": ${o.sections.length} sections, expected ${p.sections.length}`);
  }
}

function build(lang: Lang): Content {
  const f = source.files;
  const tr = (path: string) => (lang === DEFAULT_LANG ? undefined : f[path]);
  const site = f['src/content/settings/site.json'];
  if (!site) throw new Error('Missing src/content/settings/site.json');
  const siteTr = tr(`src/content/settings/${lang}/site.json`) || {};
  const enTours = items(f, 'tours') as Tour[];
  const enPosts = items(f, 'blog') as Post[];
  if (lang !== DEFAULT_LANG) check(lang, f, enTours, enPosts);

  const tours = enTours.map((t) => {
    const o = tr(`src/content/tours/${lang}/${t.slug}.json`);
    if (!o) return t;
    const { itinerary, ...text } = o;
    return { ...t, ...text, itinerary: t.itinerary.map((s, i) => ({ ...s, ...(itinerary?.[i] || {}) })) };
  });
  const posts = enPosts.map((p) => {
    const o = tr(`src/content/blog/${lang}/${p.slug}.json`);
    if (!o) return p;
    const { sections, ...text } = o;
    return { ...p, ...text, sections: p.sections.map((s, i) => ({ ...s, ...(sections?.[i] || {}) })) };
  });
  const page = (name: keyof PagesText) => {
    const en = f[`src/content/pages/${name}.json`];
    if (!en) throw new Error(`Missing src/content/pages/${name}.json`);
    return overlay(en, tr(`src/content/pages/${lang}/${name}.json`));
  };
  const comments = (site.blog?.comments || []) as Comment[];
  return {
    tours,
    toursBySlug: Object.fromEntries(tours.map((t) => [t.slug, t])),
    posts,
    postsBySlug: Object.fromEntries(posts.map((p) => [p.slug, p])),
    destinations: (site.destinations as Destination[]).map((d) => ({ ...d, name: siteTr.destinations?.[d.key] ?? d.name })),
    faq: siteTr.faq ?? site.faq,
    comments: comments.map((c, i) => ({ ...c, text: siteTr.blog?.comments?.[i] ?? c.text })),
    popular: site.blog?.popular || [],
    recent: site.blog?.recent || [],
    categories: site.blog?.categories || [],
    pages: { home: page('home'), about: page('about'), contact: page('contact'), uzbekistan: page('uzbekistan') },
    company: site.company || {},
  };
}

export function getContent(lang: Lang): Content {
  const key = `${source.key}:${lang}`;
  if (!cache.has(key)) cache.set(key, build(lang));
  return cache.get(key)!;
}
