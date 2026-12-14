import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";
import type { Project } from "@/types";

type CaseStudyHeroProps = {
  project: Project;
};

export function CaseStudyHero({ project }: CaseStudyHeroProps) {
  return (
    <section className="relative isolate mx-auto mt-4 w-[calc(100%-2rem)] overflow-hidden rounded-[24px] bg-navy pb-4 sm:mt-7 sm:w-[97%] lg:pb-6">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(720px 380px at 50% 120px, rgba(27, 77, 125, 0.38), transparent 100%)",
        }}
      />

      <div className="mx-auto w-full max-w-[1298px] px-6 pt-36 sm:pt-40 lg:pt-[164px]">
        <Reveal offset={30}>
          <nav aria-label="Breadcrumb" className="text-[15px] text-body">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden className="text-mist/40">
                /
              </li>
              <li>
                <Link href="/work" className="transition-colors hover:text-white">
                  Work
                </Link>
              </li>
              <li aria-hidden className="text-mist/40">
                /
              </li>
              <li aria-current="page" className="text-mist/80">
                {project.caseType}
              </li>
            </ol>
          </nav>
        </Reveal>

        <div className="mt-7 grid gap-10 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.72fr)] lg:gap-16">
          <TextReveal
            as="h1"
            delay={0.1}
            stagger={0.01}
            segments={[
              { text: project.heroTitle },
              { text: "", break: true },
              { text: project.heroAccent, accent: true },
            ]}
            className="text-balance text-[2.75rem] font-normal leading-[1.0] tracking-[-0.035em] text-white sm:text-[3.75rem] lg:text-[5rem]"
          />

          <div className="lg:pt-1">
            <Reveal offset={40} delay={0.2}>
              <p className="text-[16px] text-body">
                {project.sector} · {project.caseType}
              </p>
              <p className="mt-4 max-w-[420px] text-[18px] font-light leading-[1.4] text-body sm:text-[20px]">
                {project.summary}
              </p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {project.heroTags.map((tag) => (
                  <li
                    key={tag}
                    className="inline-flex h-[34px] items-center rounded-full border border-white/20 px-4 text-[13px] font-medium leading-none text-white/85"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        <Reveal
          offset={80}
          blur
          delay={0.15}
          amount={0.15}
          className="mt-12 lg:mt-[140px]"
        >
          <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-navy-deep sm:aspect-[2.3/1]">
            {project.cover.src ? (
              <Image
                src={project.cover.src}
                alt={project.cover.alt}
                fill
                priority
                sizes="(min-width: 1280px) 1250px, 96vw"
                className="object-cover"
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
