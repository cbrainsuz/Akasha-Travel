// Localized content: the English data with a language's translated text laid over it.
// Every language has a complete pack; the English fallback only matters while adding a new language.
import type { Lang } from '../../i18n/config';
import { TOURS, type Tour } from '../tours';
import { POSTS, COMMENTS, type Post } from '../posts';
import { DESTINATIONS, FAQ, type Destination } from '../site';
import { PAGES, type PagesText } from '../pages';
import type { ContentPack } from './types';
import fr from './fr';
import ru from './ru';
import it from './it';
import es from './es';
import zh from './zh';

const PACKS: Partial<Record<Lang, ContentPack>> = { fr, ru, it, es, zh };

export interface Content {
  tours: Tour[];
  toursBySlug: Record<string, Tour>;
  posts: Post[];
  postsBySlug: Record<string, Post>;
  destinations: Destination[];
  faq: { q: string; a: string }[];
  comments: typeof COMMENTS;
  pages: PagesText;
}

/** Fail the build if a pack is incomplete or its lists don't line up with the English data. */
function validate(lang: string, p: ContentPack) {
  const err = (m: string) => { throw new Error(`[i18n:${lang}] ${m}`); };
  for (const t of TOURS) {
    const o = p.tours[t.slug];
    if (!o) err(`missing tour "${t.slug}"`);
    if (o.itinerary.length !== t.itinerary.length) err(`tour "${t.slug}": ${o.itinerary.length} itinerary stops, expected ${t.itinerary.length}`);
  }
  for (const post of POSTS) {
    const o = p.posts[post.slug];
    if (!o) err(`missing post "${post.slug}"`);
    if (o.sections.length !== post.sections.length) err(`post "${post.slug}": ${o.sections.length} sections, expected ${post.sections.length}`);
  }
  for (const d of DESTINATIONS) if (!p.destinations[d.key]) err(`missing destination "${d.key}"`);
  if (p.faq.length !== FAQ.length) err('FAQ length mismatch');
  if (p.comments.length !== COMMENTS.length) err('comments length mismatch');
  const sameLen = (path: string, a: unknown[], b: unknown[]) => a.length !== b.length && err(`pages.${path}: ${b.length} items, expected ${a.length}`);
  const [e, x] = [PAGES, p.pages];
  sameLen('home.searchDests', e.home.searchDests, x.home.searchDests);
  sameLen('home.feats', e.home.feats, x.home.feats);
  sameLen('home.steps', e.home.steps, x.home.steps);
  sameLen('home.stats', e.home.stats, x.home.stats);
  sameLen('home.testimonials', e.home.testimonials, x.home.testimonials);
  sameLen('home.sideBlogTitles', e.home.sideBlogTitles, x.home.sideBlogTitles);
  sameLen('about.intro', e.about.intro, x.about.intro);
  sameLen('about.services', e.about.services, x.about.services);
  sameLen('about.roles', e.about.roles, x.about.roles);
  sameLen('uzbekistan.cities', e.uzbekistan.cities, x.uzbekistan.cities);
}

function build(p?: ContentPack): Content {
  const tours = TOURS.map((t) => {
    const o = p?.tours[t.slug];
    if (!o) return t;
    const { itinerary, ...text } = o;
    return { ...t, ...text, itinerary: t.itinerary.map((s, i) => ({ ...s, ...itinerary[i] })) };
  });
  const posts = POSTS.map((post) => {
    const o = p?.posts[post.slug];
    if (!o) return post;
    const { sections, ...text } = o;
    return { ...post, ...text, sections: post.sections.map((s, i) => ({ ...s, ...sections[i] })) };
  });
  return {
    tours,
    toursBySlug: Object.fromEntries(tours.map((t) => [t.slug, t])),
    posts,
    postsBySlug: Object.fromEntries(posts.map((x) => [x.slug, x])),
    destinations: DESTINATIONS.map((d) => ({ ...d, name: p?.destinations[d.key] ?? d.name })),
    faq: p?.faq ?? FAQ,
    comments: COMMENTS.map((c, i) => ({ ...c, text: p?.comments[i] ?? c.text })),
    pages: p?.pages ?? PAGES,
  };
}

const cache = new Map<Lang, Content>();
export function getContent(lang: Lang): Content {
  if (!cache.has(lang)) {
    const pack = PACKS[lang];
    if (pack) validate(lang, pack);
    cache.set(lang, build(pack));
  }
  return cache.get(lang)!;
}
