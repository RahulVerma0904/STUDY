import { getStudyHubData } from "@/lib/data";
import { MaterialsBrowser } from "@/components/MaterialsBrowser";

export const dynamic = "force-dynamic";

export default async function PyqsPage() {
  const { materials, subjects, chapters, usingSampleData } = await getStudyHubData();

  return (
    <MaterialsBrowser
      title="Maths PYQs"
      subtitle="Class 9 & 10 Mathematics previous year question papers organized by class and year."
      category="pyq"
      materials={materials}
      subjects={subjects}
      chapters={chapters}
      usingSampleData={usingSampleData}
    />
  );
}
