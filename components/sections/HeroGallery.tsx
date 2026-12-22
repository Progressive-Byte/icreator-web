"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Marquee } from "@/components/ui/Marquee";
import { SPRING_LOGO } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { ProjectMedia } from "@/types";

type HeroGalleryProps = {
  images: ProjectMedia[];
  reverse?: boolean;
};

export function HeroGallery({ images, reverse = false }: HeroGalleryProps) {
  const reduceMotion = useReducedMotion();

  return (
    <Marquee
      direction={reverse ? "right" : "left"}
      speed={reverse ? 30 : 35}
      gap={24}
      fade={12.5}
      // Hovering a row stops it, and the photo zooms inside its fixed rounded frame.
      pauseOnHover
      className={cn(reverse && "relative left-[-7.5%] w-[115%]")}
    >
      {images.map((image, index) => (
        <motion.div
          key={`${image.src}-${index}`}
          initial="rest"
          animate="rest"
          whileHover={reduceMotion ? undefined : "hover"}
          className="relative size-[100px] shrink-0 overflow-hidden rounded-lg border border-white/[0.12] sm:size-[180px]"
        >
          <motion.div
            variants={{ rest: { scale: 1 }, hover: { scale: 1.1 } }}
            transition={SPRING_LOGO}
            className="absolute inset-0"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 640px) 180px, 100px"
              loading="eager"
              className="object-cover"
            />
          </motion.div>
        </motion.div>
      ))}
    </Marquee>
  );
}
