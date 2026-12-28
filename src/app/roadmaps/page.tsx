import { getStudyHubData } from "@/lib/data";
import { RoadmapsClient } from "@/components/RoadmapsClient";

export const dynamic = "force-dynamic";

export default async function RoadmapsPage() {
  const { subjects, roadmapSteps, usingSampleData } = await getStudyHubData();

  return (
    <RoadmapsClient
      subjects={subjects}
      steps={roadmapSteps}
      usingSampleData={usingSampleData}
    />
  );
}
