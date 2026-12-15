import type { QuoteStream } from '@/lib/types/catalog';
import type { AnalyticsZone } from './events';

export type TrafficDay = { day: string; views: number; clicks: number };
export type AnalyticsReport = {
  totals: { pages: number; views: number; clicks: number };
  series: TrafficDay[];
  products: { id: string; code: string; name: string; stream: QuoteStream; archived: boolean; views: number; clicks: number }[];
  heat: { zone: AnalyticsZone; cell: number; clicks: number }[];
};
