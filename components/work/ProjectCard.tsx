import { T } from "@/components/i18n/LocaleProvider";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "@/components/i18n/LocaleLink";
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
            "relative overflow-hidden rounded-[14px] bg-surface shadow-[0_20px_40px_-16px_rgba(3,13,20,0.12)]",
            aspectClassName ?? (featured ? "aspect-[16/10] lg:aspect-[2.4/1]" : "aspect-[4/3]"),
          )}
        >
          {project.cover.src ? (
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              quality={90}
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

          {project.imageTags.length > 0 ? (
            <>
              {/* Keeps the white labels readable on bright covers. */}
              <div
                aria-hidden
                className="absolute inset-x-0 top-0 h-28 bg-[linear-gradient(180deg,rgba(2,12,19,0.5)_0%,rgba(2,12,19,0)_100%)]"
              />
              <ul className="absolute inset-x-4 top-4 flex flex-wrap gap-2 sm:inset-x-6 sm:top-[18px] sm:gap-3">
                {project.imageTags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-white/40 bg-white/10 px-2.5 py-2 text-[12px] leading-none tracking-[-0.02em] text-white backdrop-blur-[6px]"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </div>

        <p className="mt-5 text-[14px] leading-[1.45] text-ink-muted">
          {project.sector} · {project.caseType}
        </p>

        <h2 className="mt-2.5 text-balance text-[24px] font-normal leading-[1.2] tracking-[-0.01em] text-navy transition-colors group-hover:text-[#0071d6] lg:text-[28px]">
          {project.title}
        </h2>

        <ul className="mt-2.5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-navy/20 px-3 py-1.5 text-[13px] leading-none text-ink-muted"
            >
              {tag}
            </li>
          ))}
        </ul>

        <p className="mt-4 inline-flex items-center gap-2 text-copy font-medium text-[#0071d6]">
          {featured ? <T>Read the full case</T> : project.resultLine}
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
