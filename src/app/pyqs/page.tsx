import { getStudyHubData } from "@/lib/data";
import { MaterialsBrowser } from "@/components/MaterialsBrowser";
import type { ClassLevel } from "@/types/study";

export const dynamic = "force-dynamic";

export default async function PyqsPage({
  searchParams,
}: {
  searchParams: Promise<{ class?: string }>;
}) {
  const params = await searchParams;
  const initialClass: ClassLevel = params.class === "10" ? 10 : 9;
  const { materials, subjects, chapters } = await getStudyHubData();

  return (
    <MaterialsBrowser
      title="Maths PYQs"
      subtitle="Class 9 & 10 Mathematics previous year question papers organized by class and year."
      category="pyq"
      materials={materials}
      subjects={subjects}
      chapters={chapters}
      initialClass={initialClass}
    />
  );
}
