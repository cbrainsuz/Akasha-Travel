// Writes wrangler.admin.deploy.json: wrangler.admin.jsonc with the ADMIN storage (KV namespace) id filled in.
// The admin's logins, AI history and usage live in that storage. Wrangler only reuses it by itself when the
// Worker's current version already has it bound, so the deploy looks it up by its title instead
// ("<worker name>-admin", as Wrangler named it when it created it) and binds it by id.
// If none exists yet, the id is left out and Wrangler creates it.
import { readFileSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const config = JSON.parse(readFileSync('wrangler.admin.jsonc', 'utf8').replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, ''));
const kv = (config.kv_namespaces || []).find((k) => k.binding === 'ADMIN');
if (kv && !kv.id) {
  const r = spawnSync('npx', ['wrangler', 'kv', 'namespace', 'list'], { encoding: 'utf8', shell: process.platform === 'win32' });
  if (r.status !== 0) { console.error(r.stderr); process.exit(1); }
  const start = r.stdout.search(/^\[/m);
  const list = start < 0 ? [] : JSON.parse(r.stdout.slice(start));
  const wanted = [`${config.name}-admin`, `${config.name}-ADMIN`].map((t) => t.toLowerCase());
  const found = list.find((n) => wanted.includes(String(n.title).toLowerCase()));
  if (found) { kv.id = found.id; console.log(`ADMIN storage: using "${found.title}"`); }
  else console.log('ADMIN storage: none yet, Wrangler will create it');
}
writeFileSync('wrangler.admin.deploy.json', JSON.stringify(config, null, 2));
