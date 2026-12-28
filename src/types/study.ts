export type ClassLevel = 9 | 10;

export type MaterialCategory = "note" | "question_paper" | "pyq";

export type PaperType = "sample" | "unit_test" | "half_yearly" | "annual";

export type LanguageCode = "en" | "hi" | "both";

export interface Subject {
  id: string;
  name: string;
  class_level: ClassLevel;
  slug: string;
  sort_order: number;
  created_at?: string;
}

export interface Chapter {
  id: string;
  subject_id: string;
  name: string;
  chapter_number: number;
  created_at?: string;
}

export interface Material {
  id: string;
  title: string;
  category: MaterialCategory;
  class_level: ClassLevel;
  subject_id: string;
  chapter_id: string | null;
  year: number | null;
  paper_type: PaperType | null;
  language: LanguageCode;
  file_path: string;
  file_url: string;
  file_size: number | null;
  is_sample: boolean;
  created_at: string;
  // Joined optional fields
  subject_name?: string;
  chapter_name?: string;
}

export interface RoadmapStep {
  id: string;
  class_level: ClassLevel;
  subject_id: string;
  step_order: number;
  title: string;
  description: string | null;
  note_id: string | null;
  video_url: string | null;
  created_at?: string;
  // Joined optional fields
  note_title?: string;
  note_file_url?: string;
}

export const CHANNEL_URL =
  "https://www.youtube.com/channel/UCwixDHUXyTkvMLrsWe9mMYQ";
export const CHANNEL_HANDLE = "@StudySetuClass9-10";
export const CHANNEL_NAME = "StudySetu - 9th & 10th";

export const PAPER_TYPE_LABELS: Record<PaperType, string> = {
  sample: "Sample Paper",
  unit_test: "Unit Test",
  half_yearly: "Half-Yearly",
  annual: "Annual Exam",
};

export const CATEGORY_LABELS: Record<MaterialCategory, string> = {
  note: "Notes",
  question_paper: "Question Paper",
  pyq: "PYQ",
};

export const LANGUAGE_LABELS: Record<LanguageCode, string> = {
  en: "English",
  hi: "Hindi",
  both: "Hindi + English",
};
