begin;

alter table public.locamais_products
  add column if not exists observations text[] not null default '{}'::text[];

alter table public.locamais_products drop constraint if exists locamais_product_observations;
alter table public.locamais_products add constraint locamais_product_observations check (
  cardinality(observations) <= 12
  and coalesce(array_ndims(observations), 1) = 1
  and array_position(observations, null) is null
  and char_length(array_to_string(observations, '')) <= 2880
);

grant update (observations) on public.locamais_products to authenticated;

notify pgrst, 'reload schema';
commit;
