import { existingCatalogRows } from '../src/lib/catalog/catalog-rows.ts';

const rows = JSON.stringify(existingCatalogRows());
const tag = '$locamais_catalog_seed$';
if (rows.includes(tag)) throw new Error('Delimitador inválido para a importação do catálogo.');

process.stdout.write(`begin;
insert into public.locamais_products (
  id, code, name, application, observations, stream, group_slug, image_path, featured_on_home, sort_order,
  power_type, power_label, capacity_or_power, weight_or_reach, rental_period, spec_label, unit_label, slug
)
select id, code, name, application, observations, stream, group_slug, image_path, featured_on_home, sort_order,
  power_type, power_label, capacity_or_power, weight_or_reach, rental_period, spec_label, unit_label, slug
from jsonb_populate_recordset(null::public.locamais_products, ${tag}${rows}${tag}::jsonb)
on conflict (id) do nothing;
commit;
`);
