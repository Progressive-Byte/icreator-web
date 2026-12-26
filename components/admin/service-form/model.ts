import {
  cloneServiceDetailContent,
  emptyServiceDetailContent,
  servicePageLink,
  toServiceEntries,
} from "@/lib/content/services-content";
import { isSiteImage } from "@/lib/image-crop";
import type {
  DetailFaq,
  DetailPoint,
  ImageFocus,
  ProjectMedia,
  ServiceCardStyle,
  ServiceCase,
  ServiceFeature,
  ServiceInput,
  ServiceRecord,
  ServiceTone,
} from "@/types";

export type ServiceFormState = {
  slug: string;
  order: string;
  title: string;
  shortTitle: string;
  exploreLabel: string;
  description: string;
  art: ProjectMedia;
  cardStyle: ServiceCardStyle;
  cardImage: string;
  cardFocus: ImageFocus;
  shortDescription: string;
  onHomepage: boolean;
  homepageLink: string;
  pageLink: string;
  tone: ServiceTone;
  chips: string[];
  recent: {
    project: string;
    company: string;
    thumb: ProjectMedia;
  };
  content: ServiceRecord["content"];
};

export function emptyMedia(): ProjectMedia {
  return { src: "", alt: "" };
}

export function emptyPoint(withImage = false): DetailPoint {
  return {
    title: "",
    description: "",
    ...(withImage ? { image: "" } : {}),
  };
}

export function emptyCase(): ServiceCase {
  return { company: "", title: "", tags: [], result: "", image: "", alt: "" };
}

export function emptyFaq(): DetailFaq {
  return { question: "", answer: "" };
}

export function emptyPair(): { id: string; description: string } {
  return { id: "", description: "" };
}

export function emptyStat(): { value: string; label: string } {
  return { value: "", label: "" };
}

export function emptyChannelGroup(): {
  title: string;
  caption: string;
  tags: string[];
  image?: string;
} {
  return { title: "", caption: "", tags: [] };
}

type SituationItem = Extract<ServiceFeature, { kind: "situations" }>["items"][number];

export function emptySituationItem(): SituationItem {
  return { title: "", description: "", includes: [] };
}

export function emptyFeature(kind: ServiceFeature["kind"]): ServiceFeature {
  switch (kind) {
    case "moments":
      return { kind, eyebrow: "", title: ["", ""], items: [] };
    case "channels":
      return { kind, eyebrow: "", title: ["", ""], groups: [], stats: [] };
    case "types":
      return { kind, eyebrow: "", title: ["", ""], stats: [], items: [] };
    case "system":
      return { kind, eyebrow: "", title: ["", ""] };
    case "situations":
      return { kind, eyebrow: "", title: ["", ""], copy: "", items: [] };
  }
}

/** Switches feature layouts, keeping shared heading fields and compatible list data. */
export function withFeatureKind(
  feature: ServiceFeature,
  kind: ServiceFeature["kind"],
): ServiceFeature {
  if (feature.kind === kind) return feature;

  const eyebrow = feature.eyebrow;
  const title: [string, string] = [feature.title[0], feature.title[1]];

  switch (kind) {
    case "moments": {
      const items =
        feature.kind === "types"
          ? feature.items.map((item) => ({
              title: item.title,
              description: item.description,
              image: item.image ?? "",
              ...(item.crop ? { crop: item.crop } : {}),
            }))
          : [];
      return { kind, eyebrow, title, items };
    }
    case "channels":
      return {
        kind,
        eyebrow,
        title,
        groups: [],
        stats: feature.kind === "types" ? feature.stats : [],
      };
    case "types":
      return {
        kind,
        eyebrow,
        title,
        stats: feature.kind === "channels" ? feature.stats : [],
        items:
          feature.kind === "moments"
            ? feature.items.map((item) => ({
                title: item.title,
                description: item.description,
                ...(item.image ? { image: item.image } : {}),
                ...(item.crop ? { crop: item.crop } : {}),
              }))
            : [],
      };
    case "system":
      return { kind, eyebrow, title };
    case "situations":
      return { kind, eyebrow, title, copy: "", items: [] };
  }
}

