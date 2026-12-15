import { createClient } from '@supabase/supabase-js';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { AnalyticsEvent } from '@/lib/analytics/events';
import type { AnalyticsReport } from '@/lib/analytics/report';
import { EQUIPMENT_ITEMS } from '@/lib/data/equipment';
import { WAREHOUSE_ITEMS } from '@/lib/data/warehouse';
import { toEquipment, toWarehouse } from './catalog-rows';
import type { NewProductRow, ProductFields, ProductRow } from './catalog-rows';

export const PRODUCT_IMAGES_BUCKET = 'locamais-products';

export type CatalogRole = 'admin' | 'employee';
export type CatalogMember = { user_id: string; email: string; role: CatalogRole; active: boolean };

export type CatalogDatabase = {
  public: {
    Tables: {
      locamais_products: {
        Row: ProductRow;
        Insert: NewProductRow;
        Update: Partial<ProductFields & Pick<ProductRow, 'image_path' | 'revision' | 'archived_at'>>;
        Relationships: [];
      };
    };
    Views: Record<never, never>;
    Functions: {
      locamais_catalog_role: { Args: Record<never, never>; Returns: CatalogRole | null };
      locamais_list_members: { Args: Record<never, never>; Returns: CatalogMember[] };
      locamais_update_member: {
        Args: { member_id: string; member_role: CatalogRole; member_active: boolean };
        Returns: boolean;
      };
      locamais_record_analytics: { Args: { target_page: string; target_device: string; events: AnalyticsEvent[] }; Returns: void };
      locamais_analytics_summary: {
        Args: { period_days: number; target_device: string; target_product: string; map_page: string };
        Returns: AnalyticsReport;
      };
    };
  };
};

export function catalogConnection() {
  const url = process.env.SUPABASE_URL || import.meta.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY || import.meta.env.SUPABASE_ANON_KEY;
  const publicUrl = process.env.SUPABASE_PUBLIC_URL || import.meta.env.SUPABASE_PUBLIC_URL;
  return url && key ? { url, key, publicUrl } : null;
}

export const catalogFetch: typeof fetch = (input, init) => {
  const timeout = AbortSignal.timeout(8000);
  const signal = init?.signal ? AbortSignal.any([init.signal, timeout]) : timeout;
  return fetch(input, { ...init, signal });
};

export function productImageUrl(path: string | null): string | undefined {
  const connection = catalogConnection();
  if (!path || !connection) return undefined;
  return connection.publicUrl
    ? `${connection.publicUrl.replace(/\/$/, '')}/storage/v1/object/public/${PRODUCT_IMAGES_BUCKET}/${encodeURIComponent(path)}`
    : `/media/produtos/${encodeURIComponent(path)}`;
}

function catalogApiClient(url: string, key: string) {
  return createClient<CatalogDatabase>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    global: { fetch: catalogFetch },
  });
}

export function catalogServiceClient() {
  const connection = catalogConnection();
  const key = process.env.LOCAMAIS_SUPABASE_SERVICE_KEY;
  return connection && key ? catalogApiClient(connection.url, key) : null;
}

function publicCatalogClient() {
  const connection = catalogConnection();
  return connection && catalogApiClient(connection.url, connection.key);
}

export async function listCatalogRows(client: SupabaseClient<CatalogDatabase> | null, archived = false) {
  if (!client) throw new Error('Catálogo Supabase sem configuração.');

  const products: ProductRow[] = [];
  const pageSize = 500;
  for (let offset = 0; ; offset += pageSize) {
    const base = client.from('locamais_products').select('*');
    const result = archived ? base.not('archived_at', 'is', null) : base.is('archived_at', null);
    const { data, error } = await result.order('sort_order').order('id').range(offset, offset + pageSize - 1);
    if (error) throw error;
    products.push(...data);
    if (data.length < pageSize) return products;
  }
}

export async function loadPublicCatalog() {
  const original = { equipment: EQUIPMENT_ITEMS, warehouse: WAREHOUSE_ITEMS };
  if (!catalogConnection()) return original;

  try {
    const rows = await listCatalogRows(publicCatalogClient());
    const equipment = [];
    const warehouse = [];
    for (const row of rows) {
      const image = productImageUrl(row.image_path);
      if (row.stream === 'locacao') equipment.push(toEquipment(row, image));
      else warehouse.push(toWarehouse(row, image));
    }
    return { equipment, warehouse };
  } catch (error) {
    console.warn('Catálogo Supabase indisponível.', error instanceof Error ? error.message : error);
    return { equipment: [], warehouse: [] };
  }
}
