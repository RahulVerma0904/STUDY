import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";
import type { Chapter, Material, RoadmapStep, Subject } from "@/types/study";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    redirect("/admin/login");
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  const [subjectsRes, chaptersRes, materialsRes, roadmapsRes] = await Promise.all([
    supabase.from("subjects").select("*").order("class_level").order("sort_order"),
    supabase.from("chapters").select("*").order("chapter_number"),
    supabase.from("materials").select("*").order("created_at", { ascending: false }),
    supabase.from("roadmap_steps").select("*").order("class_level").order("step_order"),
  ]);

  return (
    <AdminDashboardClient
      adminEmail={user.email ?? "Admin"}
      initialSubjects={(subjectsRes.data ?? []) as Subject[]}
      initialChapters={(chaptersRes.data ?? []) as Chapter[]}
      initialMaterials={(materialsRes.data ?? []) as Material[]}
      initialRoadmaps={(roadmapsRes.data ?? []) as RoadmapStep[]}
    />
  );
}
