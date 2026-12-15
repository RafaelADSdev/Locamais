begin;

create schema if not exists locamais_private;
revoke all on schema locamais_private from public, anon, authenticated;

create table if not exists locamais_private.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);

create or replace function public.locamais_is_admin()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from locamais_private.admins where user_id = (select auth.uid())
  );
$$;
revoke all on function public.locamais_is_admin() from public, anon;
grant execute on function public.locamais_is_admin() to authenticated;

create table if not exists public.locamais_products (
  id text primary key check (id ~ '^[a-z0-9-]{1,72}$'),
  code text not null unique check (code ~ '^[A-Z0-9][A-Z0-9_-]{0,31}$'),
  stream text not null check (stream in ('locacao', 'armazem')),
  group_slug text not null,
  name text not null check (char_length(trim(name)) between 1 and 160),
  application text not null check (char_length(trim(application)) between 1 and 1000),
  image_path text check (image_path ~ '^[a-f0-9-]{36}\.webp$'),
  power_type text check (power_type in ('220v', 'bivolt', 'combustao', 'estrutural')),
  power_label text check (char_length(trim(power_label)) between 1 and 160),
  capacity_or_power text check (char_length(trim(capacity_or_power)) between 1 and 160),
  weight_or_reach text check (char_length(trim(weight_or_reach)) between 1 and 160),
  rental_period text check (rental_period in ('diaria', 'semanal', 'quinzenal', 'mensal')),
  spec_label text check (char_length(trim(spec_label)) between 1 and 240),
  unit_label text check (char_length(trim(unit_label)) between 1 and 72),
  slug text unique check (slug ~ '^[a-z0-9-]{1,72}$'),
  featured_on_home boolean not null default false,
  sort_order integer not null default 1000,
  revision uuid not null default gen_random_uuid()
);

alter table public.locamais_products drop constraint if exists locamais_product_fields;
alter table public.locamais_products add constraint locamais_product_fields check (
    (stream = 'locacao'
      and group_slug in ('concretagem', 'andaimes', 'escoramento', 'compactacao', 'demolicao', 'ferramentas-eletricas', 'geradores-e-bombas', 'elevacao-e-movimentacao')
      and rental_period is not null
      and spec_label is null and unit_label is null and slug is null)
    or
    (stream = 'armazem'
      and group_slug in ('abrasivos-e-corte', 'epis-e-seguranca', 'ferramentas-manuais', 'eletrica-e-hidraulica', 'apoio-e-consumiveis')
      and spec_label is not null and unit_label is not null and slug is not null
      and power_type is null and power_label is null and capacity_or_power is null
      and weight_or_reach is null and rental_period is null)
);

alter table public.locamais_products enable row level security;
revoke all on public.locamais_products from public, anon, authenticated;
grant select on public.locamais_products to anon, authenticated;
grant insert on public.locamais_products to authenticated;
grant update (code, group_slug, name, application, image_path, power_type, power_label,
  capacity_or_power, weight_or_reach, rental_period, spec_label, unit_label, revision)
  on public.locamais_products to authenticated;

drop policy if exists locamais_catalog_read on public.locamais_products;
create policy locamais_catalog_read on public.locamais_products for select to anon, authenticated using (true);
drop policy if exists locamais_catalog_insert on public.locamais_products;
create policy locamais_catalog_insert on public.locamais_products for insert to authenticated
  with check ((select public.locamais_is_admin()) and image_path is not null and not featured_on_home);
drop policy if exists locamais_catalog_update on public.locamais_products;
create policy locamais_catalog_update on public.locamais_products for update to authenticated
  using ((select public.locamais_is_admin())) with check ((select public.locamais_is_admin()));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('locamais-products', 'locamais-products', true, 8388608, array['image/webp'])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists locamais_images_upload on storage.objects;
create policy locamais_images_upload on storage.objects for insert to authenticated
  with check (bucket_id = 'locamais-products' and (select public.locamais_is_admin())
    and name ~ '^[a-f0-9-]{36}\.webp$');
drop policy if exists locamais_images_admin_read on storage.objects;
create policy locamais_images_admin_read on storage.objects for select to authenticated
  using (bucket_id = 'locamais-products' and (select public.locamais_is_admin()));
drop policy if exists locamais_images_cleanup on storage.objects;
create policy locamais_images_cleanup on storage.objects for delete to authenticated
  using (bucket_id = 'locamais-products' and (select public.locamais_is_admin())
    and not exists (select 1 from public.locamais_products where image_path = storage.objects.name));

notify pgrst, 'reload schema';
commit;
