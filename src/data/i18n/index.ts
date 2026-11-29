// Localized content: the English data with a language's translated text laid over it.
// Anything a pack doesn't translate falls back to English.
import type { Lang } from '../../i18n/config';
import { TOURS, type Tour } from '../tours';
import { POSTS, COMMENTS, type Post } from '../posts';
import { DESTINATIONS, FAQ, type Destination } from '../site';
import { PAGES, type PagesText } from '../pages';
import type { ContentPack } from './types';

const PACKS: Partial<Record<Lang, ContentPack>> = {};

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
  if (!cache.has(lang)) cache.set(lang, build(PACKS[lang]));
  return cache.get(lang)!;
}
