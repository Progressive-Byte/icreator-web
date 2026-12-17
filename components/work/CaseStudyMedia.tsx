import { FigmaImage } from "@/components/ui/FigmaImage";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import type { ProjectMedia } from "@/types";

type CaseStudyMediaProps = {
  media: ProjectMedia[];
  variant?: "narrative" | "launch";
  className?: string;
};

export function CaseStudyMedia({ media, variant = "narrative", className }: CaseStudyMediaProps) {
  const single = media.length === 1;
  const launch = variant === "launch";

  return (
    <div className={cn("w-full", className)}>
      <div
        className={cn(
          "grid gap-6",
          !single && (launch ? "md:grid-cols-[2fr_1fr]" : "md:grid-cols-2"),
        )}
      >
        {media.map((item, index) => (
          <Reveal
            key={`${item.src}-${index}`}
            offset={60}
            delay={index * 0.06}
            amount={0.15}
            className={cn(
              "relative overflow-hidden rounded-[14px] bg-surface",
              single
                ? "aspect-[16/9]"
                : launch
                  ? "aspect-[16/10] lg:aspect-auto lg:h-[420px]"
                  : "aspect-[612/460]",
            )}
          >
            <FigmaImage
              src={item.src}
              alt={item.alt}
              crop={item.crop}
              sizes={
                single
                  ? "(min-width: 1280px) 1248px, 94vw"
                  : launch
                    ? "(min-width: 1024px) 816px, 94vw"
                    : "(min-width: 768px) 50vw, 94vw"
              }
            />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
