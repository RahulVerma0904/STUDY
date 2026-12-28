import { getStudyHubData } from "@/lib/data";
import { MaterialsBrowser } from "@/components/MaterialsBrowser";

export const dynamic = "force-dynamic";

export default async function QuestionPapersPage() {
  const { materials, subjects, chapters, usingSampleData } = await getStudyHubData();

  return (
    <MaterialsBrowser
      title="Question Papers"
      subtitle="Practice with sample papers, unit tests, half-yearly, and annual exam papers."
      category="question_paper"
      materials={materials}
      subjects={subjects}
      chapters={chapters}
      usingSampleData={usingSampleData}
    />
  );
}
