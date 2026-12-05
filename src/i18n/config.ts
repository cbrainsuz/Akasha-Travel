// Languages, URL helpers and per-language formatting. The list of languages: src/data/languages.json.
import languages from '../data/languages.json';

export const LOCALES = languages.languages.map((l) => l.code);
export type Lang = string;
export const DEFAULT_LANG: Lang = languages.default;

/** short labels shown in the language switcher */
export const LANG_LABELS: Record<Lang, string> = Object.fromEntries(languages.languages.map((l) => [l.code, l.short]));
/** value for <html lang> and hreflang */
export const HTML_LANG: Record<Lang, string> = Object.fromEntries(languages.languages.map((l) => [l.code, l.html || l.code]));
/** locale for Intl date formatting */
const INTL: Record<Lang, string> = Object.fromEntries(languages.languages.map((l) => [l.code, l.intl || l.code]));
/** Open Graph locale (en_US, fr_FR...) */
export const OG_LOCALE: Record<Lang, string> = Object.fromEntries(Object.entries(INTL).map(([k, v]) => [k, v.replace('-', '_')]));

export const isLang = (s: string | undefined): s is Lang => !!s && (LOCALES as readonly string[]).includes(s);

/** Admin preview addresses (/admin/preview/<token>/fr/tours/x) are read without their prefix. */
const PREVIEW_PREFIX = /^\/admin\/preview\/[^/]+/;
export const withoutPreview = (pathname: string) => (PREVIEW_PREFIX.test(pathname) ? pathname.replace(PREVIEW_PREFIX, '') || '/' : pathname);

/** Language of a URL: first path segment if it is a locale prefix, otherwise English. */
export function langFromPath(pathname: string): Lang {
  const seg = withoutPreview(pathname).split('/')[1];
  return isLang(seg) ? seg : DEFAULT_LANG;
}

/** Language of the page being rendered: Astro's i18n currentLocale, falling back to the URL. */
export function pageLang(currentLocale: string | undefined, url: URL): Lang {
  if (PREVIEW_PREFIX.test(url.pathname)) return langFromPath(url.pathname);
  return isLang(currentLocale) ? currentLocale : langFromPath(url.pathname);
}

/** Remove the locale prefix: /fr/tours/x -> /tours/x, /fr -> / */
export function stripLang(pathname: string): string {
  pathname = withoutPreview(pathname);
  const seg = pathname.split('/')[1];
  if (!isLang(seg) || seg === DEFAULT_LANG) return pathname || '/';
  const rest = pathname.slice(seg.length + 1);
  return rest === '' ? '/' : rest;
}

/** Point an internal path at the given language: ('/tours', 'fr') -> '/fr/tours'; ('/', 'fr') -> '/fr/' */
export function localizePath(path: string, lang: Lang): string {
  if (lang === DEFAULT_LANG || !path.startsWith('/') || path.startsWith('//') || path.startsWith('/assets/')) return path;
  if (path === '/' || path.startsWith('/?') || path.startsWith('/#')) return `/${lang}/${path.slice(1)}`;
  return `/${lang}${path}`;
}

/** getStaticPaths entries for routes under src/pages/[...lang]/ (English = no prefix) */
export const langParams = () => LOCALES.map((lang) => ({ params: { lang: lang === DEFAULT_LANG ? undefined : lang }, props: { lang } }));

/** 'April 2, 2026' (as stored in the data files) -> localized long date; English is returned untouched */
export function formatDate(date: string, lang: Lang): string {
  if (lang === DEFAULT_LANG) return date;
  const d = new Date(`${date} 12:00 UTC`);
  if (Number.isNaN(d.getTime())) return date;
  return new Intl.DateTimeFormat(INTL[lang], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);
}
