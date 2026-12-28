import { getStudyHubData } from "@/lib/data";
import { RoadmapsClient } from "@/components/RoadmapsClient";
import type { ClassLevel } from "@/types/study";

export const dynamic = "force-dynamic";

export default async function RoadmapsPage({
  searchParams,
}: {
  searchParams: Promise<{ class?: string }>;
}) {
  const params = await searchParams;
  const initialClass: ClassLevel = params.class === "10" ? 10 : 9;
  const { subjects, roadmapSteps } = await getStudyHubData();

  return (
    <RoadmapsClient
      subjects={subjects}
      steps={roadmapSteps}
      initialClass={initialClass}
    />
  );
}
