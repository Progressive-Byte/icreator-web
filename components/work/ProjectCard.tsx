import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  project: Project;
  featured?: boolean;
  priority?: boolean;
  /** Overrides the image ratio (e.g. "aspect-[4/3]" in the service pages). */
  aspectClassName?: string;
  className?: string;
};

export function ProjectCard({
  project,
  featured = false,
  priority = false,
  aspectClassName,
  className,
}: ProjectCardProps) {
  return (
    <article className={cn("group", className)}>
      <Link
        href={`/work/${project.slug}`}
        className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <div
          className={cn(
            "relative overflow-hidden rounded-[18px] bg-surface shadow-[0_20px_40px_-16px_rgba(3,13,20,0.12)]",
            aspectClassName ?? (featured ? "aspect-[16/10] lg:aspect-[2.4/1]" : "aspect-[16/9]"),
          )}
        >
          {project.cover.src ? (
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              fill
              priority={priority}
              sizes={
                featured
                  ? "(min-width: 1280px) 1248px, 94vw"
                  : "(min-width: 768px) 50vw, 94vw"
              }
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
            />
          ) : (
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(135deg,#0B1A26_0%,#1B4D7D_100%)]"
            />
          )}
        </div>

        <p className="mt-6 text-[15px] leading-none text-ink-muted">
          {project.sector} · {project.caseType}
        </p>

        <h2 className="mt-2 text-balance text-[1.75rem] font-normal tracking-[-0.02em] text-ink transition-colors group-hover:text-accent-strong sm:text-[2rem]">
          {project.title}
        </h2>

        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="inline-flex h-8 items-center rounded-full border border-ink/15 px-3.5 text-[13px] font-medium leading-none text-ink-soft"
            >
              {tag}
            </li>
          ))}
        </ul>

        <p className="mt-4 inline-flex items-center gap-2 text-[17px] font-medium leading-none text-[#0A8FE8]">
          {featured ? "Read the full case" : project.resultLine}
          {featured ? (
            <ArrowRight
              aria-hidden
              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
            />
          ) : null}
        </p>
      </Link>
    </article>
  );
}
