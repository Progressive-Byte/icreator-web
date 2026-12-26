import { serviceTones } from "../../types/content";
import type {
  ServiceCover,
  ServiceDetail,
  ServiceDetailContent,
  ServiceEntry,
  ServiceRecent,
  ServiceRecord,
  ServiceTone,
} from "../../types/content";
import { serviceDetails } from "./service-details";
import { serviceAreaNotes } from "./about";
import { services } from "./services";

/** Limits shared by the admin form validation and the API schema. */
export const serviceLimits = {
  slug: 160,
  title: 160,
  shortTitle: 80,
  exploreLabel: 120,
  description: 600,
  shortDescription: 160,
  homepageLink: 300,
  chips: 8,
  chip: 40,
  recentProject: 100,
  recentCompany: 100,
  detailTitle: 120,
  detailDescription: 600,
  eyebrow: 80,
  sectionTitle: 160,
  heroCopy: 800,
  buttonLabel: 80,
  factValue: 80,
  factLabel: 120,
  whyStatement: 300,
  whyMuted: 600,
  longCopy: 2000,
  includedItems: 30,
  includedItem: 160,
  featureItems: 8,
  stats: 6,
  groups: 8,
  tags: 6,
  tag: 60,
  situations: 6,
  situationIncludes: 8,
  processSteps: 10,
  cases: 8,
  caseTags: 6,
  faqs: 20,
  faqQuestion: 300,
  faqAnswer: 2000,
  pairs: 6,
  mediaUrl: 800,
  alt: 300,
} as const;

/** Heading of the checklist panel until a service has its own. */
export const defaultIncludedTitle: [string, string] = ["What you get", "at the end."];

/** What a service had before these became editable; used until a value is saved. */
function cardDefaults(slug: string, description: string) {
  return {
    shortDescription: serviceAreaNotes[slug] ?? description,
    onHomepage: slug !== "content-system",
    homepageLink: slug === "growth-co-creation" ? "/how-we-work" : "/services",
  };
}

/** The photo of a card that uses the photo design, if it has one. */
export function serviceCover({
  cardStyle,
  cardImage,
  cardFocus,
}: Pick<ServiceRecord, "cardStyle" | "cardImage" | "cardFocus">): ServiceCover | undefined {
  // Cards saved before there was a choice used their photo whenever they had one.
  if (!cardImage || cardStyle === "art") return undefined;
  return { src: cardImage, focus: cardFocus ?? { x: 50, y: 50 } };
}

function cloneJson<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

export function cloneServiceDetailContent(content: ServiceDetailContent): ServiceDetailContent {
  return cloneJson(content);
}

function cloneServiceRecord(record: ServiceRecord): ServiceRecord {
  return cloneJson(record);
}

export function emptyServiceDetailContent(): ServiceDetailContent {
  return {
    workCategory: "",
    pill: "",
    hero: {
      title: ["", ""],
      copy: "",
      primary: "Book a call",
      secondary: "See our work",
      facts: [
        { value: "", label: "" },
        { value: "", label: "" },
      ],
    },
    why: { statement: "", muted: "", points: [] },
    included: { copy: "", items: [] },
    feature: { kind: "types", eyebrow: "", title: ["", ""], stats: [], items: [] },
    process: { title: ["", ""], pill: "", steps: [] },
    selectedWork: { title: ["", ""], linkLabel: "See more work", cases: [] },
    testimonial: { lead: "", highlight: "", name: "", role: "" },
    faqs: [],
    pairs: { note: "", items: [] },
    consult: {
      title: ["", ""],
      copy: "",
      service: "",
      button: "Book a call",
      introWidth: 480,
      gap: 72,
    },
  };
}

function toDetailContent(detail: ServiceDetail): ServiceDetailContent {
  const copy = cloneJson(detail) as unknown as Record<string, unknown>;
  delete copy.id;
  return copy as unknown as ServiceDetailContent;
}