/** Builds fresh form state from a stored record (or the empty template for a new service). */
export function fromRecord(record?: ServiceRecord | null): ServiceFormState {
  if (!record) {
    return {
      slug: "",
      order: "0",
      title: "",
      shortTitle: "",
      exploreLabel: "",
      description: "",
      art: emptyMedia(),
      cardStyle: "art",
      cardImage: "",
      cardFocus: { x: 50, y: 50 },
      shortDescription: "",
      onHomepage: true,
      homepageLink: "/services",
      pageLink: "",
      tone: "blue",
      chips: [],
      recent: { project: "", company: "", thumb: emptyMedia() },
      content: emptyServiceDetailContent(),
    };
  }

  // Settings never saved on this service show what the site uses for them.
  const [entry] = toServiceEntries([record]);
  const thumbCrop = record.recent.thumbCrop ? { ...record.recent.thumbCrop } : undefined;

  return {
    slug: record.slug,
    order: String(record.order ?? 0),
    title: record.title,
    shortTitle: record.shortTitle,
    exploreLabel: record.exploreLabel,
    description: record.description,
    art: { src: record.art, alt: "" },
    cardStyle: entry.cover ? "cover" : "art",
    cardImage: record.cardImage ?? "",
    cardFocus: record.cardFocus ?? { x: 50, y: 50 },
    shortDescription: entry.shortDescription,
    onHomepage: entry.onHomepage,
    homepageLink: entry.homepageLink,
    pageLink: servicePageLink(record),
    tone: record.tone,
    chips: [...record.chips],
    recent: {
      project: record.recent.project,
      company: record.recent.company,
      thumb: {
        src: record.recent.thumb,
        alt: "",
        ...(thumbCrop ? { crop: thumbCrop } : {}),
      },
    },
    content: cloneServiceDetailContent(record.content),
  };
}

const filled = (...values: string[]) => values.some((value) => value.trim() !== "");

function cleanStrings(values: string[]) {
  return values.map((value) => value.trim()).filter(Boolean);
}

function cleanStats(stats: { value: string; label: string }[]) {
  return stats
    .filter((stat) => filled(stat.value, stat.label))
    .map((stat) => ({ value: stat.value.trim(), label: stat.label.trim() }));
}

type MomentItem = Extract<ServiceFeature, { kind: "moments" }>["items"][number];

function cleanMomentItems(items: MomentItem[]): MomentItem[] {
  return items
    .filter((item) => filled(item.title, item.description, item.image))
    .map((item) => ({
      title: item.title.trim(),
      description: item.description.trim(),
      image: item.image.trim(),
      ...(item.crop ? { crop: item.crop } : {}),
    }));
}

function cleanPoints(points: DetailPoint[]): DetailPoint[] {
  return points
    .filter((point) => filled(point.title, point.description, point.image ?? ""))
    .map((point) => {
      const image = point.image?.trim() ?? "";
      return {
        title: point.title.trim(),
        description: point.description.trim(),
        ...(image ? { image } : {}),
        ...(image && point.crop ? { crop: point.crop } : {}),
      };
    });
}

function cleanFeature(feature: ServiceFeature): ServiceFeature {
  const eyebrow = feature.eyebrow.trim();
  const title: [string, string] = [feature.title[0].trim(), feature.title[1].trim()];

  switch (feature.kind) {
    case "moments":
      return { kind: "moments", eyebrow, title, items: cleanMomentItems(feature.items) };
    case "channels":
      return {
        kind: "channels",
        eyebrow,
        title,
        groups: feature.groups
          .filter((group) => filled(group.title, group.caption) || group.tags.length > 0)
          .map((group) => {
            const image = group.image?.trim() ?? "";
            return {
              title: group.title.trim(),
              caption: group.caption.trim(),
              tags: cleanStrings(group.tags),
              ...(image ? { image } : {}),
            };
          }),
        stats: cleanStats(feature.stats),
      };
    case "types":
      return {
        kind: "types",
        eyebrow,
        title,
        stats: cleanStats(feature.stats),
        items: cleanPoints(feature.items),
      };
    case "system":
      return { kind: "system", eyebrow, title };
    case "situations":
      return {
        kind: "situations",
        eyebrow,
        title,
        copy: feature.copy.trim(),
        items: feature.items
          .filter((item) => filled(item.title, item.description) || item.includes.length > 0)
          .map((item) => ({
            title: item.title.trim(),
            description: item.description.trim(),
            includes: cleanStrings(item.includes),
            ...(item.badge?.trim() ? { badge: item.badge.trim() } : {}),
            ...(item.featured ? { featured: true } : {}),
          })),
      };
  }
}

function cleanCases(cases: ServiceCase[]) {
  return cases
    .filter((item) => filled(item.company, item.title, item.result, item.image) || item.tags.length > 0)
    .map((item) => {
      const image = item.image.trim();
      return {
        company: item.company.trim(),
        title: item.title.trim(),
        tags: cleanStrings(item.tags),
        result: item.result.trim(),
        image,
        ...(image && item.crop ? { crop: item.crop } : {}),
        alt: item.alt.trim(),
      };
    });
}

