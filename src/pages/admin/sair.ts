import type { APIRoute } from 'astro';
import { adminClient } from '@/lib/catalog/admin-session';

export const prerender = false;

export const POST: APIRoute = async (context) => {
  const client = adminClient(context);
  if (client) await client.auth.signOut({ scope: 'local' });
  return context.redirect('/admin/login', 303);
};
