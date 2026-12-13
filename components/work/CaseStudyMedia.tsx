import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import type { ProjectMedia } from "@/types";

type CaseStudyMediaProps = {
  media: ProjectMedia[];
  className?: string;
};

export function CaseStudyMedia({ media, className }: CaseStudyMediaProps) {
  const single = media.length === 1;

  return (
    <div className={cn("mx-auto mt-10 w-full max-w-[1298px] px-6", className)}>
      <div className={cn("grid gap-6", !single && "md:grid-cols-2")}>
        {media.map((item, index) => (
          <Reveal
            key={`${item.src}-${index}`}
            offset={60}
            delay={index * 0.06}
            amount={0.15}
            className={cn(
              "relative overflow-hidden rounded-[18px] bg-surface",
              single ? "aspect-[16/9]" : "aspect-[4/3]",
            )}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes={
                single ? "(min-width: 1280px) 1250px, 94vw" : "(min-width: 768px) 50vw, 94vw"
              }
              className="object-cover"
            />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
