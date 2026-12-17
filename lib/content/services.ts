import type { ImageCrop } from "@/lib/image-crop";

export type ServiceTone = "blue" | "magenta" | "green" | "violet" | "orange" | "gold";

export type ServiceEntry = {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  exploreLabel: string;
  description: string;
  image: string;
  /** Glass 3D object (1024², transparent PNG). */
  art: string;
  tone: ServiceTone;
  chips: string[];
  recent: {
    project: string;
    company: string;
    thumb: string;
    thumbCrop?: ImageCrop;
  };
};

export const services: ServiceEntry[] = [
  {
    id: "brand-strategy-narrative",
    index: "01",
    title: "Brand strategy & narrative",
    shortTitle: "Brand strategy",
    exploreLabel: "brand strategy & narrative",
    description:
      "Who your brand is, who it matters to, and how to explain it clearly. We turn complex technology into one story your team can tell.",
    image: "/images/services/cards/brand-strategy-narrative.jpg",
    art: "/images/services/brand-strategy-art.png",
    tone: "blue",
    chips: ["Positioning", "Value proposition", "Audiences", "Messaging house"],
    recent: {
      project: "New positioning",
      company: "AI infrastructure startup",
      thumb: "/images/services/recent/brand-strategy-narrative.png",
      thumbCrop: { m00: 0.667, m11: 0.889, m02: 0.167, m12: 0.08 },
    },
  },
  {
    id: "pr-reputation",
    index: "02",
    title: "PR & reputation",
    shortTitle: "PR & reputation",
    exploreLabel: "PR & reputation",
    description:
      "Build credibility and a steady, expert voice. Media relations, viewpoints and interviews, planned around your business milestones.",
    image: "/images/services/cards/pr-reputation.jpg",
    art: "/images/services/pr-reputation-art.png",
    tone: "magenta",
    chips: ["Media relations", "Expert viewpoints", "Interview materials", "Issues & risk"],
    recent: {
      project: "Launch press",
      company: "SaaS platform",
      thumb: "/images/services/recent/pr-reputation.png",
      thumbCrop: { m00: 0.667, m11: 0.889, m02: 0.167, m12: 0.056 },
    },
  },
  {
    id: "event-marketing",
    index: "03",
    title: "Event marketing",
    shortTitle: "Event marketing",
    exploreLabel: "event marketing",
    description:
      "Turn key moments into events with reach. Launches, summits, roadshows and online events, planned and run as one plan.",
    image: "/images/services/cards/event-marketing.jpg",
    art: "/images/services/event-marketing-art.png",
    tone: "green",
    chips: ["Launches", "Summits", "Roadshows", "Online events"],
    recent: {
      project: "Product launch",
      company: "Robotics company",
      thumb: "/images/services/recent/event-marketing.jpg",
      thumbCrop: { m00: 0.667, m11: 0.889, m02: 0.167, m12: 0.056 },
    },
  },
  {
    id: "content-system",
    index: "04",
    title: "Content system",
    shortTitle: "Content system",
    exploreLabel: "content system",
    description:
      "Keep publishing expert, credible and reusable content. From content pillars to whitepapers, executive articles and social.",
    image: "/images/services/cards/content-system.jpg",
    art: "/images/services/content-system-art.png",
    tone: "violet",
    chips: ["Content pillars", "Editorial plan", "Whitepapers", "Executive content"],
    recent: {
      project: "Whitepaper series",
      company: "Hard-tech company",
      thumb: "/images/services/recent/content-system.png",
      thumbCrop: { m00: 0.667, m11: 0.889, m02: 0.167, m12: 0.056 },
    },
  },
  {
    id: "visual-motion",
    index: "05",
    title: "Visual & motion",
    shortTitle: "Visual & motion",
    exploreLabel: "visual & motion",
    description:
      "Make complex technology easy to see. Brand identity, decks, product demos, animation, brand films and stage visuals.",
    image: "/images/services/cards/visual-motion.jpg",
    art: "/images/services/visual-motion-art.png",
    tone: "orange",
    chips: ["VI", "Pitch decks", "Product demos", "Brand films"],
    recent: {
      project: "Brand film",
      company: "AI Agent platform",
      thumb: "/images/services/recent/visual-motion.png",
      thumbCrop: { m00: 0.52, m11: 0.77, m02: 0.21, m12: 0.11 },
    },
  },
  {
    id: "growth-co-creation",
    index: "06",
    title: "Growth co-creation",
    shortTitle: "Growth co-creation",
    exploreLabel: "growth co-creation",
    description:
      "For several goals, projects or a major change at once. We diagnose, choose the right modules, pilot and review together.",
    image: "/images/services/cards/growth-co-creation.jpg",
    art: "/images/services/growth-co-creation-art.png",
    tone: "gold",
    chips: ["Diagnosis", "Module mix", "Pilot execution", "Stage reviews"],
    recent: {
      project: "Multi-stage programme",
      company: "Large-model company",
      thumb: "/images/services/recent/growth-co-creation.png",
      thumbCrop: { m00: 0.667, m11: 0.889, m02: 0.167, m12: 0.055 },
    },
  },
];

