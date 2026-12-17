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
import { caseStudyDesign, caseStudyNextProject } from "@/lib/content/case-study";
import { getAllProjects, getProjectBySlug } from "@/lib/data";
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
  const data = await getProjectBySlug(slug);

  if (!data) {
    notFound();
  }

  // The page is fixed to the design; only the hero cover comes from the project's data.
  const project = { ...caseStudyDesign, cover: data.cover.src ? data.cover : caseStudyDesign.cover };
  const nextProject = caseStudyNextProject;

  return (
    <div className="font-inter">
      <CaseStudyHero project={project} />

      <CaseStudyOverview project={project} />

      <div className="bg-white">
        <section className="mx-auto w-full max-w-[1296px] px-6 pt-16 pb-20 lg:pt-[72px] lg:pb-[130px]">
          <CaseStudyHeader
            lead
            eyebrow={project.challenge.eyebrow}
            title={project.challenge.title}
            description={project.challenge.description}
          />
        </section>

        <CaseStudyIdea project={project} />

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

            <div className="flex flex-col gap-12">
              <CaseStudyHeader
                eyebrow={project.narrative.eyebrow}
                title={project.narrative.title}
                description={project.narrative.description}
              />
              <CaseStudyMedia media={project.narrative.media} variant="narrative" />
            </div>

            <div className="flex flex-col gap-12">
              <CaseStudyHeader
                eyebrow={project.launch.eyebrow}
                title={project.launch.title}
                description={project.launch.description}
              />
              <CaseStudyMedia media={project.launch.media} variant="launch" />
            </div>
          </div>
        </section>

        <CaseStudyResults
          project={project}
          className="pt-16 pb-20 lg:pt-[64px] lg:pb-[128px]"
        />

        <CaseStudyTestimonial testimonial={project.testimonial} />

        <NextProjectCard project={nextProject} />
      </div>
    </div>
  );
}
