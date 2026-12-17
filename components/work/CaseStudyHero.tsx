import Link from "next/link";
import { FigmaImage } from "@/components/ui/FigmaImage";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";
import type { Project } from "@/types";

type CaseStudyHeroProps = {
  project: Project;
};

export function CaseStudyHero({ project }: CaseStudyHeroProps) {
  return (
    <section className="relative isolate mx-auto mt-4 w-shell overflow-hidden rounded-[24px] bg-hero-sweep px-4 pt-32 pb-4 sm:mt-7 sm:px-8 sm:pt-40 sm:pb-8 lg:mt-6 lg:px-10 lg:pt-[168px] lg:pb-10">
      <div className="mx-auto flex w-full max-w-[1312px] flex-col gap-10 lg:gap-16">
        <div className="px-2 sm:px-4 lg:px-8">
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,720px)_minmax(0,400px)] lg:items-end lg:justify-between">
            <div>
              <Reveal offset={30}>
                <nav aria-label="Breadcrumb" className="text-[14px] leading-[1.45] text-[#b5bbbf]">
                  <ol className="flex flex-wrap items-center gap-2">
                    <li>
                      <Link href="/" className="transition-colors hover:text-white">
                        Home
                      </Link>
                    </li>
                    <li aria-hidden className="text-[#6b7378]">
                      /
                    </li>
                    <li>
                      <Link href="/work" className="transition-colors hover:text-white">
                        Work
                      </Link>
                    </li>
                    <li aria-hidden className="text-[#6b7378]">
                      /
                    </li>
                    <li aria-current="page" className="text-white">
                      {project.caseType}
                    </li>
                  </ol>
                </nav>
              </Reveal>

              <TextReveal
                as="h1"
                delay={0.1}
                stagger={0.01}
                segments={[
                  { text: project.heroTitle },
                  { text: "", break: true },
                  { text: project.heroAccent, accent: true },
                ]}
                className="mt-6 text-[2.75rem] font-normal leading-none tracking-[-0.04em] text-white sm:text-[3.75rem] lg:text-[4.5rem]"
              />
            </div>

            <Reveal offset={40} delay={0.2} className="flex flex-col gap-5">
              <p className="text-[14px] leading-[1.45] text-white">
                {project.sector} · {project.caseType}
              </p>
              <p className="max-w-[400px] text-[18px] font-light leading-[1.4] text-body">
                {project.summary}
              </p>

              <ul className="flex flex-wrap gap-2">
                {project.heroTags.map((tag) => (
                  <li
                    key={tag}
                    className="inline-flex h-[27px] items-center rounded-full border border-white/90 bg-[#020c13]/40 px-3 text-[13px] font-normal leading-none text-white"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        <Reveal offset={80} blur delay={0.15} amount={0.15}>
          <div className="relative aspect-[16/10] overflow-hidden rounded-[16px] bg-navy-deep sm:aspect-[16/9] lg:aspect-[1312/660]">
            {project.cover.src ? (
              <FigmaImage
                src={project.cover.src}
                alt={project.cover.alt}
                crop={project.cover.crop}
                priority
                sizes="(min-width: 1440px) 1312px, 92vw"
              />
            ) : (
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(135deg,#020C13_0%,#1B4D7D_100%)]"
              />
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