/** Form state to API input: trims text, drops blank rows and preserves image crops. */
export function toInput(state: ServiceFormState, slug: string): ServiceInput {
  const c = state.content;
  const order = Number(state.order);

  return {
    slug: slug.trim().toLowerCase() || undefined,
    order: Number.isFinite(order) ? order : 0,
    title: state.title.trim(),
    shortTitle: state.shortTitle.trim(),
    exploreLabel: state.exploreLabel.trim(),
    description: state.description.trim(),
    art: state.art.src.trim(),
    cardStyle: state.cardStyle,
    cardImage: state.cardImage.trim(),
    cardFocus: state.cardFocus,
    shortDescription: state.shortDescription.trim(),
    onHomepage: state.onHomepage,
    homepageLink: state.homepageLink.trim(),
    pageLink: state.pageLink.trim(),
    tone: state.tone,
    chips: cleanStrings(state.chips),
    recent: {
      project: state.recent.project.trim(),
      company: state.recent.company.trim(),
      thumb: state.recent.thumb.src.trim(),
      ...(state.recent.thumb.crop ? { thumbCrop: state.recent.thumb.crop } : {}),
    },
    content: {
      workCategory: c.workCategory.trim(),
      pill: c.pill.trim(),
      hero: {
        title: [c.hero.title[0].trim(), c.hero.title[1].trim()],
        copy: c.hero.copy.trim(),
        primary: c.hero.primary.trim(),
        secondary: c.hero.secondary.trim(),
        facts: [
          { value: c.hero.facts[0].value.trim(), label: c.hero.facts[0].label.trim() },
          { value: c.hero.facts[1].value.trim(), label: c.hero.facts[1].label.trim() },
        ],
        ...(c.hero.artSize !== undefined ? { artSize: c.hero.artSize } : {}),
      },
      why: {
        statement: c.why.statement.trim(),
        muted: c.why.muted.trim(),
        points: cleanPoints(c.why.points),
        ...(c.why.maxWidth !== undefined ? { maxWidth: c.why.maxWidth } : {}),
      },
      included: {
        ...(c.included.eyebrow?.trim() ? { eyebrow: c.included.eyebrow.trim() } : {}),
        ...(c.included.title
          ? { title: [c.included.title[0].trim(), c.included.title[1].trim()] as [string, string] }
          : {}),
        copy: c.included.copy.trim(),
        items: cleanStrings(c.included.items),
      },
      feature: cleanFeature(c.feature),
      process: {
        title: [c.process.title[0].trim(), c.process.title[1].trim()],
        pill: c.process.pill.trim(),
        steps: cleanPoints(c.process.steps),
      },
      selectedWork: {
        title: [c.selectedWork.title[0].trim(), c.selectedWork.title[1].trim()],
        linkLabel: c.selectedWork.linkLabel.trim(),
        ...(c.selectedWork.limit !== undefined ? { limit: c.selectedWork.limit } : {}),
        cases: cleanCases(c.selectedWork.cases ?? []),
      },
      testimonial: {
        lead: c.testimonial.lead.trim(),
        highlight: c.testimonial.highlight.trim(),
        name: c.testimonial.name.trim(),
        role: c.testimonial.role.trim(),
      },
      faqs: c.faqs
        .filter((faq) => filled(faq.question, faq.answer))
        .map((faq) => ({ question: faq.question.trim(), answer: faq.answer.trim() })),
      pairs: {
        note: c.pairs.note.trim(),
        items: c.pairs.items
          .filter((pair) => filled(pair.id, pair.description))
          .map((pair) => ({ id: pair.id.trim(), description: pair.description.trim() })),
      },
      consult: {
        title: [c.consult.title[0].trim(), c.consult.title[1].trim()],
        copy: c.consult.copy.trim(),
        service: c.consult.service.trim(),
        button: c.consult.button.trim(),
        introWidth: c.consult.introWidth,
        gap: c.consult.gap,
      },
    },
  };
}

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const imagePattern = /^(https?:\/\/|\/)/i;

const imageProblem = (src: string | undefined, label: string): string | null => {
  const value = src?.trim() ?? "";
  if (!value) return `${label} is required.`;
  if (!imagePattern.test(value)) return `${label} must start with https:// or /.`;
  return null;
};

const optionalImageProblem = (src: string | undefined, label: string): string | null => {
  const value = src?.trim() ?? "";
  if (value && !imagePattern.test(value)) return `${label} must start with https:// or /.`;
  return null;
};

