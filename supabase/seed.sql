-- StudySetu - Maths-Only Starter Seed Data (Optional)
-- Run this in Supabase SQL Editor after schema.sql to pre-create Class 9 & 10 Mathematics and starter chapters.

insert into public.subjects (name, class_level, slug, sort_order) values
  ('Mathematics', 9, 'mathematics', 1),
  ('Mathematics', 10, 'mathematics', 1)
on conflict (class_level, slug) do nothing;

-- Starter Class 9 & 10 Mathematics chapters
insert into public.chapters (subject_id, name, chapter_number)
select id, 'Number Systems', 1 from public.subjects where class_level = 9 and slug = 'mathematics'
union all
select id, 'Polynomials', 2 from public.subjects where class_level = 9 and slug = 'mathematics'
union all
select id, 'Coordinate Geometry', 3 from public.subjects where class_level = 9 and slug = 'mathematics'
union all
select id, 'Linear Equations in Two Variables', 4 from public.subjects where class_level = 9 and slug = 'mathematics'
union all
select id, 'Triangles', 7 from public.subjects where class_level = 9 and slug = 'mathematics'
union all
select id, 'Real Numbers', 1 from public.subjects where class_level = 10 and slug = 'mathematics'
union all
select id, 'Polynomials', 2 from public.subjects where class_level = 10 and slug = 'mathematics'
union all
select id, 'Pair of Linear Equations in Two Variables', 3 from public.subjects where class_level = 10 and slug = 'mathematics'
union all
select id, 'Quadratic Equations', 4 from public.subjects where class_level = 10 and slug = 'mathematics'
union all
select id, 'Introduction to Trigonometry', 8 from public.subjects where class_level = 10 and slug = 'mathematics';
