import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import type { Project } from "@/types";

type NextProjectCardProps = {
  project: Project;
};

export function NextProjectCard({ project }: NextProjectCardProps) {
  return (
    <section className="mx-auto mt-16 w-full max-w-[1298px] px-6 lg:mt-40">
      <Reveal offset={60} amount={0.2}>
        <Link
          href={`/work/${project.slug}`}
          className="group relative block h-[360px] overflow-hidden rounded-[24px] bg-navy sm:h-[420px] lg:h-[440px]"
        >
          {project.cover.src ? (
            <Image
              src={project.cover.src}
              alt=""
              fill
              sizes="(min-width: 1280px) 1250px, 94vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
            />
          ) : (
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(135deg,#020C13_0%,#1B4D7D_100%)]"
            />
          )}
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,12,19,0.94)_0%,rgba(2,12,19,0.78)_42%,rgba(2,12,19,0.15)_100%)]"
          />

          <div className="absolute inset-0 flex flex-col justify-center p-8 sm:p-10 lg:p-12">
            <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-mist/70">
              Next project
            </p>
            <p className="mt-2 text-[16px] text-body">
              {project.sector} · {project.caseType}
            </p>
            <p className="mt-4 max-w-[620px] text-balance text-[2rem] leading-[1.05] tracking-[-0.025em] text-white sm:text-[2.5rem] lg:text-[3rem]">
              {project.title}.
            </p>

            <span className="absolute bottom-8 right-8 inline-flex h-11 items-center gap-2 rounded-lg border border-white/25 bg-white/[0.08] px-5 text-[15px] font-medium text-white backdrop-blur-md transition-colors group-hover:bg-white/[0.14]">
              View project
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </span>
          </div>
        </Link>
      </Reveal>
    </section>
  );
}
