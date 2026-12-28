import type { Chapter, Material, RoadmapStep, Subject } from "@/types/study";

export const SAMPLE_SUBJECTS: Subject[] = [
  { id: "sub-9-math", name: "Mathematics", class_level: 9, slug: "mathematics", sort_order: 1 },
  { id: "sub-10-math", name: "Mathematics", class_level: 10, slug: "mathematics", sort_order: 1 },
];

export const SAMPLE_CHAPTERS: Chapter[] = [
  // Class 9 Maths (Part 1 & Part 2)
  { id: "ch-9-math-1", subject_id: "sub-9-math", name: "Orienting Yourself: The Use of Coordinates", chapter_number: 1 },
  { id: "ch-9-math-2", subject_id: "sub-9-math", name: "Introduction to Linear Polynomials", chapter_number: 2 },
  { id: "ch-9-math-3", subject_id: "sub-9-math", name: "The World of Numbers", chapter_number: 3 },
  { id: "ch-9-math-4", subject_id: "sub-9-math", name: "Exploring Algebraic Identities", chapter_number: 4 },
  { id: "ch-9-math-5", subject_id: "sub-9-math", name: "I'm Up and Down, and Round and Round", chapter_number: 5 },
  { id: "ch-9-math-6", subject_id: "sub-9-math", name: "Measuring Space: Perimeter and Area", chapter_number: 6 },
  { id: "ch-9-math-7", subject_id: "sub-9-math", name: "The Mathematics of Maybe: Introduction to Probability", chapter_number: 7 },
  { id: "ch-9-math-8", subject_id: "sub-9-math", name: "Predicting What Comes Next? Exploring Sequences and Progressions", chapter_number: 8 },
  { id: "ch-9-math-9", subject_id: "sub-9-math", name: "Propositions and their Converses", chapter_number: 9 },
  { id: "ch-9-math-10", subject_id: "sub-9-math", name: "How Quantities Combine: Understanding Data", chapter_number: 10 },
  { id: "ch-9-math-11", subject_id: "sub-9-math", name: "The World of Algorithms", chapter_number: 11 },
  { id: "ch-9-math-12", subject_id: "sub-9-math", name: "Quadrilaterals", chapter_number: 12 },
  { id: "ch-9-math-13", subject_id: "sub-9-math", name: "Two Variables, One Line", chapter_number: 13 },
  { id: "ch-9-math-14", subject_id: "sub-9-math", name: "Math of Space: Surface Area and Volume", chapter_number: 14 },
  // Class 10 Maths
  { id: "ch-10-math-1", subject_id: "sub-10-math", name: "Real Numbers", chapter_number: 1 },
  { id: "ch-10-math-2", subject_id: "sub-10-math", name: "Polynomials", chapter_number: 2 },
  { id: "ch-10-math-3", subject_id: "sub-10-math", name: "Pair of Linear Equations in Two Variables", chapter_number: 3 },
  { id: "ch-10-math-4", subject_id: "sub-10-math", name: "Quadratic Equations", chapter_number: 4 },
  { id: "ch-10-math-5", subject_id: "sub-10-math", name: "Arithmetic Progressions", chapter_number: 5 },
  { id: "ch-10-math-6", subject_id: "sub-10-math", name: "Triangles", chapter_number: 6 },
  { id: "ch-10-math-7", subject_id: "sub-10-math", name: "Coordinate Geometry", chapter_number: 7 },
  { id: "ch-10-math-8", subject_id: "sub-10-math", name: "Introduction to Trigonometry", chapter_number: 8 },
  { id: "ch-10-math-9", subject_id: "sub-10-math", name: "Some Applications of Trigonometry", chapter_number: 9 },
  { id: "ch-10-math-10", subject_id: "sub-10-math", name: "Circles", chapter_number: 10 },
  { id: "ch-10-math-11", subject_id: "sub-10-math", name: "Areas Related to Circles", chapter_number: 11 },
  { id: "ch-10-math-12", subject_id: "sub-10-math", name: "Surface Areas and Volumes", chapter_number: 12 },
  { id: "ch-10-math-13", subject_id: "sub-10-math", name: "Statistics", chapter_number: 13 },
  { id: "ch-10-math-14", subject_id: "sub-10-math", name: "Probability", chapter_number: 14 },
];

export const SAMPLE_MATERIALS: Material[] = [];

export const SAMPLE_ROADMAP_STEPS: RoadmapStep[] = [];
