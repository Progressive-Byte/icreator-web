/** Copy for /about, from the Figma "About" frame. */

import type { ImageCrop } from "@/lib/image-crop";

export const whoWeAreStats = [
  { value: "5+1", label: "service areas, one partner team" },
  { value: "1", label: "project lead for every client" },
  { value: "8", label: "clear delivery stages" },
  { value: "9", label: "working languages" },
];

export const beliefs = [
  {
    title: "Understand the tech",
    description: "We learn your product logic before we write a word about it.",
    icon: "/images/about/belief-tech.png",
  },
  {
    title: "No unverified claims",
    description: "Facts, data and results are confirmed by you before anything goes out.",
    icon: "/images/about/belief-claims.png",
  },
  {
    title: "Build lasting equity",
    description: "Every stage leaves reusable messages, content and assets.",
    icon: "/images/about/belief-equity.png",
  },
];

/** One-line summaries of each service area for the About page cards. */
export const serviceAreaNotes: Record<string, string> = {
  "brand-strategy-narrative": "Position, story and messaging.",
  "pr-reputation": "Credibility and expert voice.",
  "event-marketing": "Launches, summits, roadshows.",
  "content-system": "Whitepapers, articles, posts.",
  "visual-motion": "Identity, decks, demos, film.",
  "growth-co-creation": "One plan for many goals.",
};

export type TeamMember = {
  role: string;
  tag: string;
  bio: string;
  image: string;
  /** Solid portrait-panel colour from the design. */
  color: string;
  crop?: ImageCrop;
};

export const team: TeamMember[] = [
  {
    role: "Founder",
    tag: "Your single point of contact",
    bio: "Scope, schedule, team, quality, risk and review.",
    image: "/images/about/team/founder.png",
    color: "#1872f8",
    crop: { m00: 0.6863, m11: 0.898, m02: 0.1568, m12: 0.0823 },
  },
  {
    role: "Creative Director",
    tag: "Brand and narrative",
    bio: "Brand diagnosis, positioning and core narrative.",
    image: "/images/about/team/creative-director.png",
    color: "#f88818",
    crop: { m00: 0.6017, m11: 0.961, m02: 0.1992, m12: -0.0056 },
  },
  {
    role: "Project Director",
    tag: "Voice and media",
    bio: "Content strategy, media materials and executive voice.",
    image: "/images/about/team/project-director.png",
    color: "#18f1f8",
    crop: { m00: 0.8466, m11: 0.902, m02: 0.0767, m12: 0.076 },
  },
  {
    role: "Strategy Director",
    tag: "Look and motion",
    bio: "Brand visuals, presentation content and film production.",
    image: "/images/about/team/strategy-director.png",
    color: "#f8cb18",
  },
  {
    role: "Design Director",
    tag: "Look and motion",
    bio: "Brand visuals, presentation content and film production.",
    image: "/images/about/team/design-director.png",
    color: "#a0f818",
    crop: { m00: 0.83, m11: 1, m02: 0.08, m12: -0.06 },
  },
];
