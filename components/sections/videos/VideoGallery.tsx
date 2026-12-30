"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { useT } from "@/components/i18n/LocaleProvider";
import { shellClass } from "@/components/sections/shared/primitives";
import { cn } from "@/lib/utils";
import type { VideoCategory, VideoItem } from "@/types";
import { VideoDialog } from "./VideoDialog";

/** The categories with their videos, four in a row as on the former site. */
export function VideoGallery({ categories }: { categories: VideoCategory[] }) {
  const [playing, setPlaying] = useState<VideoItem | null>(null);

  return (
    <div className={cn(shellClass, "flex flex-col gap-20 lg:gap-28")}>
      {categories.map((category, index) => (
        <section key={index} aria-labelledby={`videos-${index}`}>
          <h2
            id={`videos-${index}`}
            className="text-balance text-center text-[1.5rem] font-bold uppercase leading-[1.2] text-navy sm:text-[1.75rem] lg:text-[2.125rem]"
          >
            {category.title}
          </h2>
          {category.text ? (
            <p className="mx-auto mt-2 max-w-[640px] text-balance text-center text-[15px] leading-[1.5] text-ink-muted">
              {category.text}
            </p>
          ) : null}
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:mt-10 lg:grid-cols-4">
            {category.videos.map((video, position) => (
              <li key={position}>
                <VideoCard video={video} onPlay={() => setPlaying(video)} />
              </li>
            ))}
          </ul>
        </section>
      ))}
      {playing ? <VideoDialog video={playing} onClose={() => setPlaying(null)} /> : null}
    </div>
  );
}

function VideoCard({ video, onPlay }: { video: VideoItem; onPlay: () => void }) {
  const t = useT();
  return (
    <button
      type="button"
      onClick={onPlay}
      aria-haspopup="dialog"
      aria-label={t("Play {video}", { video: video.title })}
      className="group relative block aspect-video w-full cursor-pointer overflow-hidden rounded-[6px] bg-[#011621] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      {video.thumb ? (
        <Image
          src={video.thumb}
          alt=""
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05] motion-reduce:transition-none"
        />
      ) : null}
      <span className="absolute left-1/2 top-1/2 flex size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/50 transition-[background-color,scale] duration-300 group-hover:scale-125 group-hover:bg-white/90 motion-reduce:transition-none">
        <Play aria-hidden className="ml-0.5 size-4 fill-[#011621] text-[#011621]" />
      </span>
      <span
        aria-hidden
        className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 to-transparent px-4 pt-10 pb-3 text-left text-[14px] leading-[1.35] text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        {video.title}
      </span>
    </button>
  );
}