function buildDefaultServiceRecords(): ServiceRecord[] {
  return services.map((entry, order) => {
    const detail = serviceDetails.find((item) => item.id === entry.id);
    let content: ServiceDetailContent;

    if (detail) {
      content = toDetailContent(detail);
    } else {
      content = emptyServiceDetailContent();
      content.hero.title = [entry.title, ""];
      content.hero.copy = entry.description;
      content.pill = `${entry.index} · ${entry.title}`;
    }

    const recent: ServiceRecent = {
      project: entry.recent.project,
      company: entry.recent.company,
      thumb: entry.recent.thumb,
      ...(entry.recent.thumbCrop ? { thumbCrop: { ...entry.recent.thumbCrop } } : {}),
    };

    return {
      _id: `default-${entry.id}`,
      slug: entry.id,
      order,
      title: entry.title,
      shortTitle: entry.shortTitle,
      exploreLabel: entry.exploreLabel,
      description: entry.description,
      art: entry.art,
      cardStyle: "art",
      ...cardDefaults(entry.id, entry.description),
      tone: entry.tone,
      chips: [...entry.chips],
      recent,
      content,
      createdAt: "",
      updatedAt: "",
    };
  });
}

export const defaultServiceRecords = buildDefaultServiceRecords();

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

function isTitleTuple(value: unknown): value is [string, string] {
  return (
    Array.isArray(value) &&
    value.length === 2 &&
    typeof value[0] === "string" &&
    typeof value[1] === "string"
  );
}

function isDetailContent(value: unknown): value is ServiceDetailContent {
  if (!isRecord(value)) return false;

  const {
    workCategory,
    pill,
    hero,
    why,
    included,
    feature,
    process,
    selectedWork,
    testimonial,
    faqs,
    pairs,
    consult,
  } = value;

  if (typeof workCategory !== "string" || typeof pill !== "string") return false;

  if (
    !isRecord(hero) ||
    !isTitleTuple(hero.title) ||
    typeof hero.copy !== "string" ||
    typeof hero.primary !== "string" ||
    typeof hero.secondary !== "string" ||
    !Array.isArray(hero.facts) ||
    hero.facts.length !== 2 ||
    !hero.facts.every(
      (fact) => isRecord(fact) && typeof fact.value === "string" && typeof fact.label === "string",
    )
  ) {
    return false;
  }

  if (
    !isRecord(why) ||
    typeof why.statement !== "string" ||
    typeof why.muted !== "string" ||
    !Array.isArray(why.points)
  ) {
    return false;
  }

  if (!isRecord(included) || typeof included.copy !== "string" || !isStringArray(included.items)) {
    return false;
  }

  if (
    !isRecord(feature) ||
    typeof feature.eyebrow !== "string" ||
    !isTitleTuple(feature.title) ||
    !["moments", "channels", "types", "system", "situations"].includes(String(feature.kind))
  ) {
    return false;
  }

  if (feature.kind === "moments" && !Array.isArray(feature.items)) return false;
  if (feature.kind === "types" && (!Array.isArray(feature.items) || !Array.isArray(feature.stats))) {
    return false;
  }
  if (
    feature.kind === "channels" &&
    (!Array.isArray(feature.groups) || !Array.isArray(feature.stats))
  ) {
    return false;
  }
  if (
    feature.kind === "situations" &&
    (typeof feature.copy !== "string" || !Array.isArray(feature.items))
  ) {
    return false;
  }

  if (
    !isRecord(process) ||
    !isTitleTuple(process.title) ||
    typeof process.pill !== "string" ||
    !Array.isArray(process.steps)
  ) {
    return false;
  }

  if (
    !isRecord(selectedWork) ||
    !isTitleTuple(selectedWork.title) ||
    typeof selectedWork.linkLabel !== "string"
  ) {
    return false;
  }

  if (
    !isRecord(testimonial) ||
    !["lead", "highlight", "name", "role"].every((key) => typeof testimonial[key] === "string")
  ) {
    return false;
  }

  if (!Array.isArray(faqs)) return false;

  if (!isRecord(pairs) || typeof pairs.note !== "string" || !Array.isArray(pairs.items)) {
    return false;
  }

  if (
    !isRecord(consult) ||
    !isTitleTuple(consult.title) ||
    typeof consult.copy !== "string" ||
    typeof consult.service !== "string" ||
    typeof consult.button !== "string" ||
    typeof consult.introWidth !== "number" ||
    typeof consult.gap !== "number"
  ) {
    return false;
  }

  return true;
}

