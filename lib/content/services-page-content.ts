import type { ServicesPageContent, ProjectMedia } from "../../types";
import { faqs, situations, workModels } from "./services";

/** Limits shared by the admin form validation and the API schema. */
export const servicesPageLimits = {
  eyebrow: 60,
  heading: 120,
  paragraph: 500,
  linkLabel: 60,
  href: 300,
  mediaUrl: 800,
  situations: 8,
  ways: 6,
  cardTitle: 80,
  cardText: 400,
  suggestions: 5,
  suggestion: 40,
  quote: 400,
  name: 80,
  role: 120,
  faqs: 20,
  question: 300,
  answer: 2000,
} as const;

export const defaultServicesPageContent: ServicesPageContent = {
  hero: {
    heading: "Everything a sci-tech brand needs,",
    accent: "in one partner team.",
    paragraph:
      "Five service areas plus one custom co-creation stream. Start with a single project, a monthly retainer, or a plan we design together.",
    linkLabel: "Not sure where to start?",
    leftArt: { src: "/images/services/brand-strategy-art.png", alt: "" },
    rightArt: { src: "/images/services/pr-reputation-art.png", alt: "" },
  },
  situations: {
    eyebrow: "Where we come in",
    heading: "Not sure what you need?",
    accent: "Start with your situation.",
    items: situations,
  },
  ways: {
    eyebrow: "Ways of working",
    heading: "Three ways",
    accent: "to work with us.",
    paragraph:
      "Try us on one project first. A project never turns into a retainer automatically.",
    items: workModels.map(({ title, description, note, core }) => ({
      title,
      description,
      note,
      highlight: Boolean(core),
    })),
    linkLabel: "See plans, team and process",
    linkHref: "/how-we-work",
  },
  quote: {
    lead: "We started with one launch and stayed for the long run. They plan, write, design and run our events,",
    highlight: "and keep the story consistent.",
    name: "Mandy Chan",
    role: "Head of Brand · AI hardware company",
  },
  faq: {
    eyebrow: "FAQ",
    heading: "Questions,",
    accent: "answered.",
    paragraph: "Still unsure? Ask us on WhatsApp or WeChat. We reply within one working day.",
    items: faqs,
  },
};

type UnknownRecord = Record<string, unknown>;

const asRecord = (value: unknown): UnknownRecord =>
  typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as UnknownRecord)
    : {};

/** Takes each text field from the stored section, or from the defaults when it is missing. */
function texts<T extends object>(value: UnknownRecord, defaults: T): T {
  return Object.fromEntries(
    Object.entries(defaults).map(([key, fallback]) => [
      key,
      typeof fallback === "string" && typeof value[key] === "string" ? value[key] : fallback,
    ]),
  ) as T;
}

function list<T>(value: unknown, fallback: T[], read: (item: UnknownRecord) => T): T[] {
  return (Array.isArray(value) ? value : fallback).map((item) => read(asRecord(item)));
}

const text = (value: unknown) => (typeof value === "string" ? value : "");

function media(value: unknown, fallback: ProjectMedia): ProjectMedia {
  const { src } = asRecord(value);
  return { src: typeof src === "string" ? src : fallback.src, alt: "" };
}

/** Fills missing fields from the defaults, keeping text and lists cleared on purpose. */
export function normalizeServicesPageContent(value: unknown): ServicesPageContent {
  const defaults = defaultServicesPageContent;
  const root = asRecord(value);
  const hero = asRecord(root.hero);
  const cases = asRecord(root.situations);
  const ways = asRecord(root.ways);
  const faq = asRecord(root.faq);

  return {
    hero: {
      ...texts(hero, defaults.hero),
      leftArt: media(hero.leftArt, defaults.hero.leftArt),
      rightArt: media(hero.rightArt, defaults.hero.rightArt),
    },
    situations: {
      ...texts(cases, defaults.situations),
      items: list(cases.items, defaults.situations.items, (item) => ({
        title: text(item.title),
        description: text(item.description),
        suggest: Array.isArray(item.suggest)
          ? item.suggest.filter((tag): tag is string => typeof tag === "string")
          : [],
      })),
    },
    ways: {
      ...texts(ways, defaults.ways),
      items: list(ways.items, defaults.ways.items, (item) => ({
        title: text(item.title),
        description: text(item.description),
        note: text(item.note),
        highlight: item.highlight === true,
      })),
    },
    quote: texts(asRecord(root.quote), defaults.quote),
    faq: {
      ...texts(faq, defaults.faq),
      items: list(faq.items, defaults.faq.items, (item) => ({
        question: text(item.question),
        answer: text(item.answer),
      })),
    },
  };
}
