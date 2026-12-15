begin;

create table if not exists locamais_private.analytics_daily (
  day date not null,
  page text not null,
  device text not null check (device in ('estreita', 'larga')),
  kind text not null check (kind in ('page', 'view', 'click', 'heat')),
  product text not null default '',
  zone text not null default '',
  cell smallint not null default -1,
  total bigint not null check (total > 0),
  primary key (day, page, device, kind, product, zone, cell)
);
revoke all on locamais_private.analytics_daily from public, anon, authenticated;

create or replace function public.locamais_record_analytics(target_page text, target_device text, events jsonb)
returns void
language sql security definer set search_path = ''
as $$
  with valid as (
    select e.kind, coalesce(e.product, '') as product, coalesce(e.zone, '') as zone,
      coalesce(e.cell, -1)::smallint as cell
    from jsonb_to_recordset(events) e(kind text, product text, zone text, cell int)
    where (e.kind = 'page' and e.product is null and e.zone is null and e.cell is null)
      or (e.kind in ('view', 'click') and e.zone is null and e.cell is null and exists (
        select 1 from public.locamais_products p where p.id = e.product and p.archived_at is null
      ))
      or (e.kind = 'heat' and e.product is null and e.zone is not null and e.cell between 0 and 39)
  )
  insert into locamais_private.analytics_daily as daily(day, page, device, kind, product, zone, cell, total)
  select (now() at time zone 'America/Recife')::date, target_page, target_device, kind, product, zone, cell, count(*)
  from valid group by kind, product, zone, cell order by kind, product, zone, cell
  on conflict (day, page, device, kind, product, zone, cell)
  do update set total = daily.total + excluded.total;
$$;

revoke all on function public.locamais_record_analytics(text, text, jsonb) from public, anon, authenticated;
grant execute on function public.locamais_record_analytics(text, text, jsonb) to service_role;

create or replace function public.locamais_analytics_summary(period_days int, target_device text, target_product text, map_page text)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  final_day date := (now() at time zone 'America/Recife')::date;
  first_day date;
begin
  if not public.locamais_is_admin() then
    raise exception using errcode = '42501', message = 'Administrator required';
  end if;
  first_day := final_day - (case when period_days in (7,30,90) then period_days else 30 end) + 1;

  return (
    with period as materialized (
      select day, page, kind, product, zone, cell, total from locamais_private.analytics_daily
      where day between first_day and final_day and (target_device = '' or device = target_device)
    ), counts as (
      select coalesce(sum(total) filter (where kind = 'page'), 0) as pages,
        coalesce(sum(total) filter (where kind = 'view'), 0) as views,
        coalesce(sum(total) filter (where kind = 'click'), 0) as clicks
      from period
    ), chart as (
      select day, coalesce(sum(total) filter (where kind = 'view'), 0) as views,
        coalesce(sum(total) filter (where kind = 'click'), 0) as clicks
      from period where kind in ('view','click') and (target_product = '' or product = target_product)
      group by day
    ), series as (
      select first_day + offset_days as day, coalesce(chart.views, 0) as views, coalesce(chart.clicks, 0) as clicks
      from generate_series(0, final_day - first_day) as days(offset_days)
      left join chart on chart.day = first_day + offset_days
    ), ranking as (
      select p.id, p.name, p.code, p.stream, p.archived_at is not null as archived,
        coalesce(sum(period.total) filter (where period.kind = 'view'), 0) as views,
        coalesce(sum(period.total) filter (where period.kind = 'click'), 0) as clicks
      from period join public.locamais_products p on p.id = period.product
      where period.kind in ('view','click') group by p.id
    ), heat as (
      select zone, cell, sum(total) as clicks from period
      where kind = 'heat' and page = map_page group by zone, cell
    )
    select jsonb_build_object(
      'totals', (select to_jsonb(counts) from counts),
      'series', (select jsonb_agg(to_jsonb(series) order by day) from series),
      'products', coalesce((select jsonb_agg(to_jsonb(ranking)) from ranking), '[]'::jsonb),
      'heat', coalesce((select jsonb_agg(to_jsonb(heat)) from heat), '[]'::jsonb)
    )
  );
end;
$$;

revoke all on function public.locamais_analytics_summary(int, text, text, text) from public, anon;
grant execute on function public.locamais_analytics_summary(int, text, text, text) to authenticated;
notify pgrst, 'reload schema';
commit;
