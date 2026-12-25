import { getT } from "@/lib/i18n/server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyHero } from "@/components/work/CaseStudyHero";
import { ProjectGallery } from "@/components/work/ProjectGallery";
import { getAllProjects, getProjectBySlug } from "@/lib/data";
import { createLocalizedMetadata } from "@/lib/i18n/metadata";

export const instant = false;

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const projects = await getAllProjects();
  // Cache Components needs at least one param to build; with no projects the page just 404s.
  if (projects.length === 0) return [{ slug: "__placeholder__" }];
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return createLocalizedMetadata({ title: "Case study not found", path: `/work/${slug}`, noIndex: true });
  }

  return createLocalizedMetadata({
    title: project.title,
    description: project.summary,
    path: `/work/${project.slug}`,
    image: project.cover.src || undefined,
  });
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const t = await getT();
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  // Everything here comes from the project's own record (edited in /admin/projects).
  return (
    <>
      <CaseStudyHero project={project} />
      {project.gallery.length > 0 ? (
        <section aria-label={t("Project images")} className="bg-white pt-6 pb-4 sm:pt-10 lg:pb-24">
          {/* Figma: 1200px beside a 1392px hero (83.6% of the page), growing to the 1312px of the
              About page hero image on large screens. */}
          <ProjectGallery
            images={project.gallery}
            title={project.title}
            className="mx-auto w-shell sm:px-8 lg:w-[83.62%] lg:max-w-[1312px] lg:px-0"
          />
        </section>
      ) : null}
    </>
  );
}
