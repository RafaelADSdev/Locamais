import {
  analyticsPage, HEAT_COLUMNS, HEAT_ROWS, MAX_ANALYTICS_BATCH, ZONE_LABELS,
} from './events';
import type { AnalyticsDevice, AnalyticsEvent, AnalyticsZone } from './events';

export function collectCatalogAnalytics() {
  const page = analyticsPage(document.body.dataset.analyticsPath ?? '/404');
  const privacy = navigator as Navigator & { globalPrivacyControl?: boolean };
  if (!page || privacy.globalPrivacyControl || navigator.doNotTrack === '1') return;

  const device: AnalyticsDevice = window.matchMedia('(max-width: 767px)').matches ? 'estreita' : 'larga';
  const queue: AnalyticsEvent[] = [];
  let flushTimer: number | undefined;

  function flush() {
    window.clearTimeout(flushTimer);
    flushTimer = undefined;
    if (!queue.length) return;
    const body = JSON.stringify({ page, device, events: queue.splice(0, MAX_ANALYTICS_BATCH) });
    void fetch('/api/analytics', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body,
      keepalive: true, credentials: 'omit', referrerPolicy: 'no-referrer',
    }).catch(() => undefined);
  }

  function record(event: AnalyticsEvent) {
    queue.push(event);
    if (queue.length >= MAX_ANALYTICS_BATCH) flush();
    else flushTimer ??= window.setTimeout(flush, 1800);
  }

  let pageRecorded = false;
  function recordVisiblePage() {
    if (document.visibilityState === 'visible' && !pageRecorded) {
      pageRecorded = true;
      record({ kind: 'page' });
    }
  }

  recordVisiblePage();
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flush();
    else recordVisiblePage();
  });
  window.addEventListener('pagehide', flush);

  document.addEventListener('click', (event) => {
    if (!event.isTrusted || !(event.target instanceof Element)) return;
    const card = event.target.closest<HTMLElement>('[data-analytics-product]');
    const product = card?.dataset.analyticsProduct;
    if (product) record({ kind: 'click', product });

    if (!event.detail) return;
    const zoneElement = event.target.closest<HTMLElement>('[data-analytics-zone]') ?? event.target.closest('main');
    if (!zoneElement) return;
    const zone = zoneElement.dataset.analyticsZone ?? 'conteudo';
    if (!Object.hasOwn(ZONE_LABELS, zone)) return;
    const rect = zoneElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const bucket = (value: number, size: number) => Math.max(0, Math.min(size - 1, Math.floor(value * size)));
    const x = bucket((event.clientX - rect.left) / rect.width, HEAT_COLUMNS);
    const y = bucket((event.clientY - rect.top) / rect.height, HEAT_ROWS);
    record({ kind: 'heat', zone: zone as AnalyticsZone, cell: y * HEAT_COLUMNS + x });
  }, { capture: true, passive: true });

  if (!('IntersectionObserver' in window)) return;
  const seenProducts = new Set<string>();
  const pending = new Map<Element, number>();
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const card = entry.target as HTMLElement;
      const product = card.dataset.analyticsProduct;
      window.clearTimeout(pending.get(card));
      pending.delete(card);
      if (!product || seenProducts.has(product)) {
        observer.unobserve(card);
      } else if (entry.intersectionRatio >= .25) {
        pending.set(card, window.setTimeout(() => {
          pending.delete(card);
          if (seenProducts.has(product) || document.visibilityState !== 'visible' || card.hidden || !card.isConnected) return;
          seenProducts.add(product);
          observer.unobserve(card);
          record({ kind: 'view', product });
        }, 650));
      }
    }
  }, { threshold: .25 });
  document.querySelectorAll('[data-analytics-product]').forEach((card) => observer.observe(card));
}
