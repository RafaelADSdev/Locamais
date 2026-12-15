import type { APIRoute } from 'astro';
import { catalogConnection, catalogFetch, PRODUCT_IMAGES_BUCKET } from '@/lib/catalog/catalog-server';

export const prerender = false;

export const GET: APIRoute = async ({ params }) => {
  const path = params.foto ?? '';
  if (!/^[a-f0-9-]{36}\.webp$/.test(path)) return new Response(null, { status: 404 });

  const connection = catalogConnection();
  if (!connection) return new Response(null, { status: 503 });

  const url = new URL(`/storage/v1/object/public/${PRODUCT_IMAGES_BUCKET}/${path}`, connection.url);
  try {
    const picture = await catalogFetch(url, { headers: { apikey: connection.key } });
    if (picture.status === 404 || picture.status === 400) return new Response(null, { status: 404 });
    if (!picture.ok) return new Response(null, { status: 503 });
    return new Response(picture.body, {
      headers: {
        'Content-Type': 'image/webp',
        'Cache-Control': 'public, max-age=86400, immutable',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch {
    return new Response(null, { status: 503 });
  }
};
