/* Site languages, for the admin. Self-contained on purpose (only reads src/data/languages.json):
   the admin Worker is built from src/lib/ and must not import site code the AI can change.
   The main language lives at /page; the others at /<code>/page (home: /<code>/). */
import config from '../data/languages.json';

export const LANGS = config.languages;
export const DEFAULT_LANG = config.default;
export const OTHER_LANGS = LANGS.map((l) => l.code).filter((c) => c !== DEFAULT_LANG);
export const isLang = (c: string) => LANGS.some((l) => l.code === c);

/** "/fr/tours" -> { lang: "fr", path: "/tours" } */
export function splitLang(path: string) {
  const m = /^\/([a-z]{2,3}(?:-[A-Za-z]+)?)(\/.*|$)/.exec(path);
  if (m && OTHER_LANGS.includes(m[1])) return { lang: m[1], path: m[2] || '/' };
  return { lang: DEFAULT_LANG, path: path || '/' };
}

/** ("/tours", "fr") -> "/fr/tours"; ("/", "fr") -> "/fr/" */
export const localize = (path: string, lang: string) =>
  lang === DEFAULT_LANG || !path.startsWith('/') ? path : path === '/' ? `/${lang}/` : `/${lang}${path}`;
