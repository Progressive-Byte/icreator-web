"use client";

import { useT } from "@/components/i18n/LocaleProvider";
import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

type LandingFilmProps = {
  cover: string;
  src: string;
  label?: string;
  className?: string;
};

/**
 * The hero "image or film" of landing page 1: the still under a 54% black veil with the
 * frosted play button. A click plays the showreel in place with sound; at the end it
 * returns to the still.
 */
export function LandingFilm({ cover, src, label: givenLabel, className }: LandingFilmProps) {
  const t = useT();
  const label = givenLabel ?? t("iCreator showreel");
  const [playing, setPlaying] = useState(false);

  return (
    <div
      className={cn(
        "group/film relative w-full overflow-hidden rounded-[16px] bg-[#020c13]",
        className,
      )}
    >
      {playing ? (
        <video
          src={src}
          autoPlay
          controls
          playsInline
          aria-label={label}
          className="absolute inset-0 size-full bg-black object-cover"
          onEnded={() => setPlaying(false)}
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={t("Play {video}", { video: label })}
          className="absolute inset-0 cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
        >
          <span className="absolute inset-0 transition-transform duration-700 ease-out group-hover/film:scale-[1.03] motion-reduce:transition-none">
            <Image
              src={cover}
              alt=""
              fill
              priority
              sizes="(min-width: 1100px) 1009px, 92vw"
              className="object-cover"
            />
          </span>
          <span className="absolute inset-0 bg-black/[0.54] transition-colors duration-500 group-hover/film:bg-black/45" />

          <span className="absolute top-1/2 left-1/2 size-12 -translate-x-1/2 -translate-y-1/2 sm:size-[73.81px]">
            <span className="dot-ping absolute inset-0 rounded-full bg-white/25 motion-reduce:hidden" aria-hidden />
            <span className="relative flex size-full items-center justify-center rounded-full border border-white/30 bg-white/[0.16] backdrop-blur-[12px] transition-[scale,background-color] duration-300 ease-out group-hover/film:scale-110 group-hover/film:bg-white/25 motion-reduce:transition-none">
              <svg viewBox="0 0 73.8119 73.8119" className="size-full" aria-hidden>
                <path
                  d="M49.7815 34.3546C51.6772 35.5273 51.6772 38.2846 49.7815 39.4573L37.4842 47.0643C35.4856 48.3006 32.9059 46.863 32.9059 44.513V29.2989C32.9059 26.9488 35.4856 25.5113 37.4842 26.7476L49.7815 34.3546Z"
                  fill="white"
                />
              </svg>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
