// Admin login setup, and password reset. Run from the project folder:  npm run admin:setup
// Creates the site owner's login with a random password, prints it once, and saves ADMIN_USERS and
// SESSION_SECRET as Cloudflare secrets of the admin Worker (wrangler.admin.jsonc). Running it again
// resets the password (also one the owner changed in the admin) and signs everyone out.
// Options: --owner=<name> --dry (print only, don't upload)
import { randomBytes, pbkdf2Sync } from 'node:crypto';
import { spawnSync } from 'node:child_process';

const arg = (k, d) => (process.argv.find((a) => a.startsWith(`--${k}=`)) || '').split('=')[1] || d;
const dry = process.argv.includes('--dry');
const owner = arg('owner', 'akasha');

const b64u = (b) => b.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const hash = (pw) => { const salt = randomBytes(16); return `pbkdf2$20000$${b64u(salt)}$${b64u(pbkdf2Sync(pw, salt, 20000, 32, 'sha256'))}`; };
const password = () => {
  const words = 'amber,river,cedar,lotus,falcon,silk,canyon,maple,harbor,meadow,comet,velvet,orbit,saffron,garnet,willow,summit,lagoon,ember,tundra'.split(',');
  const pick = () => words[randomBytes(1)[0] % words.length];
  return `${pick()}-${pick()}-${pick()}-${randomBytes(2).readUInt16BE(0) % 900 + 100}`;
};

const ownerPw = password();
const users = JSON.stringify([{ user: owner, role: 'owner', hash: hash(ownerPw) }]);
const secret = b64u(randomBytes(32));

console.log('\nAdmin login (save it now, it is not stored anywhere in readable form):\n');
console.log(`  ${owner}   ${ownerPw}\n`);

if (dry) { console.log('ADMIN_USERS=' + users + '\nSESSION_SECRET=' + secret); process.exit(0); }
const wrangler = (args, input) => spawnSync('npx', ['wrangler', ...args, '-c', 'wrangler.admin.jsonc'], { input, stdio: ['pipe', 'inherit', 'inherit'], shell: process.platform === 'win32' });
for (const [name, value] of [['ADMIN_USERS', users], ['SESSION_SECRET', secret]]) {
  if (wrangler(['secret', 'put', name], value).status !== 0) { console.error(`\nCould not save ${name}. Run "npx wrangler login" first, then try again.`); process.exit(1); }
}
// A password the owner changed in the admin is kept in the ADMIN storage; remove it so the new one applies.
spawnSync('node', ['scripts/prepare-admin-deploy.mjs'], { stdio: 'inherit' });
spawnSync('npx', ['wrangler', 'kv', 'key', 'delete', `user:${owner}:hash`, '--binding', 'ADMIN', '--remote', '-c', 'wrangler.admin.deploy.json'], { stdio: 'inherit', shell: process.platform === 'win32' });
console.log('\nDone. First setup only: npx wrangler secret put GITHUB_TOKEN -c wrangler.admin.jsonc, then the same for ANTHROPIC_API_KEY (see README, "Site admin").');
