-- StudySetu - Maths-Only Starter Seed Data (Optional)
-- Run this in Supabase SQL Editor after schema.sql to pre-create Class 9 & 10 Mathematics and starter chapters.

insert into public.subjects (name, class_level, slug, sort_order) values
  ('Mathematics', 9, 'mathematics', 1),
  ('Mathematics', 10, 'mathematics', 1)
on conflict (class_level, slug) do nothing;

-- Starter Class 9 Mathematics chapters (Part 1 & Part 2)
insert into public.chapters (subject_id, name, chapter_number)
select id, 'Orienting Yourself: The Use of Coordinates', 1 from public.subjects where class_level = 9 and slug = 'mathematics'
union all
select id, 'Introduction to Linear Polynomials', 2 from public.subjects where class_level = 9 and slug = 'mathematics'
union all
select id, 'The World of Numbers', 3 from public.subjects where class_level = 9 and slug = 'mathematics'
union all
select id, 'Exploring Algebraic Identities', 4 from public.subjects where class_level = 9 and slug = 'mathematics'
union all
select id, 'I''m Up and Down, and Round and Round', 5 from public.subjects where class_level = 9 and slug = 'mathematics'
union all
select id, 'Measuring Space: Perimeter and Area', 6 from public.subjects where class_level = 9 and slug = 'mathematics'
union all
select id, 'The Mathematics of Maybe: Introduction to Probability', 7 from public.subjects where class_level = 9 and slug = 'mathematics'
union all
select id, 'Predicting What Comes Next? Exploring Sequences and Progressions', 8 from public.subjects where class_level = 9 and slug = 'mathematics'
union all
select id, 'Propositions and their Converses', 9 from public.subjects where class_level = 9 and slug = 'mathematics'
union all
select id, 'How Quantities Combine: Understanding Data', 10 from public.subjects where class_level = 9 and slug = 'mathematics'
union all
select id, 'The World of Algorithms', 11 from public.subjects where class_level = 9 and slug = 'mathematics'
union all
select id, 'Quadrilaterals', 12 from public.subjects where class_level = 9 and slug = 'mathematics'
union all
select id, 'Two Variables, One Line', 13 from public.subjects where class_level = 9 and slug = 'mathematics'
union all
select id, 'Math of Space: Surface Area and Volume', 14 from public.subjects where class_level = 9 and slug = 'mathematics'
union all
-- Starter Class 10 Mathematics chapters
select id, 'Real Numbers', 1 from public.subjects where class_level = 10 and slug = 'mathematics'
union all
select id, 'Polynomials', 2 from public.subjects where class_level = 10 and slug = 'mathematics'
union all
select id, 'Pair of Linear Equations in Two Variables', 3 from public.subjects where class_level = 10 and slug = 'mathematics'
union all
select id, 'Quadratic Equations', 4 from public.subjects where class_level = 10 and slug = 'mathematics'
union all
select id, 'Arithmetic Progressions', 5 from public.subjects where class_level = 10 and slug = 'mathematics'
union all
select id, 'Triangles', 6 from public.subjects where class_level = 10 and slug = 'mathematics'
union all
select id, 'Coordinate Geometry', 7 from public.subjects where class_level = 10 and slug = 'mathematics'
union all
select id, 'Introduction to Trigonometry', 8 from public.subjects where class_level = 10 and slug = 'mathematics'
union all
select id, 'Some Applications of Trigonometry', 9 from public.subjects where class_level = 10 and slug = 'mathematics'
union all
select id, 'Circles', 10 from public.subjects where class_level = 10 and slug = 'mathematics'
union all
select id, 'Areas Related to Circles', 11 from public.subjects where class_level = 10 and slug = 'mathematics'
union all
select id, 'Surface Areas and Volumes', 12 from public.subjects where class_level = 10 and slug = 'mathematics'
union all
select id, 'Statistics', 13 from public.subjects where class_level = 10 and slug = 'mathematics'
union all
select id, 'Probability', 14 from public.subjects where class_level = 10 and slug = 'mathematics';
