import type { APIRoute } from 'astro';
import { DEVICE_LABELS, HEAT_COLUMNS, HEAT_ROWS, MAX_ANALYTICS_BATCH, PAGE_LABELS, ZONE_LABELS } from '@/lib/analytics/events';
import type { AnalyticsEvent, AnalyticsZone } from '@/lib/analytics/events';
import { catalogServiceClient } from '@/lib/catalog/catalog-server';

export const prerender = false;

const MAX_BODY_BYTES = 8192;
const MAX_BATCHES_PER_MINUTE = 600;
let minute = -1;
let batches = 0;
let lastFailureMinute = -1;

function readEvent(value: unknown): AnalyticsEvent | undefined {
  if (!value || typeof value !== 'object' || !('kind' in value)) return;
  if (value.kind === 'page') return { kind: 'page' };
  if ((value.kind === 'view' || value.kind === 'click') && 'product' in value
    && typeof value.product === 'string' && /^[a-z0-9-]{1,72}$/.test(value.product)) {
    return { kind: value.kind, product: value.product };
  }
  if (value.kind === 'heat' && 'zone' in value && typeof value.zone === 'string' && Object.hasOwn(ZONE_LABELS, value.zone)
    && 'cell' in value && typeof value.cell === 'number' && Number.isInteger(value.cell)
    && value.cell >= 0 && value.cell < HEAT_COLUMNS * HEAT_ROWS) {
    return { kind: 'heat', zone: value.zone as AnalyticsZone, cell: value.cell };
  }
}

async function readBody(request: Request) {
  if (Number(request.headers.get('content-length')) > MAX_BODY_BYTES || !request.body) return null;
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let length = 0;
  let text = '';
  try {
    for (let next = await reader.read(); !next.done; next = await reader.read()) {
      length += next.value.length;
      if (length > MAX_BODY_BYTES) {
        await reader.cancel();
        return null;
      }
      text += decoder.decode(next.value, { stream: true });
    }
    return JSON.parse(text + decoder.decode());
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}

const reply = (status: number) => new Response(null, { status, headers: { 'Cache-Control': 'no-store' } });

export const POST: APIRoute = async ({ request, url }) => {
  const origin = request.headers.get('origin');
  const requestOrigin = `${url.protocol}//${request.headers.get('host')}`;
  if (!origin || (origin !== url.origin && origin !== requestOrigin)
    || request.headers.get('sec-fetch-site') === 'cross-site') return reply(403);
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') return reply(415);
  const now = Math.floor(Date.now() / 60_000);
  if (now !== minute) {
    minute = now;
    batches = 0;
  }
  if (batches >= MAX_BATCHES_PER_MINUTE) return reply(429);
  batches += 1;

  const body = await readBody(request);
  if (!body || typeof body.page !== 'string' || !Object.hasOwn(PAGE_LABELS, body.page)
    || typeof body.device !== 'string' || !Object.hasOwn(DEVICE_LABELS, body.device)
    || !Array.isArray(body.events) || !body.events.length || body.events.length > MAX_ANALYTICS_BATCH) return reply(400);
  const events = (body.events as unknown[]).map(readEvent).filter((item) => item !== undefined);
  if (events.length !== body.events.length) return reply(400);

  const client = catalogServiceClient();
  if (!client) return reply(503);
  const { error } = await client.rpc('locamais_record_analytics', { target_page: body.page, target_device: body.device, events });
  if (!error) return reply(204);
  if (lastFailureMinute !== now) {
    console.warn('Falha ao registrar análises do catálogo', { code: error.code });
    lastFailureMinute = now;
  }
  return reply(503);
};
