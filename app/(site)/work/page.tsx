import { WorkCta } from "@/components/work/WorkCta";
import { WorkGrid } from "@/components/work/WorkGrid";
import { WorkHero } from "@/components/work/WorkHero";
import { getAllProjects, getShowcasesContent } from "@/lib/data";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Work",
  description:
    "Selected sci-tech brand work from iCreator: strategy, launches, PR, content and visual programmes for AI and hard-tech companies.",
  path: "/work",
});

export default async function WorkPage() {
  const [projects, content] = await Promise.all([getAllProjects(), getShowcasesContent()]);

  return (
    <>
      <WorkHero content={content} />
      <WorkGrid projects={projects} />
      <WorkCta />
    </>
  );
}
