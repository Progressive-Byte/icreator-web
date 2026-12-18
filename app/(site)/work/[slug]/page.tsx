import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyHero } from "@/components/work/CaseStudyHero";
import { CaseStudyIdea } from "@/components/work/CaseStudyIdea";
import { CaseStudyMedia } from "@/components/work/CaseStudyMedia";
import { CaseStudyOverview } from "@/components/work/CaseStudyOverview";
import { CaseStudyResults } from "@/components/work/CaseStudyResults";
import { CaseStudyHeader } from "@/components/work/CaseStudySection";
import { CaseStudyTestimonial } from "@/components/work/CaseStudyTestimonial";
import { NextProjectCard } from "@/components/work/NextProjectCard";
import { FigmaImage } from "@/components/ui/FigmaImage";
import { Reveal } from "@/components/ui/Reveal";
import { getAllProjects, getNextProject, getProjectBySlug } from "@/lib/data";
import type { Project } from "@/types";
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

  // Everything below comes from the project's own record (edited in /admin/projects).
  // Sections an editor left empty are skipped rather than rendered as empty blocks.
  const nextProject = await getNextProject(project);
  const hasStory = (story: Pick<Project["challenge"], "title" | "description">) =>
    Boolean(story.title || story.description);
  const showOverview = project.facts.length > 0 || project.highlights.length > 0;
  const showIdea = Boolean(project.idea.quote || project.idea.description || project.idea.steps.length);
  const showNarrative = hasStory(project.narrative) || project.narrative.media.length > 0;
  const showLaunch = hasStory(project.launch) || project.launch.media.length > 0;
  const showWork = Boolean(project.workLead?.src) || showNarrative || showLaunch;
  const showResults = hasStory(project.results) || project.results.metrics.length > 0;

  return (
    <div className="font-inter">
      <CaseStudyHero project={project} />

      {showOverview ? <CaseStudyOverview project={project} /> : null}

      <div className="bg-white">
        {hasStory(project.challenge) ? (
          <section className="mx-auto w-full max-w-[1296px] px-6 pt-16 pb-20 lg:pt-[72px] lg:pb-[130px]">
            <CaseStudyHeader
              lead
              eyebrow={project.challenge.eyebrow}
              title={project.challenge.title}
              description={project.challenge.description}
            />
          </section>
        ) : null}

        {showIdea ? <CaseStudyIdea project={project} /> : null}

        {showWork ? (
          <section
            aria-label="The work"
            className="mx-auto w-full max-w-[1296px] px-6 pt-16 pb-10 lg:pt-[128px] lg:pb-[64px]"
          >
            <div className="flex flex-col gap-16 lg:gap-[96px]">
              {project.workLead?.src ? (
                <Reveal
                  offset={60}
                  amount={0.15}
                  className="relative aspect-[16/9] overflow-hidden rounded-[14px] bg-surface lg:aspect-[1248/700]"
                >
                  <FigmaImage
                    src={project.workLead.src}
                    alt={project.workLead.alt}
                    crop={project.workLead.crop}
                    sizes="(min-width: 1280px) 1248px, 94vw"
                  />
                </Reveal>
              ) : null}

              {showNarrative ? (
                <div className="flex flex-col gap-12">
                  <CaseStudyHeader
                    eyebrow={project.narrative.eyebrow}
                    title={project.narrative.title}
                    description={project.narrative.description}
                  />
                  {project.narrative.media.length > 0 ? (
                    <CaseStudyMedia media={project.narrative.media} variant="narrative" />
                  ) : null}
                </div>
              ) : null}

              {showLaunch ? (
                <div className="flex flex-col gap-12">
                  <CaseStudyHeader
                    eyebrow={project.launch.eyebrow}
                    title={project.launch.title}
                    description={project.launch.description}
                  />
                  {project.launch.media.length > 0 ? (
                    <CaseStudyMedia media={project.launch.media} variant="launch" />
                  ) : null}
                </div>
              ) : null}
            </div>
          </section>
        ) : null}

        {showResults ? (
          <CaseStudyResults
            project={project}
            className="pt-16 pb-20 lg:pt-[64px] lg:pb-[128px]"
          />
        ) : null}

        {project.testimonial.quote ? (
          <CaseStudyTestimonial testimonial={project.testimonial} />
        ) : null}

        {nextProject ? <NextProjectCard project={nextProject} /> : null}
      </div>
    </div>
  );
}
