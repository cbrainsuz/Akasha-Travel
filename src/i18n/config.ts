// Languages, URL helpers and per-language formatting.
export const LOCALES = ['en', 'fr', 'ru', 'it', 'es', 'zh'] as const;
export type Lang = (typeof LOCALES)[number];
export const DEFAULT_LANG: Lang = 'en';

/** short labels shown in the language switcher */
export const LANG_LABELS: Record<Lang, string> = { en: 'EN', fr: 'FR', ru: 'RU', it: 'IT', es: 'ES', zh: '中文' };
/** value for <html lang> and hreflang */
export const HTML_LANG: Record<Lang, string> = { en: 'en', fr: 'fr', ru: 'ru', it: 'it', es: 'es', zh: 'zh-Hans' };
/** locale for Intl date formatting */
const INTL: Record<Lang, string> = { en: 'en-US', fr: 'fr-FR', ru: 'ru-RU', it: 'it-IT', es: 'es-ES', zh: 'zh-CN' };

export const isLang = (s: string | undefined): s is Lang => !!s && (LOCALES as readonly string[]).includes(s);

/** Language of a URL: first path segment if it is a locale prefix, otherwise English. */
export function langFromPath(pathname: string): Lang {
  const seg = pathname.split('/')[1];
  return isLang(seg) ? seg : DEFAULT_LANG;
}

/** Language of the page being rendered: Astro's i18n currentLocale, falling back to the URL. */
export function pageLang(currentLocale: string | undefined, url: URL): Lang {
  return isLang(currentLocale) ? currentLocale : langFromPath(url.pathname);
}

/** Remove the locale prefix: /fr/tours/x -> /tours/x, /fr -> / */
export function stripLang(pathname: string): string {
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
