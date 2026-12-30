"use client";

import { LoaderCircle, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useT } from "@/components/i18n/LocaleProvider";
import { toVideoSource } from "@/lib/content/videos-page-content";
import type { VideoItem } from "@/types";

/** Plays a video over the page. Nothing is downloaded until it opens; the files are large. */
export function VideoDialog({ video, onClose }: { video: VideoItem; onClose: () => void }) {
  const t = useT();
  const ref = useRef<HTMLDialogElement>(null);
  const source = toVideoSource(video.videoUrl);
  const [loading, setLoading] = useState(source?.kind === "file");

  useEffect(() => {
    const dialog = ref.current;
    const { style } = document.documentElement;
    const overflow = style.overflow;
    dialog?.showModal();
    // Safari only plays sound when asked during the click; `autoPlay` alone is not enough there.
    void dialog?.querySelector("video")?.play().catch(() => {});
    style.overflow = "hidden";
    return () => {
      style.overflow = overflow;
      dialog?.close();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={video.title}
      // Keeps the smooth scrolling of the site from moving the page behind.
      data-lenis-prevent
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="m-auto w-[min(1200px,calc(100vw-32px),calc((100dvh-120px)*16/9))] max-w-none overflow-visible bg-transparent p-0 text-white backdrop:bg-black/85"
    >
      <div className="flex items-center justify-between gap-4 pb-3">
        <p className="min-w-0 truncate text-[15px] font-medium">{video.title}</p>
        <button
          type="button"
          onClick={onClose}
          aria-label={t("Close video")}
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/15 transition-colors hover:bg-white/30 focus-visible:outline-2 focus-visible:outline-white"
        >
          <X className="size-5" />
        </button>
      </div>
      <div className="relative aspect-video w-full overflow-hidden rounded-[10px] bg-black">
        {source?.kind === "file" ? (
          <video
            src={source.src}
            poster={video.thumb || undefined}
            controls
            autoPlay
            playsInline
            onWaiting={() => setLoading(true)}
            onCanPlay={() => setLoading(false)}
            onPlaying={() => setLoading(false)}
            onError={() => setLoading(false)}
            className="size-full object-contain"
          />
        ) : source ? (
          <iframe
            src={source.src}
            title={video.title}
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="size-full border-0"
          />
        ) : null}
        {loading ? (
          <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/40">
            <LoaderCircle aria-hidden className="size-12 animate-spin text-white" />
          </span>
        ) : null}
      </div>
    </dialog>
  );
}
