import { getStudyHubData } from "@/lib/data";
import { HomeClient } from "@/components/HomeClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { materials } = await getStudyHubData();
  return <HomeClient materials={materials} />;
}
