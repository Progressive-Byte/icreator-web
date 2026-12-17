import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { FigmaImage } from "@/components/ui/FigmaImage";
import { Reveal } from "@/components/ui/Reveal";
import type { Project } from "@/types";

type NextProjectCardProps = {
  project: Pick<Project, "slug" | "title" | "sector" | "caseType" | "cover">;
};

export function NextProjectCard({ project }: NextProjectCardProps) {
  return (
    <section className="mx-auto w-full max-w-[1296px] px-6 pt-16 pb-16 lg:pt-[128px] lg:pb-[64px]">
      <Reveal offset={60} amount={0.2}>
        <Link
          href={`/work/${project.slug}`}
          className="group relative block h-[360px] overflow-hidden rounded-[24px] bg-navy sm:h-[420px]"
        >
          {project.cover.src ? (
            // The cover's crop is framed for the case-study hero (1312×660); this card is much
            // wider (1248×420), so fill it with object-cover instead to avoid stretching.
            <FigmaImage
              src={project.cover.src}
              alt=""
              sizes="(min-width: 1280px) 1248px, 94vw"
              className="object-[50%_56.36%] transition-transform duration-700 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
            />
          ) : (
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(135deg,#020C13_0%,#1B4D7D_100%)]"
            />
          )}
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,12,19,0.1)_0%,rgba(2,12,19,0.85)_100%)]"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,12,19,0.8)_0%,rgba(2,12,19,0)_62%)]"
          />

          <div className="absolute inset-0 flex items-end justify-between gap-8 p-8 sm:p-10 lg:gap-16 lg:p-12">
            <div className="flex min-w-0 flex-col gap-3">
              <p className="text-[12px] font-medium uppercase leading-none tracking-[0.16em] text-[#eaeaea]">
                Next project
              </p>
              <p className="text-[14px] leading-[1.45] text-body">
                {project.sector} · {project.caseType}
              </p>
              <p className="max-w-[560px] text-[2rem] leading-none tracking-[-0.025em] text-white sm:text-[2.5rem] lg:text-[4rem]">
                {project.title}.
              </p>
            </div>

            <span className="inline-flex h-[46px] shrink-0 items-center gap-2 rounded-lg border border-white/[0.16] bg-white/[0.07] px-[22px] text-[15px] font-semibold leading-none text-white backdrop-blur-[24px] transition-colors group-hover:bg-white/[0.14]">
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
