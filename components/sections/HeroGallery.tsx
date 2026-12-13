import Image from "next/image";
import { Marquee } from "@/components/ui/Marquee";

type HeroGalleryProps = {
  images: string[];
  reverse?: boolean;
};

export function HeroGallery({ images, reverse = false }: HeroGalleryProps) {
  return (
    <Marquee
      direction={reverse ? "right" : "left"}
      speed={reverse ? 30 : 35}
      gap={24}
      fade={12.5}
      className={reverse ? "relative left-[-7.5%] w-[115%]" : undefined}
    >
      {images.map((image, index) => (
        <div
          key={`${image}-${index}`}
          className="relative size-[100px] shrink-0 overflow-hidden rounded-lg border border-white/[0.12] sm:size-[180px]"
        >
          <Image
            src={`/images/hero/${image}.png`}
            alt=""
            fill
            sizes="(min-width: 640px) 180px, 100px"
            className="object-cover"
          />
        </div>
      ))}
    </Marquee>
  );
}
