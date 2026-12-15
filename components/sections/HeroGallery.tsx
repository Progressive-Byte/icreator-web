"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Marquee } from "@/components/ui/Marquee";
import { SPRING_LOGO } from "@/lib/motion";
import { cn } from "@/lib/utils";

type HeroGalleryProps = {
  images: string[];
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
      // Keeps moving under the pointer; the extra vertical padding leaves room for the hover zoom.
      pauseOnHover={false}
      className={cn("-my-3 py-3", reverse && "relative left-[-7.5%] w-[115%]")}
    >
      {images.map((image, index) => (
        <motion.div
          key={`${image}-${index}`}
          whileHover={reduceMotion ? undefined : { scale: 1.1 }}
          transition={SPRING_LOGO}
          className="relative size-[100px] shrink-0 overflow-hidden rounded-lg border border-white/[0.12] hover:z-10 sm:size-[180px]"
        >
          <Image
            src={`/images/hero/marquee-${image}`}
            alt=""
            fill
            sizes="(min-width: 640px) 180px, 100px"
            loading="eager"
            className="object-cover"
          />
        </motion.div>
      ))}
    </Marquee>
  );
}
