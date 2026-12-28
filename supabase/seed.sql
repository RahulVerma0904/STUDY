-- StudySetu - Clearly Labelled Sample Seed Data (Optional)
-- Run this in Supabase SQL Editor after schema.sql if you want starter subjects & chapters.

insert into public.subjects (name, class_level, slug, sort_order) values
  ('Mathematics', 9, 'mathematics', 1),
  ('Science', 9, 'science', 2),
  ('Social Science', 9, 'social-science', 3),
  ('English', 9, 'english', 4),
  ('Hindi', 9, 'hindi', 5),
  ('Mathematics', 10, 'mathematics', 1),
  ('Science', 10, 'science', 2),
  ('Social Science', 10, 'social-science', 3),
  ('English', 10, 'english', 4),
  ('Hindi', 10, 'hindi', 5)
on conflict (class_level, slug) do nothing;

-- Sample chapters for Class 10 Science & Mathematics
insert into public.chapters (subject_id, name, chapter_number)
select id, 'Chemical Reactions and Equations', 1 from public.subjects where class_level = 10 and slug = 'science'
union all
select id, 'Acids, Bases and Salts', 2 from public.subjects where class_level = 10 and slug = 'science'
union all
select id, 'Life Processes', 5 from public.subjects where class_level = 10 and slug = 'science'
union all
select id, 'Real Numbers', 1 from public.subjects where class_level = 10 and slug = 'mathematics'
union all
select id, 'Polynomials', 2 from public.subjects where class_level = 10 and slug = 'mathematics'
union all
select id, 'Number Systems', 1 from public.subjects where class_level = 9 and slug = 'mathematics'
union all
select id, 'Matter in Our Surroundings', 1 from public.subjects where class_level = 9 and slug = 'science';
