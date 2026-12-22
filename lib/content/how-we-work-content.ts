import type {
  HowWeWorkAllianceSideContent,
  HowWeWorkContent,
  HowWeWorkFaqContent,
  HowWeWorkPlanContent,
  HowWeWorkResponsePointContent,
  HowWeWorkStatContent,
  HowWeWorkStepContent,
  ProjectMedia,
} from "../../types/content";
import type { ImageCrop } from "../image-crop";
import {
  allianceSides,
  allianceStats,
  growCareImage,
  growCareStats,
  growCareSteps,
  howWeWorkFaqs,
  jumpLinks,
  languages,
  languagesImage,
  plans,
  responseLevels,
  stages,
} from "./how-we-work";

/** Limits shared by the admin form validation and the API schema. */
export const howWeWorkLimits = {
  heading: 160,
  accent: 160,
  heroCopy: 800,
  eyebrow: 80,
  sectionHeading: 160,
  sectionAccent: 160,
  sectionCopy: 800,
  navLabel: 60,
  linkLabel: 80,
  linkHref: 300,
  buttonLabel: 80,
  plans: 6,
  planName: 80,
  price: 80,
  priceNote: 120,
  planDescription: 600,
  planIncludes: 8,
  planInclude: 120,
  sides: 4,
  sideTitle: 100,
  sideCaption: 200,
  sideTags: 10,
  sideTag: 60,
  stats: 6,
  statValue: 80,
  statLabel: 160,
  steps: 12,
  stepTitle: 120,
  stepDescription: 400,
  points: 6,
  pointLabel: 20,
  pointTitle: 120,
  pointDescription: 400,
  languages: 20,
  language: 60,
  faqs: 20,
  faqQuestion: 300,
  faqAnswer: 2000,
  serviceName: 160,
  alt: 300,
  mediaUrl: 800,
} as const;

const emptyMedia: ProjectMedia = { src: "", alt: "" };

function cloneMedia(media: ProjectMedia): ProjectMedia {
  return {
    src: media.src,
    alt: media.alt,
    ...(media.crop ? { crop: { ...media.crop } } : {}),
  };
}

function clonePlan(plan: HowWeWorkPlanContent): HowWeWorkPlanContent {
  return {
    name: plan.name,
    price: plan.price,
    priceNote: plan.priceNote,
    description: plan.description,
    includes: [...plan.includes],
    cta: plan.cta,
    ...(plan.core ? { core: true } : {}),
    ...(plan.badge ? { badge: plan.badge } : {}),
  };
}

function cloneSide(side: HowWeWorkAllianceSideContent): HowWeWorkAllianceSideContent {
  return {
    title: side.title,
    caption: side.caption,
    image: cloneMedia(side.image),
    tags: [...side.tags],
  };
}

function cloneStat(stat: HowWeWorkStatContent): HowWeWorkStatContent {
  return { value: stat.value, label: stat.label };
}

function cloneStep(step: HowWeWorkStepContent): HowWeWorkStepContent {
  return { title: step.title, description: step.description };
}

function clonePoint(point: HowWeWorkResponsePointContent): HowWeWorkResponsePointContent {
  return {
    title: point.title,
    description: point.description,
    ...(point.label ? { label: point.label } : {}),
    ...(point.image ? { image: cloneMedia(point.image) } : {}),
  };
}

function cloneFaq(faq: HowWeWorkFaqContent): HowWeWorkFaqContent {
  return { question: faq.question, answer: faq.answer };
}

function navLabel(id: string, fallback: string) {
  return jumpLinks.find((link) => link.id === id)?.label ?? fallback;
}

function buildDefaultHowWeWorkContent(): HowWeWorkContent {
  return {
    hero: {
      heading: "One lead, one fixed team,",
      accent: "from brief to review.",
      copy: "Start with a monthly Alliance plan or go straight to customised growth co-creation. One project lead and a fixed cross-functional team work through clear stages with you.",
      linkLabel: "Prefer to talk it through?",
      linkHref: "#book",
      artLeft: { src: "/images/services/growth-co-creation-art.png", alt: "" },
      artRight: { src: "/images/services/content-system-art.png", alt: "" },
    },
    plans: {
      navLabel: navLabel("plans", "Plans"),
      eyebrow: "Plans",
      heading: "Start with a plan,",
      accent: "grow into co-creation.",
      copy: "Reference fees. Currency, taxes, payment terms and scope are confirmed in your formal quotation. Team size describes the scale of collaboration, not full-time on-site staff.",
      items: plans.map(clonePlan),
    },
    alliance: {
      navLabel: navLabel("alliance-team", "Alliance Team"),
      eyebrow: "Alliance Team",
      heading: "One contact on each side,",
      accent: "a fixed team in between.",
      sides: allianceSides.map(cloneSide),
      stats: allianceStats.map(cloneStat),
    },
    process: {
      navLabel: navLabel("process", "Process"),
      eyebrow: "Process",
      heading: "Eight stages,",
      accent: "from first call to review.",
      pill: "Timelines assume on-time material and approvals",
      steps: stages.map(cloneStep),
    },
    growCare: {
      navLabel: navLabel("grow-care", "GROW-CARE"),
      eyebrow: "GROW-CARE delivery loop",
      heading: "Six steps,",
      accent: "every stage.",
      stats: growCareStats.map(cloneStat),
      image: cloneMedia(growCareImage),
      steps: growCareSteps.map(cloneStep),
    },
    response: {
      navLabel: navLabel("response", "Response"),
      statement: "Clear priorities, not empty promises.",
      muted: "Service hours are 09:00–19:00 on business days, and every request is handled by level.",
      points: responseLevels.map(clonePoint),
    },
    languages: {
      navLabel: navLabel("languages", "Languages"),
      heading: "Nine working languages,",
      accent: "one fixed team.",
      image: cloneMedia(languagesImage),
      items: [...languages],
      ctaLabel: "Ask about your language",
      ctaHref: "#book",
    },
    faq: {
      eyebrow: "FAQ",
      heading: "Questions,",
      accent: "answered.",
      copy: "Still unsure? Ask us on WhatsApp or WeChat. We reply within one working day.",
      items: howWeWorkFaqs.map(cloneFaq),
    },
    consult: {
      heading: "Not sure which",
      accent: "way to start?",
      copy: "Tell us your goals and timeline. A project lead replies within one working day.",
      service: "Not sure yet",
      button: "Book a call",
    },
  };
}

