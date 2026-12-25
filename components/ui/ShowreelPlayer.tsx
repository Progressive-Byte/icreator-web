"use client";

import { useT } from "@/components/i18n/LocaleProvider";
import Image from "next/image";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useInView, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Showreel player that behaves like the reference site's Wistia embed:
 * - a cover frame taken from the video itself until the video can play,
 * - a silent, looping preview clip as the thumbnail,
 * - "click for sound": a click restarts the video from 0:00 with sound and controls,
 * - small play button, playbar and volume (no fullscreen), in the player colour #011621,
 * - when the video ends it resets to the silent preview.
 */

type ShowreelPlayerProps = {
  src: string;
  /** A frame from the video, shown until the video can paint its own frames. */
  cover: string;
  /** Seconds of the video looped silently as the thumbnail. */
  previewStart?: number;
  previewEnd?: number;
  label?: string;
  className?: string;
};

type Mode = "preview" | "full";

const PLAYER_COLOR = "#011621";
const CONTROLS_IDLE_MS = 2200;

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function ShowreelPlayer({
  src,
  cover,
  previewStart = 0,
  previewEnd = 6,
  label: givenLabel,
  className,
}: ShowreelPlayerProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const idleTimer = useRef<number | undefined>(undefined);

  const t = useT();
  const label = givenLabel ?? t("iCreator showreel");
  const reduceMotion = useReducedMotion();
  // Start fetching a little before the player scrolls in; it is a large file.
  const nearView = useInView(frameRef, { margin: "300px 0px", once: true });
  const inView = useInView(frameRef, { amount: 0.25 });

  const [mode, setMode] = useState<Mode>("preview");
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [volume, setVolume] = useState(1);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [controlsVisible, setControlsVisible] = useState(true);

  const previewEndClamped = duration ? Math.min(previewEnd, duration) : previewEnd;

  // Preview: muted loop of the thumbnail window, only while on screen.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !ready || mode !== "preview") return;

    video.muted = true;
    if (inView && !reduceMotion) {
      if (video.currentTime < previewStart || video.currentTime >= previewEndClamped) {
        video.currentTime = previewStart;
      }
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [inView, mode, ready, reduceMotion, previewStart, previewEndClamped]);

  // Full playback pauses when the player leaves the screen.
  useEffect(() => {
    if (mode === "full" && !inView) videoRef.current?.pause();
  }, [inView, mode]);

  const showControls = useCallback(() => {
    setControlsVisible(true);
    window.clearTimeout(idleTimer.current);
    idleTimer.current = window.setTimeout(() => setControlsVisible(false), CONTROLS_IDLE_MS);
  }, []);

  useEffect(() => () => window.clearTimeout(idleTimer.current), []);

  const startWithSound = () => {
    const video = videoRef.current;
    if (!video) return;
    setMode("full");
    video.currentTime = 0;
    video.muted = false;
    setMuted(false);
    void video.play().catch(() => {});
    showControls();
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void video.play().catch(() => {});
    else video.pause();
    showControls();
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    if (!video.muted && video.volume === 0) video.volume = 1;
    showControls();
  };

  const onTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;
    if (mode === "preview") {
      if (video.currentTime >= previewEndClamped) video.currentTime = previewStart;
      return;
    }
    setTime(video.currentTime);
  };

  const onEnded = () => {
    // endVideoBehavior "reset": back to the silent preview.
    setMode("preview");
    setTime(0);
    setMuted(true);
    setControlsVisible(true);
  };

  const progress = duration ? (time / duration) * 100 : 0;
  const controlsShown = mode === "full" && (controlsVisible || !playing);

  return (
    <div
      ref={frameRef}
      className={cn("group/player relative overflow-hidden bg-[#011621]", className)}
      onPointerMove={mode === "full" ? showControls : undefined}
      onPointerLeave={mode === "full" && playing ? () => setControlsVisible(false) : undefined}
    >
      {/* Cover frame from the video until playback can paint. */}
      <Image
        src={cover}
        alt=""
        fill
        sizes="(min-width: 1440px) 1100px, 76vw"
        className={cn(
          "object-cover transition-opacity duration-500",
          ready ? "opacity-0" : "opacity-100",
        )}
      />

      <video
        ref={videoRef}
        src={nearView ? src : undefined}
        preload={nearView ? "auto" : "none"}
        playsInline
        muted
        aria-label={label}
        className={cn(
          "absolute inset-0 size-full object-cover transition-opacity duration-500",
          ready ? "opacity-100" : "opacity-0",
        )}
        onLoadedData={() => setReady(true)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onTimeUpdate={onTimeUpdate}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onVolumeChange={(e) => {
          setMuted(e.currentTarget.muted);
          setVolume(e.currentTarget.volume);
        }}
        onEnded={onEnded}
      />

      {mode === "preview" ? (
        // "Click for sound": the whole thumbnail is the button.
        <button
          type="button"
          onClick={startWithSound}
          aria-label={t("Play {video} with sound", { video: label })}
          className="absolute inset-0 flex cursor-pointer items-end justify-start p-4 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white sm:p-5"
        >
          <span
            className="flex h-10 items-center gap-2 rounded-[10px] px-3 text-white transition-transform duration-200 group-hover/player:scale-105"
            style={{ backgroundColor: `${PLAYER_COLOR}cc` }}
          >
            {reduceMotion ? (
              <Play className="size-[18px] fill-white" />
            ) : (
              <VolumeX className="size-[18px]" />
            )}
          </span>
        </button>
      ) : (
        <>
          {/* Clicking the picture toggles play, as in the reference player. */}
          <button
            type="button"
            onClick={togglePlay}
            aria-label={t(playing ? "Pause" : "Play")}
            className="absolute inset-0 cursor-pointer focus-visible:outline-none"
            tabIndex={-1}
          />

          <div
            className={cn(
              "absolute inset-x-0 bottom-0 flex items-center gap-1 p-3 transition-opacity duration-300 sm:p-4",
              controlsShown ? "opacity-100" : "pointer-events-none opacity-0",
            )}
          >
            <button
              type="button"
              onClick={togglePlay}
              aria-label={t(playing ? "Pause" : "Play")}
              className="flex size-10 shrink-0 items-center justify-center rounded-[10px] text-white transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-white"
              style={{ backgroundColor: PLAYER_COLOR }}
            >
              {playing ? (
                <Pause className="size-[18px] fill-white" />
              ) : (
                <Play className="size-[18px] fill-white" />
              )}
            </button>

            <div
              className="flex h-10 min-w-0 flex-1 items-center gap-3 rounded-[10px] px-3 text-white"
              style={{ backgroundColor: `${PLAYER_COLOR}cc` }}
            >
              <div className="group/bar relative h-full flex-1">
                <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-white/25 transition-[height] duration-150 group-hover/bar:h-1.5">
                  <div
                    className="h-full rounded-full bg-white"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <input
                  type="range"
                  min={0}
                  max={duration || 0}
                  step={0.1}
                  value={time}
                  aria-label={t("Seek")}
                  onChange={(e) => {
                    const video = videoRef.current;
                    if (!video) return;
                    video.currentTime = Number(e.target.value);
                    setTime(video.currentTime);
                    showControls();
                  }}
                  className="absolute inset-0 size-full cursor-pointer opacity-0"
                />
              </div>

              <span className="shrink-0 text-xs tabular-nums">
                {formatTime(time)}
              </span>

              <div className="group/vol flex shrink-0 items-center">
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={muted ? 0 : volume}
                  aria-label={t("Volume")}
                  onChange={(e) => {
                    const video = videoRef.current;
                    if (!video) return;
                    video.volume = Number(e.target.value);
                    video.muted = video.volume === 0;
                    showControls();
                  }}
                  className="w-0 cursor-pointer accent-white opacity-0 transition-[width,opacity] duration-200 group-hover/vol:w-16 group-hover/vol:opacity-100 focus-visible:w-16 focus-visible:opacity-100"
                />
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={t(muted ? "Unmute" : "Mute")}
                  className="ml-1 flex size-7 items-center justify-center focus-visible:outline-2 focus-visible:outline-white"
                >
                  {muted ? <VolumeX className="size-[18px]" /> : <Volume2 className="size-[18px]" />}
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
