/* Rules for what the admin (forms or AI) may write, shared by the API and the AI editor. */
import config from '../../admin.config.json';
import { OTHER_LANGS, LANGS } from '../i18n';

export type Group = (typeof config.groups)[number];

/** Which content group a path belongs to, or null if the admin may not touch it.
    Translations live one level down: <folder>/<lang>/<file> (any configured language except the main one). */
export function groupFor(path: string): Group | null {
  if (!path || path.includes('..') || path.includes('\\') || path.startsWith('/')) return null;
  return config.groups.find((g) => {
    if (!path.startsWith(g.folder + '/') || !path.endsWith(g.ext)) return false;
    const rest = path.slice(g.folder.length + 1).split('/');
    return rest.length === 1 || (rest.length === 2 && g.id !== 'strings' && OTHER_LANGS.includes(rest[0]));
  }) ?? null;
}

/** For a translation file, its main-language file and language: "src/content/tours/ru/x.json" -> { base, lang: "ru" }. */
export function translationOf(path: string): { base: string; lang: string } | null {
  const g = groupFor(path);
  if (!g) return null;
  const rest = path.slice(g.folder.length + 1).split('/');
  if (rest.length === 2) return { base: `${g.folder}/${rest[1]}`, lang: rest[0] };
  if (g.id === 'strings') { const lang = rest[0].slice(0, -g.ext.length); if (lang !== 'en') return { base: `${g.folder}/en${g.ext}`, lang }; }
  return null;
}
export const langLabel = (code: string) => LANGS.find((l) => l.code === code)?.label ?? (() => { try { return new Intl.DisplayNames(['en'], { type: 'language' }).of(code) || code; } catch { return code; } })();

/** A translation may hold any part of the main file, but nothing the main file does not have. */
export function translationErrors(base: any, tr: any, at = ''): string[] {
  const kind = (v: any) => (v === null ? 'null' : Array.isArray(v) ? 'array' : typeof v);
  if (kind(tr) !== kind(base) && kind(base) !== 'null') return [`${at || 'file'} should be ${kind(base)}`];
  if (kind(base) === 'object') return Object.keys(tr).flatMap((k) => (k in base ? translationErrors(base[k], tr[k], at ? `${at}.${k}` : k) : [`"${at ? at + '.' : ''}${k}" does not exist in the main-language file`])).slice(0, 6);
  if (kind(base) === 'array' && base.length && typeof base[0] === 'object') return tr.flatMap((x: any, i: number) => translationErrors(base[0], x, `${at}[${i}]`)).slice(0, 6);
  return [];
}

/** Saved JSON must keep the same shape as before: no keys dropped, no type changes. */
export function shapeErrors(before: any, after: any, at = ''): string[] {
  const kind = (v: any) => (v === null ? 'null' : Array.isArray(v) ? 'array' : typeof v);
  const a = kind(before), b = kind(after);
  if (a !== b && !(a === 'null' || b === 'null')) return [`${at || 'file'} should be ${a}, got ${b}`];
  if (a === 'object' && b === 'object') {
    return Object.keys(before).flatMap((k) => (k in after ? shapeErrors(before[k], after[k], at ? `${at}.${k}` : k) : [`"${at ? at + '.' : ''}${k}" is missing`]));
  }
  if (a === 'array' && b === 'array' && before.length && after.length) {
    return after.flatMap((item: any, i: number) => shapeErrors(before[0], item, `${at}[${i}]`)).slice(0, 5);
  }
  return [];
}

export function markdownError(text: string) {
  return /^---\n[\s\S]*?\n---\n/.test(text.replace(/\r\n/g, '\n')) ? null : 'The article must start with its details block between --- lines';
}

/** Checks new content for a file. `previous` is the current version, or a sibling item for new files. */
export function contentError(g: Group, content: string, previous: string | null): string | null {
  if (content.length > 500_000) return 'This file is too large';
  if (g.ext === '.json') {
    let parsed;
    try { parsed = JSON.parse(content); } catch (e: any) { return 'The content is not valid JSON: ' + e.message; }
    if (previous) {
      const errs = shapeErrors(JSON.parse(previous), parsed);
      if (errs.length) return 'Some fields are missing or have the wrong type: ' + errs.join('; ');
    }
    return null;
  }
  return markdownError(content);
}

export const slugify = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);

/* ---------- design and code files ----------
   The AI may change the site's look and behaviour, but never the admin itself, packages,
   hosting config or build scripts, so the owner can always log in and undo.
   (Site code runs only on the site Worker and in a build without secrets, so it cannot reach
   the admin's keys either way; this list keeps the owner from breaking what they cannot fix.) */
// Site code folders the AI may change (admin.config.json "codeFolders").
const CODE_ALLOW = ((config as any).codeFolders as string[]).map((f) => (p: string) => p.startsWith(f));
// public/_* (Cloudflare's _headers, _redirects...), dot files and public/admin are hosting/admin territory.
const CODE_DENY = [/^src\/pages\/admin(\/|\.)/, /^src\/lib\//, /^src\/middleware\./, /^src\/admin\.config\.json$/, /^public\/_/, /^public\/admin(\/|\.|$)/, /(^|\/)\./];
export const TEXT_EXT = /\.(astro|ts|js|mjs|css|json|md|mdx|svg|txt|html|xml|webmanifest)$/i;
export const IMAGE_EXT = /\.(jpe?g|png|webp|gif|svg|avif|ico)$/i;

export type FileKind = 'content' | 'code';
/** 'content' files show in the instant preview; 'code' files need a build. null = not editable. */
export function editableKind(path: string): FileKind | null {
  if (!path || path.includes('..') || path.includes('\\') || path.startsWith('/') || path.includes('//')) return null;
  if (groupFor(path)) return 'content';
  if (path.startsWith('src/content/')) return null;
  if (CODE_DENY.some((r) => r.test(path))) return null;
  return CODE_ALLOW.some((ok) => ok(path)) ? 'code' : null;
}
/** Text files the AI can read (images are listed but not read). */
export const isReadableText = (path: string) => editableKind(path) !== null && TEXT_EXT.test(path);

/** A file that changes how the site is built (anything except content and uploaded images). */
export const needsBuild = (path: string) => !groupFor(path) && !path.startsWith(config.uploadsFolder + '/');

/** Checks for code files: JSON must parse; other files are checked by the build. */
export function codeError(path: string, content: string): string | null {
  if (content.length > 400_000) return 'This file is too large';
  if (/\.json$/i.test(path)) { try { JSON.parse(content); } catch (e: any) { return 'Not valid JSON: ' + e.message; } }
  if (/\.astro$/i.test(path) && (content.match(/^---$/gm) || []).length % 2 === 1) return 'The --- block at the top of the .astro file is not closed';
  return null;
}