export const defaultHowWeWorkContent = buildDefaultHowWeWorkContent();

type UnknownRecord = Record<string, unknown>;

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asText(value: unknown, fallback: string) {
  return typeof value === "string" ? value : fallback;
}

function asOptionalText(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() !== "" ? value : undefined;
}

function asCrop(value: unknown): ImageCrop | undefined {
  if (!isRecord(value)) return undefined;

  const { m00, m11, m02, m12 } = value;
  if (
    typeof m00 !== "number" ||
    typeof m11 !== "number" ||
    typeof m02 !== "number" ||
    typeof m12 !== "number"
  ) {
    return undefined;
  }

  return { m00, m11, m02, m12 };
}

function asMedia(value: unknown): ProjectMedia | undefined {
  if (!isRecord(value)) return undefined;

  const src = typeof value.src === "string" ? value.src.trim() : "";
  if (!src) return undefined;

  const alt = asText(value.alt, "");
  const crop = asCrop(value.crop);
  return { src, alt, ...(crop ? { crop } : {}) };
}

function mediaOr(value: unknown, fallback: ProjectMedia): ProjectMedia {
  return asMedia(value) ?? cloneMedia(fallback);
}

function asStringList(value: unknown, fallback: string[]): string[] {
  if (!Array.isArray(value)) return [...fallback];
  return value.filter((item): item is string => typeof item === "string");
}

function asPlan(value: unknown): HowWeWorkPlanContent | null {
  if (!isRecord(value)) return null;

  const badge = asOptionalText(value.badge);
  return {
    name: asText(value.name, ""),
    price: asText(value.price, ""),
    priceNote: asText(value.priceNote, ""),
    description: asText(value.description, ""),
    includes: asStringList(value.includes, []),
    cta: asText(value.cta, ""),
    ...(value.core === true ? { core: true } : {}),
    ...(badge ? { badge } : {}),
  };
}

function asSide(value: unknown): HowWeWorkAllianceSideContent | null {
  if (!isRecord(value)) return null;

  return {
    title: asText(value.title, ""),
    caption: asText(value.caption, ""),
    image: mediaOr(value.image, emptyMedia),
    tags: asStringList(value.tags, []),
  };
}

function asStat(value: unknown): HowWeWorkStatContent | null {
  if (!isRecord(value)) return null;
  return { value: asText(value.value, ""), label: asText(value.label, "") };
}

function asStep(value: unknown): HowWeWorkStepContent | null {
  if (!isRecord(value)) return null;
  return { title: asText(value.title, ""), description: asText(value.description, "") };
}

function asPoint(value: unknown): HowWeWorkResponsePointContent | null {
  if (!isRecord(value)) return null;

  const label = asOptionalText(value.label);
  const image = asMedia(value.image);
  return {
    title: asText(value.title, ""),
    description: asText(value.description, ""),
    ...(label ? { label } : {}),
    ...(image ? { image } : {}),
  };
}

function asFaq(value: unknown): HowWeWorkFaqContent | null {
  if (!isRecord(value)) return null;
  return { question: asText(value.question, ""), answer: asText(value.answer, "") };
}

function listOrDefault<T>(
  value: unknown,
  fallback: T[],
  mapper: (item: unknown) => T | null,
): T[] {
  if (!Array.isArray(value)) return fallback.map((item) => JSON.parse(JSON.stringify(item)) as T);
  return value.map(mapper).filter((item): item is T => item !== null);
}

