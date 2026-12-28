import {
  SAMPLE_CHAPTERS,
  SAMPLE_MATERIALS,
  SAMPLE_ROADMAP_STEPS,
  SAMPLE_SUBJECTS,
} from "@/data/sample-data";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { Chapter, Material, RoadmapStep, Subject } from "@/types/study";

export interface StudyHubData {
  subjects: Subject[];
  chapters: Chapter[];
  materials: Material[];
  roadmapSteps: RoadmapStep[];
  usingSampleData: boolean;
}

export async function getStudyHubData(): Promise<StudyHubData> {
  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    return {
      subjects: SAMPLE_SUBJECTS,
      chapters: SAMPLE_CHAPTERS,
      materials: SAMPLE_MATERIALS,
      roadmapSteps: SAMPLE_ROADMAP_STEPS,
      usingSampleData: true,
    };
  }

  try {
    const [subjectsRes, chaptersRes, materialsRes, roadmapsRes] = await Promise.all([
      supabase.from("subjects").select("*").order("class_level").order("sort_order"),
      supabase.from("chapters").select("*").order("chapter_number"),
      supabase
        .from("materials")
        .select("*, subjects(name), chapters(name)")
        .order("created_at", { ascending: false }),
      supabase
        .from("roadmap_steps")
        .select("*, materials(title, file_url)")
        .order("class_level")
        .order("step_order"),
    ]);

    if (
      subjectsRes.error ||
      chaptersRes.error ||
      materialsRes.error ||
      roadmapsRes.error
    ) {
      return {
        subjects: SAMPLE_SUBJECTS,
        chapters: SAMPLE_CHAPTERS,
        materials: SAMPLE_MATERIALS,
        roadmapSteps: SAMPLE_ROADMAP_STEPS,
        usingSampleData: true,
      };
    }

    const subjects = (subjectsRes.data ?? []) as Subject[];
    const chapters = (chaptersRes.data ?? []) as Chapter[];

    const materials = (materialsRes.data ?? []).map((row) => {
      const subjectJoin = row.subjects as { name?: string } | null;
      const chapterJoin = row.chapters as { name?: string } | null;
      return {
        ...(row as Material),
        subject_name: subjectJoin?.name,
        chapter_name: chapterJoin?.name,
      };
    });

    const roadmapSteps = (roadmapsRes.data ?? []).map((row) => {
      const noteJoin = row.materials as { title?: string; file_url?: string } | null;
      return {
        ...(row as RoadmapStep),
        note_title: noteJoin?.title,
        note_file_url: noteJoin?.file_url,
      };
    });

    // If database is freshly created and empty, show sample data with a clear badge
    if (subjects.length === 0 && materials.length === 0) {
      return {
        subjects: SAMPLE_SUBJECTS,
        chapters: SAMPLE_CHAPTERS,
        materials: SAMPLE_MATERIALS,
        roadmapSteps: SAMPLE_ROADMAP_STEPS,
        usingSampleData: true,
      };
    }

    return {
      subjects,
      chapters,
      materials,
      roadmapSteps,
      usingSampleData: false,
    };
  } catch {
    return {
      subjects: SAMPLE_SUBJECTS,
      chapters: SAMPLE_CHAPTERS,
      materials: SAMPLE_MATERIALS,
      roadmapSteps: SAMPLE_ROADMAP_STEPS,
      usingSampleData: true,
    };
  }
}

export function formatBytes(bytes: number | null): string {
  if (!bytes || bytes <= 0) return "PDF";
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(0)} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
}
