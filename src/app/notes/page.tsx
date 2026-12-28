import { getStudyHubData } from "@/lib/data";
import { MaterialsBrowser } from "@/components/MaterialsBrowser";
import type { ClassLevel } from "@/types/study";

export const dynamic = "force-dynamic";

export default async function NotesPage({
  searchParams,
}: {
  searchParams: Promise<{ class?: string }>;
}) {
  const params = await searchParams;
  const initialClass: ClassLevel = params.class === "10" ? 10 : 9;

  const { materials, subjects, chapters } = await getStudyHubData();

  return (
    <MaterialsBrowser
      title="Maths Notes"
      subtitle="Download free chapter-wise Mathematics notes, formula sheets, and NCERT summaries."
      category="note"
      materials={materials}
      subjects={subjects}
      chapters={chapters}
      initialClass={initialClass}
    />
  );
}
