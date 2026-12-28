-- StudySetu - 9th & 10th Database Schema & Row Level Security
-- Run this entire script in your Supabase Dashboard -> SQL Editor

-- 1. Subjects table
create table if not exists public.subjects (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  class_level integer not null check (class_level in (9, 10)),
  slug text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  unique (class_level, slug)
);

-- 2. Chapters table
create table if not exists public.chapters (
  id uuid primary key default gen_random_uuid(),
  subject_id uuid not null references public.subjects(id) on delete cascade,
  name text not null,
  chapter_number integer not null default 1,
  created_at timestamptz not null default now()
);

-- 3. Study Materials table (Notes, Question Papers, PYQs)
create table if not exists public.materials (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null check (category in ('note', 'question_paper', 'pyq')),
  class_level integer not null check (class_level in (9, 10)),
  subject_id uuid not null references public.subjects(id) on delete cascade,
  chapter_id uuid references public.chapters(id) on delete set null,
  year integer,
  paper_type text check (paper_type is null or paper_type in ('sample', 'unit_test', 'half_yearly', 'annual')),
  language text not null default 'en' check (language in ('en', 'hi', 'both')),
  file_path text not null,
  file_url text not null,
  file_size bigint,
  is_sample boolean not null default false,
  created_at timestamptz not null default now()
);

-- 4. Roadmap Steps table
create table if not exists public.roadmap_steps (
  id uuid primary key default gen_random_uuid(),
  class_level integer not null check (class_level in (9, 10)),
  subject_id uuid not null references public.subjects(id) on delete cascade,
  step_order integer not null default 1,
  title text not null,
  description text,
  note_id uuid references public.materials(id) on delete set null,
  video_url text,
  created_at timestamptz not null default now()
);

-- Helpful indexes for fast filtering
create index if not exists idx_subjects_class on public.subjects(class_level, sort_order);
create index if not exists idx_chapters_subject on public.chapters(subject_id, chapter_number);
create index if not exists idx_materials_category_class on public.materials(category, class_level, created_at desc);
create index if not exists idx_materials_subject on public.materials(subject_id);
create index if not exists idx_roadmap_class_subject on public.roadmap_steps(class_level, subject_id, step_order);

-- ==========================================
-- ROW LEVEL SECURITY (RLS)
-- Public: Read-only
-- Admin (authenticated user, with public sign-ups disabled): Full access
-- ==========================================

alter table public.subjects enable row level security;
alter table public.chapters enable row level security;
alter table public.materials enable row level security;
alter table public.roadmap_steps enable row level security;

-- Public read policies
create policy "Public can read subjects"
  on public.subjects for select
  to anon, authenticated
  using (true);

create policy "Public can read chapters"
  on public.chapters for select
  to anon, authenticated
  using (true);

create policy "Public can read materials"
  on public.materials for select
  to anon, authenticated
  using (true);

create policy "Public can read roadmap_steps"
  on public.roadmap_steps for select
  to anon, authenticated
  using (true);

-- Admin write policies (authenticated only; disable public sign-up in Supabase Auth!)
create policy "Admin can insert subjects"
  on public.subjects for insert
  to authenticated
  with check (auth.uid() is not null);

create policy "Admin can update subjects"
  on public.subjects for update
  to authenticated
  using (auth.uid() is not null)
  with check (auth.uid() is not null);

create policy "Admin can delete subjects"
  on public.subjects for delete
  to authenticated
  using (auth.uid() is not null);

create policy "Admin can insert chapters"
  on public.chapters for insert
  to authenticated
  with check (auth.uid() is not null);

create policy "Admin can update chapters"
  on public.chapters for update
  to authenticated
  using (auth.uid() is not null)
  with check (auth.uid() is not null);

create policy "Admin can delete chapters"
  on public.chapters for delete
  to authenticated
  using (auth.uid() is not null);

create policy "Admin can insert materials"
  on public.materials for insert
  to authenticated
  with check (auth.uid() is not null);

create policy "Admin can update materials"
  on public.materials for update
  to authenticated
  using (auth.uid() is not null)
  with check (auth.uid() is not null);

create policy "Admin can delete materials"
  on public.materials for delete
  to authenticated
  using (auth.uid() is not null);

create policy "Admin can insert roadmap_steps"
  on public.roadmap_steps for insert
  to authenticated
  with check (auth.uid() is not null);

create policy "Admin can update roadmap_steps"
  on public.roadmap_steps for update
  to authenticated
  using (auth.uid() is not null)
  with check (auth.uid() is not null);

create policy "Admin can delete roadmap_steps"
  on public.roadmap_steps for delete
  to authenticated
  using (auth.uid() is not null);

-- ==========================================
-- STORAGE BUCKET & POLICIES
-- ==========================================

insert into storage.buckets (id, name, public)
values ('study-materials', 'study-materials', true)
on conflict (id) do nothing;

create policy "Public can read study material files"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'study-materials');

create policy "Admin can upload study material files"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'study-materials' and auth.uid() is not null);

create policy "Admin can update study material files"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'study-materials' and auth.uid() is not null)
  with check (bucket_id = 'study-materials' and auth.uid() is not null);

create policy "Admin can delete study material files"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'study-materials' and auth.uid() is not null);