/** Fills missing page fields from the defaults while preserving explicit empty values. */
export function normalizeHowWeWorkContent(value: unknown): HowWeWorkContent {
  const defaults = buildDefaultHowWeWorkContent();
  const root = isRecord(value) ? value : {};
  const hero = isRecord(root.hero) ? root.hero : {};
  const plansSection = isRecord(root.plans) ? root.plans : {};
  const alliance = isRecord(root.alliance) ? root.alliance : {};
  const processSection = isRecord(root.process) ? root.process : {};
  const growCare = isRecord(root.growCare) ? root.growCare : {};
  const response = isRecord(root.response) ? root.response : {};
  const languagesSection = isRecord(root.languages) ? root.languages : {};
  const faq = isRecord(root.faq) ? root.faq : {};
  const consult = isRecord(root.consult) ? root.consult : {};

  return {
    hero: {
      heading: asText(hero.heading, defaults.hero.heading),
      accent: asText(hero.accent, defaults.hero.accent),
      copy: asText(hero.copy, defaults.hero.copy),
      linkLabel: asText(hero.linkLabel, defaults.hero.linkLabel),
      linkHref: asText(hero.linkHref, defaults.hero.linkHref),
      artLeft: mediaOr(hero.artLeft, defaults.hero.artLeft),
      artRight: mediaOr(hero.artRight, defaults.hero.artRight),
    },
    plans: {
      navLabel: asText(plansSection.navLabel, defaults.plans.navLabel),
      eyebrow: asText(plansSection.eyebrow, defaults.plans.eyebrow),
      heading: asText(plansSection.heading, defaults.plans.heading),
      accent: asText(plansSection.accent, defaults.plans.accent),
      copy: asText(plansSection.copy, defaults.plans.copy),
      items: listOrDefault(plansSection.items, defaults.plans.items, asPlan),
    },
    alliance: {
      navLabel: asText(alliance.navLabel, defaults.alliance.navLabel),
      eyebrow: asText(alliance.eyebrow, defaults.alliance.eyebrow),
      heading: asText(alliance.heading, defaults.alliance.heading),
      accent: asText(alliance.accent, defaults.alliance.accent),
      sides: listOrDefault(alliance.sides, defaults.alliance.sides, asSide),
      stats: listOrDefault(alliance.stats, defaults.alliance.stats, asStat),
    },
    process: {
      navLabel: asText(processSection.navLabel, defaults.process.navLabel),
      eyebrow: asText(processSection.eyebrow, defaults.process.eyebrow),
      heading: asText(processSection.heading, defaults.process.heading),
      accent: asText(processSection.accent, defaults.process.accent),
      pill: asText(processSection.pill, defaults.process.pill),
      steps: listOrDefault(processSection.steps, defaults.process.steps, asStep),
    },
    growCare: {
      navLabel: asText(growCare.navLabel, defaults.growCare.navLabel),
      eyebrow: asText(growCare.eyebrow, defaults.growCare.eyebrow),
      heading: asText(growCare.heading, defaults.growCare.heading),
      accent: asText(growCare.accent, defaults.growCare.accent),
      stats: listOrDefault(growCare.stats, defaults.growCare.stats, asStat),
      image: mediaOr(growCare.image, defaults.growCare.image),
      steps: listOrDefault(growCare.steps, defaults.growCare.steps, asStep),
    },
    response: {
      navLabel: asText(response.navLabel, defaults.response.navLabel),
      statement: asText(response.statement, defaults.response.statement),
      muted: asText(response.muted, defaults.response.muted),
      points: listOrDefault(response.points, defaults.response.points, asPoint),
    },
    languages: {
      navLabel: asText(languagesSection.navLabel, defaults.languages.navLabel),
      heading: asText(languagesSection.heading, defaults.languages.heading),
      accent: asText(languagesSection.accent, defaults.languages.accent),
      image: mediaOr(languagesSection.image, defaults.languages.image),
      items: asStringList(languagesSection.items, defaults.languages.items),
      ctaLabel: asText(languagesSection.ctaLabel, defaults.languages.ctaLabel),
      ctaHref: asText(languagesSection.ctaHref, defaults.languages.ctaHref),
    },
    faq: {
      eyebrow: asText(faq.eyebrow, defaults.faq.eyebrow),
      heading: asText(faq.heading, defaults.faq.heading),
      accent: asText(faq.accent, defaults.faq.accent),
      copy: asText(faq.copy, defaults.faq.copy),
      items: listOrDefault(faq.items, defaults.faq.items, asFaq),
    },
    consult: {
      heading: asText(consult.heading, defaults.consult.heading),
      accent: asText(consult.accent, defaults.consult.accent),
      copy: asText(consult.copy, defaults.consult.copy),
      service: asText(consult.service, defaults.consult.service),
      button: asText(consult.button, defaults.consult.button),
    },
  };
}

/** Navigation chips shown in the hero, derived from each section's chip label. */
export function toHowWeWorkChips(content: HowWeWorkContent) {
  const links = [
    { id: "plans", label: content.plans.navLabel },
    { id: "alliance-team", label: content.alliance.navLabel },
    { id: "process", label: content.process.navLabel },
    { id: "grow-care", label: content.growCare.navLabel },
    { id: "response", label: content.response.navLabel },
    { id: "languages", label: content.languages.navLabel },
  ];

  return links.map((link, index) => ({
    index: String(index + 1).padStart(2, "0"),
    label: link.label,
    href: `#${link.id}`,
  }));
}
