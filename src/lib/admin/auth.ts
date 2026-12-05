/* Admin login: PBKDF2 password hashes, signed session cookie, login rate limit.
   Users come from the ADMIN_USERS secret (JSON). A password changed in the admin is
   stored in the ADMIN KV namespace and takes priority over the secret. */
import { env } from 'cloudflare:workers';

// One login per site: the owner's. (Older ADMIN_USERS lists may still contain other roles; they are ignored.)
export type Role = 'owner';
export interface User { user: string; role: Role }
interface StoredUser extends User { hash: string }

const E = env as any;
const enc = new TextEncoder();
const COOKIE = 'sadmin';
const SESSION_HOURS = 12;
// Kept modest so a login fits the Workers free plan CPU limit; passwords are long and logins are rate-limited.
const ITERATIONS = 20_000;

const b64u = (buf: ArrayBuffer | Uint8Array) =>
  btoa(String.fromCharCode(...new Uint8Array(buf as ArrayBuffer))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64u = (s: string) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));

/** Hash format: pbkdf2$<iterations>$<salt>$<hash>, all base64url. */
export async function hashPassword(password: string, salt = crypto.getRandomValues(new Uint8Array(16)), iterations = ITERATIONS) {
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations }, key, 256);
  return `pbkdf2$${iterations}$${b64u(salt)}$${b64u(bits)}`;
}

async function verifyPassword(password: string, stored: string) {
  const [kind, it, salt, hash] = stored.split('$');
  if (kind !== 'pbkdf2' || !it || !salt || !hash) return false;
  const again = await hashPassword(password, unb64u(salt), Number(it));
  return timingSafeEqual(again, stored);
}

function timingSafeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

const kv = () => E.ADMIN as KVNamespace | undefined;

async function loadUsers(): Promise<StoredUser[]> {
  let base: StoredUser[] = [];
  try { base = JSON.parse(E.ADMIN_USERS || '[]'); } catch { base = []; }
  base = base.filter((u) => u && u.role === 'owner');
  const store = kv();
  if (!store) return base;
  return Promise.all(base.map(async (u) => {
    const override = await store.get(`user:${u.user}:hash`);
    return override ? { ...u, hash: override } : u;
  }));
}

async function hmac(data: string) {
  const secret = E.SESSION_SECRET;
  if (!secret || secret.length < 16) throw new Error('SESSION_SECRET is missing or too short');
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return b64u(await crypto.subtle.sign('HMAC', key, enc.encode(data)));
}

/** Short fingerprint of a user's current password hash: changing the password ends that user's other sessions. */
async function pwKey(u: string) {
  const found = (await loadUsers()).find((x) => x.user === u);
  return found ? (await hmac('pw.' + found.hash)).slice(0, 16) : null;
}

export async function makeCookie(u: User) {
  const body = b64u(enc.encode(JSON.stringify({ u: u.user, r: u.role, k: await pwKey(u.user), exp: Date.now() + SESSION_HOURS * 3600_000 })));
  const value = `${body}.${await hmac(body)}`;
  return `${COOKIE}=${value}; Path=/admin/api; HttpOnly; Secure; SameSite=Strict; Max-Age=${SESSION_HOURS * 3600}`;
}

export const clearCookie = () => `${COOKIE}=; Path=/admin/api; HttpOnly; Secure; SameSite=Strict; Max-Age=0`;

export async function currentUser(request: Request): Promise<User | null> {
  const raw = (request.headers.get('cookie') || '').split(/;\s*/).find((c) => c.startsWith(COOKIE + '='));
  if (!raw) return null;
  const [body, sig] = raw.slice(COOKIE.length + 1).split('.');
  if (!body || !sig) return null;
  try {
    if (!timingSafeEqual(await hmac(body), sig)) return null;
    const data = JSON.parse(new TextDecoder().decode(unb64u(body)));
    if (data.exp < Date.now()) return null;
    const users = await loadUsers();
    const found = users.find((x) => x.user === data.u);
    if (!found || data.k !== (await hmac('pw.' + found.hash)).slice(0, 16)) return null;
    return { user: found.user, role: found.role };
  } catch {
    return null;
  }
}

/** Max 8 failed attempts per username + IP, and 30 per username from all addresses, in 15 minutes. */
export async function login(username: string, password: string, ip: string): Promise<User | 'locked' | null> {
  const store = kv();
  const key = `fail:${username}:${ip}`, userKey = `failu:${username}`;
  const [fails, userFails] = store ? (await Promise.all([store.get(key), store.get(userKey)])).map((v) => Number(v || 0)) : [0, 0];
  if (fails >= 8 || userFails >= 30) return 'locked';
  const users = await loadUsers();
  const found = users.find((u) => u.user === username);
  const ok = found ? await verifyPassword(password, found.hash) : (await hashPassword(password), false);
  if (!ok || !found) {
    if (store) await Promise.all([store.put(key, String(fails + 1), { expirationTtl: 900 }), store.put(userKey, String(userFails + 1), { expirationTtl: 900 })]);
    return null;
  }
  if (store && fails) await store.delete(key);
  return { user: found.user, role: found.role };
}

export async function setPassword(username: string, password: string) {
  const store = kv();
  if (!store) throw new Error('Password changes need the ADMIN KV namespace');
  const users = await loadUsers();
  if (!users.some((u) => u.user === username)) throw new Error('Unknown user');
  await store.put(`user:${username}:hash`, await hashPassword(password));
}

export async function checkPassword(username: string, password: string) {
  const found = (await loadUsers()).find((u) => u.user === username);
  return found ? verifyPassword(password, found.hash) : false;
}



/* Preview tokens: the draft preview is served by the site Worker, on the site's own address, so it never
   runs on the admin's origin. The admin page passes this token in the preview address; it only lets the
   site Worker read the draft (see PreviewData in admin/worker.ts) and expires with the session. */
const PREVIEW_HOURS = 12;
export async function makePreviewToken(u: User) {
  const body = b64u(enc.encode(JSON.stringify({ u: u.user, k: await pwKey(u.user), exp: Date.now() + PREVIEW_HOURS * 3600_000 })));
  return `${body}.${(await hmac('preview.' + body)).slice(0, 32)}`;
}

export async function checkPreviewToken(token: string): Promise<User | null> {
  const [body, sig] = String(token || '').split('.');
  if (!body || !sig || body.length > 400) return null;
  try {
    if (!timingSafeEqual((await hmac('preview.' + body)).slice(0, 32), sig)) return null;
    const data = JSON.parse(new TextDecoder().decode(unb64u(body)));
    if (!(data.exp > Date.now())) return null;
    const found = (await loadUsers()).find((x) => x.user === data.u);
    if (!found || data.k !== (await hmac('pw.' + found.hash)).slice(0, 16)) return null;
    return { user: found.user, role: found.role };
  } catch {
    return null;
  }
}
