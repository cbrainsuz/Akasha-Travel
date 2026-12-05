// Tour shape. The tours themselves: src/content/tours/<slug>.json (translations: tours/<lang>/<slug>.json).
export interface ItineraryStop { time: string; title: string; text: string; img: string; images?: string[] }
export interface Tour {
  slug: string; title: string; location: string; region: string; category: string; months: string[];
  price: number; duration: string; group: string; img: string; hero: string; teaser: string; overview: string;
  gallery: string[]; itinerary: ItineraryStop[]; included: string[]; not_included: string[];
}

export const ALL_MONTHS = [
  "jan",
  "feb",
  "mar",
  "apr",
  "may",
  "jun",
  "jul",
  "aug",
  "sep",
  "oct",
  "nov",
  "dec"
];
