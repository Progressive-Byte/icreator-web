import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyHero } from "@/components/work/CaseStudyHero";
import { CaseStudyIdea } from "@/components/work/CaseStudyIdea";
import { CaseStudyMedia } from "@/components/work/CaseStudyMedia";
import { CaseStudyOverview } from "@/components/work/CaseStudyOverview";
import { CaseStudyResults } from "@/components/work/CaseStudyResults";
import { CaseStudySection } from "@/components/work/CaseStudySection";
import { CaseStudyTestimonial } from "@/components/work/CaseStudyTestimonial";
import { NextProjectCard } from "@/components/work/NextProjectCard";
import { getAllProjects, getNextProject, getProjectBySlug } from "@/lib/data";
import { createMetadata } from "@/lib/seo";

export const instant = false;

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const projects = await getAllProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return createMetadata({ title: "Case study not found", path: `/work/${slug}`, noIndex: true });
  }

  return createMetadata({
    title: project.title,
    description: project.summary,
    path: `/work/${project.slug}`,
    image: project.cover.src || undefined,
  });
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const nextProject = await getNextProject(project);

  return (
    <>
      <CaseStudyHero project={project} />

      <div className="bg-white pt-20">
        <CaseStudyOverview project={project} />
      </div>

      <div className="bg-white">
        <CaseStudySection
          className="mt-24 lg:mt-[184px]"
          eyebrow={project.challenge.eyebrow}
          title={project.challenge.title}
          description={project.challenge.description}
        />

        <CaseStudyIdea project={project} className="mt-24 lg:mt-[120px]" />

        <CaseStudySection
          className="mt-24 lg:mt-[120px]"
          eyebrow={project.narrative.eyebrow}
          title={project.narrative.title}
          description={project.narrative.description}
        />
        <CaseStudyMedia media={project.narrative.media} />

        <CaseStudySection
          className="mt-24 lg:mt-[120px]"
          eyebrow={project.launch.eyebrow}
          title={project.launch.title}
          description={project.launch.description}
        />
        <CaseStudyMedia media={project.launch.media} />

        <CaseStudyResults project={project} className="mt-24 lg:mt-[120px]" />

        <CaseStudyTestimonial testimonial={project.testimonial} />

        {nextProject ? <NextProjectCard project={nextProject} /> : null}
      </div>
    </>
  );
}
