import { getT } from "@/lib/i18n/server";
import Link from "@/components/i18n/LocaleLink";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";
import type { Project } from "@/types";

type CaseStudyHeroProps = {
  project: Project;
};

export async function CaseStudyHero({ project }: CaseStudyHeroProps) {
  const t = await getT();
  return (
    <section className="relative isolate mx-auto mt-4 w-shell overflow-hidden rounded-[24px] bg-hero-sweep px-4 pt-32 pb-24 sm:mt-7 sm:px-8 sm:pt-40 lg:mt-6 lg:min-h-[500px] lg:px-0 lg:pt-[168px] lg:pb-10">
      {/* Figma: 1248px of a 1392px hero, 1.04 times the width of the images below it. */}
      <div className="mx-auto w-full lg:w-[89.66%] lg:max-w-[1364px]">
        <div className="px-2 sm:px-4 lg:px-0">
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,720px)_minmax(0,400px)] lg:items-end lg:justify-between">
            <div>
              <Reveal offset={30}>
                <nav aria-label={t("Breadcrumb")} className="text-[14px] leading-[1.45] text-[#b5bbbf]">
                  <ol className="flex flex-wrap items-center gap-2">
                    <li>
                      <Link href="/" className="transition-colors hover:text-white">
                        {t("Home")}
                      </Link>
                    </li>
                    <li aria-hidden className="text-[#6b7378]">
                      /
                    </li>
                    <li>
                      <Link href="/work" className="transition-colors hover:text-white">
                        {t("Work")}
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
                  ...(project.heroAccent
                    ? [{ text: "", break: true }, { text: project.heroAccent, accent: true }]
                    : []),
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
      </div>
    </section>
  );
}
