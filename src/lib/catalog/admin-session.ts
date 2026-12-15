import { createServerClient, parseCookieHeader } from '@supabase/ssr';
import type { APIContext } from 'astro';
import { catalogConnection, catalogFetch } from './catalog-server';
import type { CatalogDatabase } from './catalog-server';

type AdminContext = Pick<APIContext, 'cookies' | 'request' | 'url'>;

export function adminClient(context: AdminContext) {
  const connection = catalogConnection();
  if (!connection) return null;

  return createServerClient<CatalogDatabase>(connection.url, connection.key, {
    global: { fetch: catalogFetch },
    cookieOptions: {
      name: 'locamais-admin-session', path: '/admin', httpOnly: true, sameSite: 'lax',
      secure: context.url.protocol === 'https:',
    },
    cookies: {
      getAll: () => parseCookieHeader(context.request.headers.get('cookie') ?? '')
        .map(({ name, value }) => ({ name, value: value ?? '' })),
      setAll: (cookies) => {
        for (const { name, value, options } of cookies) context.cookies.set(name, value, options);
      },
    },
  });
}

export type AdminClient = NonNullable<ReturnType<typeof adminClient>>;

export async function getCatalogUser(client: AdminClient | null) {
  if (!client) return null;
  const { data: { user }, error } = await client.auth.getUser();
  if (error || !user) return null;
  const { data: role } = await client.rpc('locamais_catalog_role');
  return role ? { id: user.id, email: user.email, role } : null;
}
