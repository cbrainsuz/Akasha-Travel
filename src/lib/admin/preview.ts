/* Admin side of the draft preview: the snapshot of the draft that the site Worker renders. */
import * as gh from './github';
import { editableKind, isReadableText } from './validate';

/** Every file the admin may touch at the tip of a branch (one cached snapshot per commit). */
export const siteSnapshot = (branch: string) => gh.snapshot(branch, (p) => editableKind(p) !== null, isReadableText);

/** Markdown files with a --- details block (not used by this site's content, kept for the shared admin code). */
export function parseFrontmatter(text: string) {
  const m = text.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) throw new Error('Article is missing its --- details block');
  const data: Record<string, any> = {};
  for (const line of m[1].split('\n')) {
    const i = line.indexOf(':');
    if (i < 0) continue;
    const raw = line.slice(i + 1).trim();
    try { data[line.slice(0, i).trim()] = JSON.parse(raw); } catch { data[line.slice(0, i).trim()] = raw.replace(/^['"]|['"]$/g, ''); }
  }
  return { data, body: m[2] };
}
