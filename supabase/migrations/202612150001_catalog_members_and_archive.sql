begin;

do $$
begin
  if to_regclass('locamais_private.members') is null then
    alter table locamais_private.admins rename to members;
  end if;
end;
$$;

alter table locamais_private.members
  add column if not exists role text not null default 'admin' check (role in ('admin', 'employee')),
  add column if not exists active boolean not null default true;

create or replace function public.locamais_catalog_role()
returns text
language sql stable security definer set search_path = ''
as $$
  select role from locamais_private.members where user_id = (select auth.uid()) and active;
$$;

create or replace function public.locamais_is_admin()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select coalesce(public.locamais_catalog_role() = 'admin', false);
$$;

revoke all on function public.locamais_catalog_role() from public, anon;
grant execute on function public.locamais_catalog_role() to authenticated;

create or replace function public.locamais_list_members()
returns table (user_id uuid, email text, role text, active boolean)
language plpgsql stable security definer set search_path = ''
as $$
begin
  if not public.locamais_is_admin() then
    raise exception using errcode = '42501', message = 'Administrator required';
  end if;
  return query
    select member.user_id, account.email::text, member.role, member.active
    from locamais_private.members member join auth.users account on account.id = member.user_id
    order by member.active desc, account.email, member.user_id;
end;
$$;

create or replace function public.locamais_update_member(member_id uuid, member_role text, member_active boolean)
returns boolean
language plpgsql security definer set search_path = ''
as $$
begin
  -- Serialize permission changes so administrators cannot revoke each other concurrently.
  perform pg_catalog.pg_advisory_xact_lock(773156, 1);
  if not public.locamais_is_admin() or member_id = (select auth.uid()) then
    raise exception using errcode = '42501', message = 'Permission change denied';
  end if;
  if member_role is null or member_role not in ('admin', 'employee') or member_active is null then
    raise exception using errcode = '22023', message = 'Invalid member settings';
  end if;
  update locamais_private.members set role = member_role, active = member_active where user_id = member_id;
  return found;
end;
$$;

revoke all on function public.locamais_list_members(), public.locamais_update_member(uuid, text, boolean) from public, anon;
grant execute on function public.locamais_list_members(), public.locamais_update_member(uuid, text, boolean) to authenticated;

-- GoTrue may write app metadata after inserting the account. Provision membership when that metadata first appears.
create or replace function locamais_private.provision_member()
returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  request jsonb := new.raw_app_meta_data -> 'locamais_provisioning';
  requested_role text := request ->> 'role';
begin
  if tg_op = 'UPDATE' then
    if old.raw_app_meta_data ? 'locamais_provisioning' then return new; end if;
  end if;
  perform pg_catalog.pg_advisory_xact_lock(773156, 1);
  if not exists (
    select 1 from locamais_private.members
    where user_id = (request ->> 'creator')::uuid and role = 'admin' and active
  ) then
    raise exception using errcode = '42501', message = 'Administrator required';
  end if;
  insert into locamais_private.members (user_id, role) values (new.id, requested_role);
  return new;
end;
$$;

revoke all on function locamais_private.provision_member() from public, anon, authenticated;
drop trigger if exists locamais_provision_member on auth.users;
create trigger locamais_provision_member after insert or update of raw_app_meta_data on auth.users for each row
  when (new.raw_app_meta_data ? 'locamais_provisioning') execute function locamais_private.provision_member();

alter table public.locamais_products add column if not exists archived_at timestamptz;
grant update (archived_at) on public.locamais_products to authenticated;

drop policy if exists locamais_catalog_read on public.locamais_products;
create policy locamais_catalog_read on public.locamais_products for select to anon, authenticated
  using (archived_at is null);
drop policy if exists locamais_catalog_team_read on public.locamais_products;
create policy locamais_catalog_team_read on public.locamais_products for select to authenticated
  using ((select public.locamais_catalog_role()) is not null);

drop policy if exists locamais_catalog_insert on public.locamais_products;
create policy locamais_catalog_insert on public.locamais_products for insert to authenticated
  with check ((select public.locamais_catalog_role()) is not null and image_path is not null
    and not featured_on_home and archived_at is null);
drop policy if exists locamais_catalog_update on public.locamais_products;
create policy locamais_catalog_update on public.locamais_products for update to authenticated
  using ((select public.locamais_catalog_role()) is not null)
  with check ((select public.locamais_catalog_role()) is not null);

drop policy if exists locamais_images_upload on storage.objects;
create policy locamais_images_upload on storage.objects for insert to authenticated
  with check (bucket_id = 'locamais-products' and (select public.locamais_catalog_role()) is not null
    and name ~ '^[a-f0-9-]{36}\.webp$');
drop policy if exists locamais_images_admin_read on storage.objects;
create policy locamais_images_admin_read on storage.objects for select to authenticated
  using (bucket_id = 'locamais-products' and (select public.locamais_catalog_role()) is not null);
drop policy if exists locamais_images_cleanup on storage.objects;
create policy locamais_images_cleanup on storage.objects for delete to authenticated
  using (bucket_id = 'locamais-products' and (select public.locamais_catalog_role()) is not null
    and not exists (select 1 from public.locamais_products where image_path = storage.objects.name));

notify pgrst, 'reload schema';
commit;
