import { getStudyHubData } from "@/lib/data";
import { MaterialsBrowser } from "@/components/MaterialsBrowser";
import type { ClassLevel } from "@/types/study";

export const dynamic = "force-dynamic";

export default async function QuestionPapersPage({
  searchParams,
}: {
  searchParams: Promise<{ class?: string }>;
}) {
  const params = await searchParams;
  const initialClass: ClassLevel = params.class === "10" ? 10 : 9;
  const { materials, subjects, chapters } = await getStudyHubData();

  return (
    <MaterialsBrowser
      title="Maths Question Papers"
      subtitle="Practice with Maths sample papers, unit tests, half-yearly, and annual exam papers."
      category="question_paper"
      materials={materials}
      subjects={subjects}
      chapters={chapters}
      initialClass={initialClass}
    />
  );
}