export type Situation = {
  title: string;
  description: string;
  suggest: string[];
};

export const situations: Situation[] = [
  {
    title: "Launching a new product or model",
    description: "Name, story, launch event and press, built together and ready on day one.",
    suggest: ["Brand strategy", "Event marketing", "PR"],
  },
  {
    title: "Preparing a fundraise",
    description: "A clear story, sharp deck and credible voice before you meet investors.",
    suggest: ["Brand strategy", "Visual & motion", "PR"],
  },
  {
    title: "Repositioning after a pivot",
    description: "Your product or market moved. Rebuild the narrative and update every touchpoint.",
    suggest: ["Growth co-creation", "Content system"],
  },
  {
    title: "Building a steady voice",
    description:
      "Small team, no marketing department yet. Keep content and visuals going every month.",
    suggest: ["Content system", "Visual & motion", "PR"],
  },
];

export type WorkModel = {
  index: string;
  title: string;
  description: string;
  note: string;
  core?: boolean;
};

export const workModels: WorkModel[] = [
  {
    index: "01",
    title: "Project-based",
    description:
      "Launches, events, brand upgrades, films or one-off PR and content projects.",
    note: "Clear goals, a delivery list, milestones and review rounds. Quoted per project.",
  },
  {
    index: "02",
    title: "Monthly retainer",
    description:
      "An ongoing brand voice: steady content, PR, visuals and several milestones a year.",
    note: "Monthly priorities, continuous delivery and stage reviews. Quoted by plan.",
  },
  {
    index: "03",
    title: "Growth co-creation",
    description: "Cross-module, multi-stage work that a standard monthly plan cannot cover.",
    note: "Designed with you around goals, scope and milestones. Every change is agreed first.",
    core: true,
  },
];

export type FaqEntry = {
  question: string;
  answer: string;
};

export const faqs: FaqEntry[] = [
  {
    question: "Can we work on just one service area?",
    answer:
      "Yes. A project can start with a single module. If you need ongoing support later, we then look at a monthly retainer or a custom plan.",
  },
  {
    question: "Can we see cases or run a small trial first?",
    answer:
      "Yes. We walk through relevant cases on a call, under NDA where needed. A small paid trial, such as one launch asset or one event, is a normal way to start.",
  },
  {
    question: "How is the scope of a monthly retainer defined?",
    answer:
      "Scope is set by modules, monthly output and review cadence. It is written into a short plan, reviewed at each stage and adjusted openly as priorities change.",
  },
  {
    question: "Will the media definitely cover us?",
    answer:
      "No one can guarantee coverage. We build the story, materials and relationships that give you a credible shot, and we never promise a specific outlet or date.",
  },
  {
    question: "Can you work alongside our in-house team?",
    answer:
      "Yes. We plug into your team, keep working files shared and hold one brand voice across both sides, with a clear handover where needed.",
  },
  {
    question: "Which languages do you work in?",
    answer:
      "English, Traditional Chinese and Simplified Chinese, with Cantonese and Mandarin for media, events and on-camera work.",
  },
];
