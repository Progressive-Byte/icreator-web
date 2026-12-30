import type { VideoCategory, VideoItem, VideosPageContent } from "../../types";
import { defaultVideoCategories } from "./videos";

/** Limits shared by the admin form validation and the API schema. */
export const videosPageLimits = {
  heading: 80,
  accent: 80,
  paragraph: 300,
  categoryTitle: 80,
  categoryText: 160,
  categories: 15,
  videoTitle: 120,
  mediaUrl: 500,
  videos: 60,
} as const;

export const defaultVideosPageContent: VideosPageContent = {
  hero: {
    heading: "Selected videos",
    accent: "that make ideas move.",
    paragraph:
      "Animation, live action and AI films made for technology and consumer brands. Choose one to play it.",
  },
  groups: defaultVideoCategories,
};

export type VideoSource = { kind: "file" | "embed"; src: string };

/** How to play a link: a video file, YouTube or Vimeo. Null for anything else. */
export function toVideoSource(value: string): VideoSource | null {
  const link = value.trim();
  if (/^\/(?!\/)[^?#]+\.(mp4|m4v|webm|mov)$/i.test(link)) return { kind: "file", src: link };

  let url: URL;
  try {
    url = new URL(link);
  } catch {
    return null;
  }
  if (url.protocol !== "https:") return null;

  const host = url.hostname.replace(/^(www|m)\./, "");
  const embed = (src: string): VideoSource => ({ kind: "embed", src });

  if (host === "youtu.be" || host === "youtube.com" || host === "youtube-nocookie.com") {
    const id =
      host === "youtu.be"
        ? url.pathname.slice(1)
        : (url.searchParams.get("v") ?? /^\/(?:embed|shorts|live)\/([^/]+)/.exec(url.pathname)?.[1]);
    return id && /^[\w-]{6,20}$/.test(id)
      ? embed(`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`)
      : null;
  }

  if (host === "vimeo.com" || host === "player.vimeo.com") {
    // Unlisted videos have a second part: vimeo.com/123456/abcdef.
    const match = /^\/(?:video\/)?(\d+)(?:\/(\w+))?\/?$/.exec(url.pathname);
    if (!match) return null;
    const hash = match[2] ?? url.searchParams.get("h");
    return embed(
      `https://player.vimeo.com/video/${match[1]}?autoplay=1${hash ? `&h=${encodeURIComponent(hash)}` : ""}`,
    );
  }

  return /\.(mp4|m4v|webm|mov)$/i.test(url.pathname) ? { kind: "file", src: link } : null;
}

export const videoLinkHelp =
  "Use a YouTube or Vimeo link, or a link to a video file (https://… ending in .mp4).";

const text = (value: unknown, fallback = "") => (typeof value === "string" ? value : fallback);
const list = (value: unknown) =>
  (Array.isArray(value) ? value : []).map((item) => (item ?? {}) as Record<string, unknown>);

const toVideo = (item: Record<string, unknown>): VideoItem => ({
  title: text(item.title),
  thumb: text(item.thumb),
  videoUrl: text(item.videoUrl),
});

const toCategory = (item: Record<string, unknown>): VideoCategory => ({
  title: text(item.title),
  text: text(item.text),
  videos: list(item.videos).map(toVideo),
});

/** Fills missing fields from the defaults and keeps the ones that were emptied on purpose. */
export function normalizeVideosPageContent(value: unknown): VideosPageContent {
  const root = (value ?? {}) as Record<string, unknown>;
  const hero = (root.hero ?? {}) as Record<string, unknown>;
  const defaults = defaultVideosPageContent;
  return {
    hero: {
      heading: text(hero.heading, defaults.hero.heading),
      accent: text(hero.accent, defaults.hero.accent),
      paragraph: text(hero.paragraph, defaults.hero.paragraph),
    },
    groups: Array.isArray(root.groups) ? list(root.groups).map(toCategory) : defaults.groups,
  };
}