export function isUsableServiceRecord(value: unknown): value is ServiceRecord {
  if (!isRecord(value)) return false;

  const {
    _id,
    slug,
    order,
    title,
    shortTitle,
    exploreLabel,
    description,
    art,
    tone,
    chips,
    recent,
    content,
    createdAt,
    updatedAt,
  } = value;

  return (
    typeof _id === "string" &&
    typeof slug === "string" &&
    slug.length > 0 &&
    typeof order === "number" &&
    typeof title === "string" &&
    title.length > 0 &&
    typeof shortTitle === "string" &&
    typeof exploreLabel === "string" &&
    typeof description === "string" &&
    typeof art === "string" &&
    typeof tone === "string" &&
    (serviceTones as readonly string[]).includes(tone) &&
    isStringArray(chips) &&
    isRecord(recent) &&
    typeof recent.project === "string" &&
    typeof recent.company === "string" &&
    typeof recent.thumb === "string" &&
    isDetailContent(content) &&
    typeof createdAt === "string" &&
    typeof updatedAt === "string"
  );
}

export function sortServiceRecords(records: ServiceRecord[]): ServiceRecord[] {
  return [...records].sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
}

/** Returns usable records sorted by order, falling back to the bundled defaults when needed. */
export function normalizeServiceRecords(value: unknown): ServiceRecord[] {
  if (!Array.isArray(value)) {
    return defaultServiceRecords.map(cloneServiceRecord);
  }

  const usable = value.filter(isUsableServiceRecord).map(cloneServiceRecord);
  if (usable.length === 0) {
    return defaultServiceRecords.map(cloneServiceRecord);
  }

  return sortServiceRecords(usable);
}

const defaultsFor = (record: ServiceRecord) => cardDefaults(record.slug, record.description);

function coverField(record: ServiceRecord) {
  const cover = serviceCover(record);
  return cover ? { cover } : {};
}

/**
 * The page that replaces the service's own one, or "" for none. A service saved before this was a
 * setting follows its homepage card when that leads outside the services pages.
 */
export function servicePageLink(record: ServiceRecord): string {
  const homepageLink = record.homepageLink?.trim() || defaultsFor(record).homepageLink;
  const link =
    record.pageLink?.trim() ?? (/^\/services(?![\w-])/.test(homepageLink) ? "" : homepageLink);
  return link.replace(/\/+$/, "") === `/services/${record.slug}` ? "" : link;
}

/** Maps service records into the public list shape used by existing site components. */
export function toServiceEntries(records: ServiceRecord[]): ServiceEntry[] {
  return sortServiceRecords(records).map((record, index) => ({
    id: record.slug,
    index: String(index + 1).padStart(2, "0"),
    title: record.title,
    shortTitle: record.shortTitle,
    exploreLabel: record.exploreLabel,
    description: record.description,
    image: record.art,
    art: record.art,
    ...coverField(record),
    shortDescription: record.shortDescription?.trim() || defaultsFor(record).shortDescription,
    onHomepage: record.onHomepage ?? defaultsFor(record).onHomepage,
    homepageLink: record.homepageLink?.trim() || defaultsFor(record).homepageLink,
    href: servicePageLink(record) || `/services/${record.slug}`,
    tone: record.tone as ServiceTone,
    chips: [...record.chips],
    recent: {
      project: record.recent.project,
      company: record.recent.company,
      thumb: record.recent.thumb,
      ...(record.recent.thumbCrop ? { thumbCrop: { ...record.recent.thumbCrop } } : {}),
    },
  }));
}

/** Builds the `ServiceDetail` view shape from a stored service record. */
export function toServiceDetail(record: ServiceRecord): ServiceDetail {
  return { id: record.slug, ...cloneServiceDetailContent(record.content) };
}

/** Title options for the contact / consult service selectors. */
export function toServiceOptions(items: Array<{ title: string }>): string[] {
  return [
    ...items.map((item) => item.title).filter((title) => title.trim() !== ""),
    "Not sure yet",
  ];
}

export function slugifyServiceSlug(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, serviceLimits.slug);
}