const pointProblem = (
  points: DetailPoint[],
  label: string,
  imageRequired: boolean,
): string | null => {
  const active = points.filter((p) => filled(p.title, p.description, p.image ?? ""));
  for (let index = 0; index < active.length; index += 1) {
    const point = active[index];
    if (!point.title.trim()) return `Add a title for ${label} ${index + 1}.`;
    if (!point.description.trim()) return `Add a description for ${label} ${index + 1}.`;
    const problem = imageRequired
      ? imageProblem(point.image, `The image for ${label} ${index + 1}`)
      : optionalImageProblem(point.image, `The image for ${label} ${index + 1}`);
    if (problem) return problem;
  }
  return null;
};

const statProblem = (stats: { value: string; label: string }[], label: string): string | null => {
  const active = stats.filter((stat) => filled(stat.value, stat.label));
  for (let index = 0; index < active.length; index += 1) {
    if (!active[index].value.trim()) return `Add a value for ${label} ${index + 1}.`;
    if (!active[index].label.trim()) return `Add a label for ${label} ${index + 1}.`;
  }
  return null;
};

const featureProblem = (feature: ServiceFeature): string | null => {
  if (!feature.eyebrow.trim()) return "Add the small label in the feature section.";
  if (!feature.title[0].trim()) return "Add the feature heading.";

  switch (feature.kind) {
    case "moments": {
      const active = feature.items.filter((item) => filled(item.title, item.description, item.image));
      for (let index = 0; index < active.length; index += 1) {
        const item = active[index];
        if (!item.title.trim()) return `Add a title for moment card ${index + 1}.`;
        if (!item.description.trim()) return `Add a description for moment card ${index + 1}.`;
        const problem = imageProblem(item.image, `The image for moment card ${index + 1}`);
        if (problem) return problem;
      }
      return null;
    }
    case "channels": {
      const groups = feature.groups.filter(
        (group) => filled(group.title, group.caption) || group.tags.length > 0,
      );
      for (let index = 0; index < groups.length; index += 1) {
        if (!groups[index].title.trim()) return `Add a title for group ${index + 1}.`;
        if (!groups[index].caption.trim()) return `Add a caption for group ${index + 1}.`;
        const problem = optionalImageProblem(groups[index].image, `The image for group ${index + 1}`);
        if (problem) return problem;
      }
      return statProblem(feature.stats, "feature stat");
    }
    case "types": {
      const problem = statProblem(feature.stats, "feature stat");
      if (problem) return problem;
      return pointProblem(feature.items, "feature card", false);
    }
    case "system":
      return null;
    case "situations": {
      if (!feature.copy.trim()) return "Add the feature text.";
      const active = feature.items.filter(
        (item) => filled(item.title, item.description) || item.includes.length > 0,
      );
      for (let index = 0; index < active.length; index += 1) {
        if (!active[index].title.trim()) return `Add a title for situation ${index + 1}.`;
        if (!active[index].description.trim()) return `Add a description for situation ${index + 1}.`;
      }
      return null;
    }
  }
};

