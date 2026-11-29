// Shape of a translation pack. Only text is translated: slugs, images, prices, regions,
// categories and months always come from the English data files.
import type { PagesText } from '../pages';

export interface TourText {
  title: string; location: string; duration: string; group: string; teaser: string; overview: string;
  /** one entry per itinerary stop, same order as English ("Day N" labels come from ui.ts) */
  itinerary: { title: string; text: string }[];
  included: string[]; not_included: string[];
}
export interface PostText {
  title: string; excerpt: string; intro: string;
  /** one entry per section, same order as English */
  sections: { heading: string; paragraphs: string[] }[];
  quote: string; outro: string;
}
export interface ContentPack {
  tours: Record<string, TourText>;
  posts: Record<string, PostText>;
  /** destination key -> name */
  destinations: Record<string, string>;
  faq: { q: string; a: string }[];
  /** blog comment texts, same order as English */
  comments: string[];
  pages: PagesText;
}
