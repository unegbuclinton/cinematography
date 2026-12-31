-- =============================================================================
-- Migration: Replace vimeo_url with tiktok_url, grant table permissions, and
-- remove seeded dummy projects.
-- Run once in: Supabase Dashboard -> SQL Editor -> New Query
-- =============================================================================

-- 1. Rename vimeo_url -> tiktok_url on public.site_settings (idempotent)
do $$
begin
  if exists (
    select 1
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'site_settings'
      and column_name = 'vimeo_url'
  ) and not exists (
    select 1
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'site_settings'
      and column_name = 'tiktok_url'
  ) then
    alter table public.site_settings rename column vimeo_url to tiktok_url;
  elsif not exists (
    select 1
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'site_settings'
      and column_name = 'tiktok_url'
  ) then
    alter table public.site_settings add column tiktok_url text not null default '';
  end if;
end $$;

alter table public.site_settings alter column tiktok_url set default '';

update public.site_settings
set tiktok_url = ''
where tiktok_url = 'https://vimeo.com';

-- 2. Grant required PostgreSQL privileges for anon and authenticated roles
grant usage on schema public to anon, authenticated;

grant select on public.site_settings to anon;
grant select, insert, update on public.site_settings to authenticated;

grant select on public.projects to anon;
grant select, insert, update, delete on public.projects to authenticated;

-- 3. Remove previously seeded dummy projects so all projects come from /admin
delete from public.projects
where slug in (
  'joe-j-luxury-vehicles',
  'best-year-behind-a-lens-fireguy',
  'a-moment-in-time-us'
);

-- 4. Ensure singleton settings row exists
insert into public.site_settings (id)
values (1)
on conflict (id) do nothing;
