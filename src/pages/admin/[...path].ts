/* The admin is a separate Worker. On the live domain, Cloudflare routes send exactly /admin and
   /admin/api/* to it. Everything else under /admin lands here, on the site Worker:
   - /admin/ or /admin?… (the route only matches /admin exactly): send to /admin, which the route catches.
   - other addresses (e.g. workers.dev): send to the admin on the live domain. */
import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';

export const prerender = false;

export const ALL: APIRoute = ({ params, request }) => {
  const admin = String((env as any).ADMIN_URL || '').replace(/\/$/, '');
  const path = params.path || '';
  if (!admin || path.startsWith('api') || request.method !== 'GET') return new Response('Not found', { status: 404 });
  const url = new URL(request.url);
  if (new URL(admin).origin !== url.origin) return Response.redirect(admin + '/admin', 302);
  if (path) return new Response('Not found', { status: 404 });
  // Plain /admin reaching this Worker means the routes are missing; redirecting would loop.
  if (url.pathname === '/admin' && !url.search) return new Response('The admin is not connected to this address yet (Workers routes for /admin are missing).', { status: 503 });
  return Response.redirect(url.origin + '/admin', 302);
};
