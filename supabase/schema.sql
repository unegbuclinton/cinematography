-- =============================================================================
-- Portfolio Database Schema & Row-Level Security (Supabase)
-- Run this entire script in: Supabase Dashboard -> SQL Editor -> New Query
-- =============================================================================

-- 1. Projects table (lightweight metadata + hosted video links; managed in /admin)
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  client text not null default '',
  category text not null default 'Brand & Business',
  year text not null default '2025',
  duration text not null default '',
  aspect_ratio text not null default '9:16' check (aspect_ratio in ('9:16', '16:9', '4:3', '1:1')),
  video_url text not null,
  poster_url text not null default '',
  summary text not null default '',
  story text not null default '',
  contribution text[] not null default '{}',
  edit_focus text[] not null default '{}',
  credits jsonb not null default '[]'::jsonb,
  stills jsonb not null default '[]'::jsonb,
  featured boolean not null default false,
  published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Site Settings table (singleton row id = 1 for contact details & socials)
create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),
  name text not null default 'Kamsochukwu Nnodi',
  role text not null default 'Video Editor & Mobile Videographer',
  location text not null default 'Lagos, Nigeria',
  availability text not null default 'Available for Remote Editing & Lagos Shoots',
  contact_email text not null default 'kamso@kamsonondi.com',
  whatsapp_number text not null default '',
  whatsapp_message text not null default 'Hi Kamsochukwu, I would love to discuss a video project.',
  instagram_handle text not null default '@kamsonondi',
  instagram_url text not null default 'https://instagram.com',
  youtube_url text not null default 'https://youtube.com',
  tiktok_url text not null default '',
  updated_at timestamptz not null default now()
);

-- 3. Automatic updated_at trigger
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_projects_updated_at on public.projects;
create trigger set_projects_updated_at
  before update on public.projects
  for each row execute function public.handle_updated_at();

drop trigger if exists set_site_settings_updated_at on public.site_settings;
create trigger set_site_settings_updated_at
  before update on public.site_settings
  for each row execute function public.handle_updated_at();

-- 4. Role privileges (required alongside Row-Level Security in Supabase)
grant usage on schema public to anon, authenticated;

grant select on public.projects to anon;
grant select, insert, update, delete on public.projects to authenticated;

grant select on public.site_settings to anon;
grant select, insert, update on public.site_settings to authenticated;

-- 5. Enable Row-Level Security
alter table public.projects enable row level security;
alter table public.site_settings enable row level security;

-- Public read access (published projects + site settings)
drop policy if exists "Public can view published projects" on public.projects;
create policy "Public can view published projects"
  on public.projects
  for select
  using (published = true);

drop policy if exists "Authenticated admin can view all projects" on public.projects;
create policy "Authenticated admin can view all projects"
  on public.projects
  for select
  to authenticated
  using (true);

drop policy if exists "Authenticated admin can insert projects" on public.projects;
create policy "Authenticated admin can insert projects"
  on public.projects
  for insert
  to authenticated
  with check (true);

drop policy if exists "Authenticated admin can update projects" on public.projects;
create policy "Authenticated admin can update projects"
  on public.projects
  for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated admin can delete projects" on public.projects;
create policy "Authenticated admin can delete projects"
  on public.projects
  for delete
  to authenticated
  using (true);

drop policy if exists "Public can view site settings" on public.site_settings;
create policy "Public can view site settings"
  on public.site_settings
  for select
  using (true);

drop policy if exists "Authenticated admin can insert site settings" on public.site_settings;
create policy "Authenticated admin can insert site settings"
  on public.site_settings
  for insert
  to authenticated
  with check (true);

drop policy if exists "Authenticated admin can update site settings" on public.site_settings;
create policy "Authenticated admin can update site settings"
  on public.site_settings
  for update
  to authenticated
  using (true)
  with check (true);

-- 6. Ensure singleton site_settings row exists (projects are added only via /admin)
insert into public.site_settings (id)
values (1)
on conflict (id) do nothing;
