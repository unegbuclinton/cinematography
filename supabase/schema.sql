-- =============================================================================
-- Portfolio Database Schema & Row-Level Security (Supabase)
-- Run this entire script in: Supabase Dashboard -> SQL Editor -> New Query
-- =============================================================================

-- 1. Projects table (lightweight metadata + hosted video links)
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
  vimeo_url text not null default 'https://vimeo.com',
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

-- 4. Enable Row-Level Security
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

-- 5. Seed initial site settings and existing 3 local portfolio videos
insert into public.site_settings (id)
values (1)
on conflict (id) do nothing;

insert into public.projects (
  slug, title, client, category, year, duration, aspect_ratio,
  video_url, poster_url, summary, story, contribution, edit_focus,
  credits, stills, featured, published, sort_order
)
values
  (
    'joe-j-luxury-vehicles',
    'Joe J Luxury Vehicles',
    'Joe J Luxury Vehicles Services Ltd',
    'Brand & Business',
    '2024',
    '00:18',
    '9:16',
    '/videos/video-two.mp4',
    '/posters/joej-poster.jpg',
    'A punchy vertical brand showcase built to give luxury vehicle listings presence, rhythm, and instant thumb-stopping clarity on social feeds.',
    'Automotive content on social media lives or dies in the first two seconds. This cut pairs confident exterior framing with tight cabin detail shots, rhythmic transitions, and tactile chromatic hits so viewers immediately sense quality without needing heavy text overlays.',
    array['Video Editing', 'Visual Pacing', 'Transition Treatment'],
    array[
      'Beat-driven pacing calibrated for short-form retention',
      'Exterior-to-interior visual rhythm highlighting cabin details',
      'Stylized transition accents without overwhelming the subject'
    ],
    '[{"role":"Client","name":"Joe J Luxury Vehicles Services Limited"},{"role":"Video Editing & Treatment","name":"Kamsochukwu Nnodi"}]'::jsonb,
    '[{"url":"/posters/joej-still-1.jpg","caption":"Cabin detail framing — center console and finish highlights"},{"url":"/posters/joej-still-2.jpg","caption":"Chromatic transition beat linking interior sequences"}]'::jsonb,
    true,
    true,
    1
  ),
  (
    'best-year-behind-a-lens-fireguy',
    'Best Year Behind a Lens: Fireguy',
    'Personal Creative Reel',
    'Creative Edits',
    '2024',
    '00:27',
    '9:16',
    '/videos/video-one.mp4',
    '/posters/fireguy-poster.jpg',
    'A fast, personality-led vertical transition edit demonstrating how deliberate cut timing and physical match-cuts turn everyday mobile clips into a cohesive reel.',
    'Built as a personal creative piece, this edit focuses on energy, timing, and continuity. Hand-wipe transitions, crisp beat locks, and rapid mood shifts keep the viewer hooked from start to finish.',
    array['Creative Direction', 'Video Editing', 'Match-Cut Transitions'],
    array[
      'In-camera and post-production hand-wipe match cuts',
      'Tight audio-visual sync driving momentum across every beat',
      'Native 9:16 framing built specifically for mobile screens'
    ],
    '[{"role":"Creator & Editor","name":"Kamsochukwu Nnodi"},{"role":"Format","name":"Mobile Short-Form Edit"}]'::jsonb,
    '[{"url":"/posters/fireguy-still-1.jpg","caption":"Close-up beat cut inside the transition sequence"}]'::jsonb,
    false,
    true,
    2
  ),
  (
    'a-moment-in-time-us',
    'A Moment in Time: Us',
    'Personal Storytelling',
    'Personal Storytelling',
    '2024',
    '00:21',
    '4:3',
    '/videos/video-three.mp4',
    '/posters/moment-poster.jpg',
    'An unscripted, warm lifestyle vignette capturing genuine laughter and presence — edited with restraint so the emotion stays front and center.',
    'Not every story needs flashy effects. Sometimes the strongest edit knows when to step back and let real human chemistry breathe. Shot candidly on mobile and shaped with gentle pacing and subtle caption placement.',
    array['Mobile Capture', 'Editing', 'Pacing & Captions'],
    array[
      'Restrained cut rhythm that preserves natural emotion',
      'Minimal, well-timed typography that supports the audio',
      'Warm, cohesive visual feel across candid handheld footage'
    ],
    '[{"role":"Mobile Videography & Edit","name":"Kamsochukwu Nnodi"},{"role":"Category","name":"Personal Storytelling / Lifestyle"}]'::jsonb,
    '[{"url":"/posters/moment-still-1.jpg","caption":"Candid rhythm — letting unscripted moments carry the frame"}]'::jsonb,
    false,
    true,
    3
  )
on conflict (slug) do nothing;