/** Checks the API would reject anyway, caught before the round trip with friendlier wording. */
export function validate(state: ServiceFormState, slug: string): string | null {
  const trimmedSlug = slug.trim().toLowerCase();
  if (!trimmedSlug) return "Add a title.";
  if (!slugPattern.test(trimmedSlug)) {
    return "The page address can only use lowercase letters, numbers and hyphens.";
  }
  if (!state.title.trim()) return "Add a title.";
  if (!state.shortTitle.trim()) return "Add a short title.";
  if (!state.exploreLabel.trim()) return "Add the text after “Explore”.";
  if (!state.description.trim()) return "Add a description for the service row.";

  const picture = state.cardStyle === "cover" ? state.cardImage : state.art.src;
  if (!picture.trim()) {
    return state.cardStyle === "cover" ? "Add the card photo." : "Add the floating image.";
  }
  // The other design's picture is kept too, so both must be files the site can show.
  if ([state.cardImage, state.art.src].some((src) => src.trim() && !isSiteImage(src))) {
    return "Upload the card picture instead of linking to another site.";
  }
  if (state.homepageLink.trim() && !imagePattern.test(state.homepageLink.trim())) {
    return "The homepage card link must be a page like /services or a full web address.";
  }
  if (state.pageLink.trim() && !imagePattern.test(state.pageLink.trim())) {
    return "The page to open must be a page like /how-we-work or a full web address.";
  }
  const thumbProblem = optionalImageProblem(state.recent.thumb.src, "The recent project picture");
  if (thumbProblem) return thumbProblem;

  const c = state.content;
  if (!c.workCategory.trim()) return "Add the work category.";
  if (!c.pill.trim()) return "Add the small badge above the heading.";
  if (!c.hero.title[0].trim()) return "Add the heading at the top of the page.";
  if (!c.hero.copy.trim()) return "Add the text at the top of the page.";
  if (!c.hero.primary.trim()) return "Add the primary button label.";
  if (!c.hero.secondary.trim()) return "Add the secondary button label.";
  for (let index = 0; index < c.hero.facts.length; index += 1) {
    if (!c.hero.facts[index].value.trim()) return `Add a value for hero fact ${index + 1}.`;
    if (!c.hero.facts[index].label.trim()) return `Add a label for hero fact ${index + 1}.`;
  }
  if (c.hero.artSize !== undefined && (!Number.isFinite(c.hero.artSize) || c.hero.artSize <= 0)) {
    return "Hero artwork size must be a positive number.";
  }

  if (!c.why.statement.trim()) return "Add the why statement.";
  if (!c.why.muted.trim()) return "Add the second sentence in “Why”.";
  const whyPointProblem = pointProblem(c.why.points, "why point", false);
  if (whyPointProblem) return whyPointProblem;
  if (c.why.maxWidth !== undefined && (!Number.isFinite(c.why.maxWidth) || c.why.maxWidth <= 0)) {
    return "Why max width must be a positive number.";
  }

  if (c.included.title && !c.included.title[0].trim()) return "Add the heading of “What's included”.";
  if (!c.included.copy.trim()) return "Add the included text.";
  const featureMsg = featureProblem(c.feature);
  if (featureMsg) return featureMsg;

  if (!c.process.title[0].trim()) return "Add the process heading.";
  if (!c.process.pill.trim()) return "Add the process badge.";
  const stepProblem = pointProblem(c.process.steps, "process step", false);
  if (stepProblem) return stepProblem;

  if (!c.selectedWork.title[0].trim()) return "Add the selected work heading.";
  if (!c.selectedWork.linkLabel.trim()) return "Add the selected work link label.";
  if (
    c.selectedWork.limit !== undefined &&
    (!Number.isInteger(c.selectedWork.limit) || c.selectedWork.limit <= 0)
  ) {
    return "Work limit must be a positive whole number.";
  }
  const activeCases = (c.selectedWork.cases ?? []).filter(
    (item) => filled(item.company, item.title, item.result, item.image) || item.tags.length > 0,
  );
  for (let index = 0; index < activeCases.length; index += 1) {
    const item = activeCases[index];
    if (!item.company.trim()) return `Add a company for case ${index + 1}.`;
    if (!item.title.trim()) return `Add a title for case ${index + 1}.`;
    if (!item.result.trim()) return `Add a result line for case ${index + 1}.`;
    const problem = imageProblem(item.image, `The image for case ${index + 1}`);
    if (problem) return problem;
  }

  if (!c.testimonial.lead.trim()) return "Add the testimonial lead text.";
  if (!c.testimonial.highlight.trim()) return "Add the testimonial highlight text.";
  if (!c.testimonial.name.trim()) return "Add the testimonial name.";
  if (!c.testimonial.role.trim()) return "Add the testimonial role.";

  const activeFaqs = c.faqs.filter((faq) => filled(faq.question, faq.answer));
  for (let index = 0; index < activeFaqs.length; index += 1) {
    if (!activeFaqs[index].question.trim()) return `Add the question for FAQ ${index + 1}.`;
    if (!activeFaqs[index].answer.trim()) return `Add the answer for FAQ ${index + 1}.`;
  }

  if (!c.pairs.note.trim()) return "Add the pairs note.";
  const activePairs = c.pairs.items.filter((pair) => filled(pair.id, pair.description));
  for (let index = 0; index < activePairs.length; index += 1) {
    if (!activePairs[index].id.trim()) return `Choose a service for pair ${index + 1}.`;
    if (!activePairs[index].description.trim()) return `Add a description for pair ${index + 1}.`;
  }

  if (!c.consult.title[0].trim()) return "Add the consult heading.";
  if (!c.consult.copy.trim()) return "Add the consult text.";
  if (!c.consult.service.trim()) return "Choose the default consult service.";
  if (!c.consult.button.trim()) return "Add the consult button label.";
  if (!Number.isFinite(c.consult.introWidth) || c.consult.introWidth <= 0) {
    return "Consult intro width must be a positive number.";
  }
  if (!Number.isFinite(c.consult.gap) || c.consult.gap < 0) {
    return "Consult gap must be zero or greater.";
  }

  return null;
}
