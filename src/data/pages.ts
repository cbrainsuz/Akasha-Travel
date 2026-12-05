// Shape of the page texts. The texts: src/content/pages/<page>.json (translations: pages/<lang>/<page>.json).
// Strings rendered with set:html may contain <br>.
import type home from '../content/pages/home.json';
import type about from '../content/pages/about.json';
import type contact from '../content/pages/contact.json';
import type uzbekistan from '../content/pages/uzbekistan.json';
export interface PagesText { home: typeof home; about: typeof about; contact: typeof contact; uzbekistan: typeof uzbekistan }
