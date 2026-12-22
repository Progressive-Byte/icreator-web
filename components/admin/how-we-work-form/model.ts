import { normalizeHowWeWorkContent } from "@/lib/content/how-we-work-content";
import type {
  HowWeWorkAllianceSideContent,
  HowWeWorkContent,
  HowWeWorkFaqContent,
  HowWeWorkInput,
  HowWeWorkPlanContent,
  HowWeWorkRecord,
  HowWeWorkResponsePointContent,
  HowWeWorkStatContent,
  HowWeWorkStepContent,
  ProjectMedia,
} from "@/types";

export function emptyMedia(): ProjectMedia {
  return { src: "", alt: "" };
}

export function emptyPlan(): HowWeWorkPlanContent {
  return {
    name: "",
    price: "",
    priceNote: "",
    description: "",
    includes: [],
    cta: "",
  };
}

export function emptySide(): HowWeWorkAllianceSideContent {
  return { title: "", caption: "", image: emptyMedia(), tags: [] };
}

export function emptyStat(): HowWeWorkStatContent {
  return { value: "", label: "" };
}

export function emptyStep(): HowWeWorkStepContent {
  return { title: "", description: "" };
}

export function emptyPoint(): HowWeWorkResponsePointContent {
  return { title: "", description: "", image: emptyMedia() };
}

export function emptyFaq(): HowWeWorkFaqContent {
  return { question: "", answer: "" };
}

/** Builds fresh form state from a stored record (or the defaults when none exists yet). */
export function fromRecord(record?: HowWeWorkRecord | null): HowWeWorkContent {
  return normalizeHowWeWorkContent(record?.content);
}

const filled = (...values: string[]) => values.some((value) => value.trim() !== "");

function cleanStrings(values: string[]) {
  return values.map((value) => value.trim()).filter(Boolean);
}

function trimMedia(media: ProjectMedia): ProjectMedia {
  return {
    src: media.src.trim(),
    alt: media.alt.trim(),
    ...(media.crop ? { crop: media.crop } : {}),
  };
}

function cleanStats(stats: HowWeWorkStatContent[]) {
  return stats
    .filter((stat) => filled(stat.value, stat.label))
    .map((stat) => ({ value: stat.value.trim(), label: stat.label.trim() }));
}

function cleanSteps(steps: HowWeWorkStepContent[]) {
  return steps
    .filter((step) => filled(step.title, step.description))
    .map((step) => ({ title: step.title.trim(), description: step.description.trim() }));
}

function cleanFaqs(faqs: HowWeWorkFaqContent[]) {
  return faqs
    .filter((faq) => filled(faq.question, faq.answer))
    .map((faq) => ({ question: faq.question.trim(), answer: faq.answer.trim() }));
}

/** Form state to API input: trims text, drops blank rows and preserves image crops. */
export function toInput(state: HowWeWorkContent): HowWeWorkInput {
  return {
    hero: {
      heading: state.hero.heading.trim(),
      accent: state.hero.accent.trim(),
      copy: state.hero.copy.trim(),
      linkLabel: state.hero.linkLabel.trim(),
      linkHref: state.hero.linkHref.trim(),
      artLeft: trimMedia(state.hero.artLeft),
      artRight: trimMedia(state.hero.artRight),
    },
    plans: {
      navLabel: state.plans.navLabel.trim(),
      eyebrow: state.plans.eyebrow.trim(),
      heading: state.plans.heading.trim(),
      accent: state.plans.accent.trim(),
      copy: state.plans.copy.trim(),
      items: state.plans.items
        .filter(
          (plan) =>
            filled(plan.name, plan.price, plan.priceNote, plan.description, plan.cta) ||
            plan.includes.length > 0,
        )
        .map((plan) => {
          const badge = plan.badge?.trim() ?? "";
          return {
            name: plan.name.trim(),
            price: plan.price.trim(),
            priceNote: plan.priceNote.trim(),
            description: plan.description.trim(),
            includes: cleanStrings(plan.includes),
            cta: plan.cta.trim(),
            ...(plan.core ? { core: true } : {}),
            ...(badge ? { badge } : {}),
          };
        }),
    },
    alliance: {
      navLabel: state.alliance.navLabel.trim(),
      eyebrow: state.alliance.eyebrow.trim(),
      heading: state.alliance.heading.trim(),
      accent: state.alliance.accent.trim(),
      sides: state.alliance.sides
        .filter(
          (side) =>
            filled(side.title, side.caption, side.image.src) || side.tags.length > 0,
        )
        .map((side) => ({
          title: side.title.trim(),
          caption: side.caption.trim(),
          image: trimMedia(side.image),
          tags: cleanStrings(side.tags),
        })),
      stats: cleanStats(state.alliance.stats),
    },
    process: {
      navLabel: state.process.navLabel.trim(),
      eyebrow: state.process.eyebrow.trim(),
      heading: state.process.heading.trim(),
      accent: state.process.accent.trim(),
      pill: state.process.pill.trim(),
      steps: cleanSteps(state.process.steps),
    },
    growCare: {
      navLabel: state.growCare.navLabel.trim(),
      eyebrow: state.growCare.eyebrow.trim(),
      heading: state.growCare.heading.trim(),
      accent: state.growCare.accent.trim(),
      stats: cleanStats(state.growCare.stats),
      image: trimMedia(state.growCare.image),
      steps: cleanSteps(state.growCare.steps),
    },
    response: {
      navLabel: state.response.navLabel.trim(),
      statement: state.response.statement.trim(),
      muted: state.response.muted.trim(),
      points: state.response.points
        .filter(
          (point) =>
            filled(point.label ?? "", point.title, point.description) ||
            Boolean(point.image?.src.trim()),
        )
        .map((point) => {
          const label = point.label?.trim() ?? "";
          const image = point.image?.src.trim() ? trimMedia(point.image) : undefined;
          return {
            title: point.title.trim(),
            description: point.description.trim(),
            ...(label ? { label } : {}),
            ...(image ? { image } : {}),
          };
        }),
    },
    languages: {
      navLabel: state.languages.navLabel.trim(),
      heading: state.languages.heading.trim(),
      accent: state.languages.accent.trim(),
      image: trimMedia(state.languages.image),
      items: cleanStrings(state.languages.items),
      ctaLabel: state.languages.ctaLabel.trim(),
      ctaHref: state.languages.ctaHref.trim(),
    },
    faq: {
      eyebrow: state.faq.eyebrow.trim(),
      heading: state.faq.heading.trim(),
      accent: state.faq.accent.trim(),
      copy: state.faq.copy.trim(),
      items: cleanFaqs(state.faq.items),
    },
    consult: {
      heading: state.consult.heading.trim(),
      accent: state.consult.accent.trim(),
      copy: state.consult.copy.trim(),
      service: state.consult.service.trim(),
      button: state.consult.button.trim(),
    },
  };
}

const linkPattern = /^(https?:\/\/|\/|#|mailto:|tel:)/i;
const imagePattern = /^(https?:\/\/|\/)/i;

function requiredProblem(value: string, label: string): string | null {
  return value.trim() ? null : `${label} is required.`;
}

function linkProblem(value: string, label: string): string | null {
  if (!value.trim()) return `${label} is required.`;
  if (!linkPattern.test(value.trim())) {
    return `${label} must start with https://, /, #, mailto: or tel:.`;
  }
  return null;
}

function imageProblem(media: ProjectMedia, label: string): string | null {
  const src = media.src.trim();
  if (!src) return `${label} is required.`;
  if (!imagePattern.test(src)) return `${label} must start with https:// or /.`;
  return null;
}

function optionalImageProblem(media: ProjectMedia | undefined, label: string): string | null {
  const src = media?.src.trim() ?? "";
  if (src && !imagePattern.test(src)) return `${label} must start with https:// or /.`;
  return null;
}

function statsProblem(stats: HowWeWorkStatContent[], label: string): string | null {
  const active = stats.filter((stat) => filled(stat.value, stat.label));
  for (let index = 0; index < active.length; index += 1) {
    if (!active[index].value.trim()) return `Add a value for ${label} ${index + 1}.`;
    if (!active[index].label.trim()) return `Add a label for ${label} ${index + 1}.`;
  }
  return null;
}

function stepsProblem(steps: HowWeWorkStepContent[], label: string): string | null {
  const active = steps.filter((step) => filled(step.title, step.description));
  for (let index = 0; index < active.length; index += 1) {
    if (!active[index].title.trim()) return `Add a title for ${label} ${index + 1}.`;
    if (!active[index].description.trim()) return `Add a description for ${label} ${index + 1}.`;
  }
  return null;
}

/** Checks the API would reject anyway, caught before the round trip with friendlier wording. */
export function validate(state: HowWeWorkContent): string | null {
  const hero = state.hero;
  let problem = requiredProblem(hero.heading, "The hero heading");
  if (problem) return problem;
  problem = requiredProblem(hero.copy, "The hero copy");
  if (problem) return problem;
  problem = requiredProblem(hero.linkLabel, "The hero link label");
  if (problem) return problem;
  problem = linkProblem(hero.linkHref, "The hero link");
  if (problem) return problem;
  problem = imageProblem(hero.artLeft, "The left hero artwork");
  if (problem) return problem;
  problem = imageProblem(hero.artRight, "The right hero artwork");
  if (problem) return problem;

  const plans = state.plans;
  problem = requiredProblem(plans.navLabel, "The Plans chip label");
  if (problem) return problem;
  problem = requiredProblem(plans.eyebrow, "The Plans eyebrow");
  if (problem) return problem;
  problem = requiredProblem(plans.heading, "The Plans heading");
  if (problem) return problem;
  problem = requiredProblem(plans.copy, "The Plans copy");
  if (problem) return problem;
  const activePlans = plans.items.filter(
    (plan) =>
      filled(plan.name, plan.price, plan.priceNote, plan.description, plan.cta) ||
      plan.includes.length > 0,
  );
  for (let index = 0; index < activePlans.length; index += 1) {
    const plan = activePlans[index];
    if (!plan.name.trim()) return `Add a name for plan ${index + 1}.`;
    if (!plan.price.trim()) return `Add a price for plan ${index + 1}.`;
    if (!plan.priceNote.trim()) return `Add a price note for plan ${index + 1}.`;
    if (!plan.description.trim()) return `Add a description for plan ${index + 1}.`;
    if (!plan.cta.trim()) return `Add a CTA label for plan ${index + 1}.`;
  }

  const alliance = state.alliance;
  problem = requiredProblem(alliance.navLabel, "The Alliance Team chip label");
  if (problem) return problem;
  problem = requiredProblem(alliance.eyebrow, "The Alliance Team eyebrow");
  if (problem) return problem;
  problem = requiredProblem(alliance.heading, "The Alliance Team heading");
  if (problem) return problem;
  const activeSides = alliance.sides.filter(
    (side) => filled(side.title, side.caption, side.image.src) || side.tags.length > 0,
  );
  for (let index = 0; index < activeSides.length; index += 1) {
    const side = activeSides[index];
    if (!side.title.trim()) return `Add a title for side ${index + 1}.`;
    if (!side.caption.trim()) return `Add a caption for side ${index + 1}.`;
    const sideImage = imageProblem(side.image, `The image for side ${index + 1}`);
    if (sideImage) return sideImage;
  }
  problem = statsProblem(alliance.stats, "Alliance stat");
  if (problem) return problem;

  const process = state.process;
  problem = requiredProblem(process.navLabel, "The Process chip label");
  if (problem) return problem;
  problem = requiredProblem(process.eyebrow, "The Process eyebrow");
  if (problem) return problem;
  problem = requiredProblem(process.heading, "The Process heading");
  if (problem) return problem;
  problem = requiredProblem(process.pill, "The Process pill");
  if (problem) return problem;
  problem = stepsProblem(process.steps, "process step");
  if (problem) return problem;

  const growCare = state.growCare;
  problem = requiredProblem(growCare.navLabel, "The GROW-CARE chip label");
  if (problem) return problem;
  problem = requiredProblem(growCare.eyebrow, "The GROW-CARE eyebrow");
  if (problem) return problem;
  problem = requiredProblem(growCare.heading, "The GROW-CARE heading");
  if (problem) return problem;
  problem = statsProblem(growCare.stats, "GROW-CARE stat");
  if (problem) return problem;
  problem = imageProblem(growCare.image, "The GROW-CARE image");
  if (problem) return problem;
  problem = stepsProblem(growCare.steps, "GROW-CARE step");
  if (problem) return problem;

  const response = state.response;
  problem = requiredProblem(response.navLabel, "The Response chip label");
  if (problem) return problem;
  problem = requiredProblem(response.statement, "The response statement");
  if (problem) return problem;
  problem = requiredProblem(response.muted, "The response muted line");
  if (problem) return problem;
  const activePoints = response.points.filter(
    (point) =>
      filled(point.label ?? "", point.title, point.description) ||
      Boolean(point.image?.src.trim()),
  );
  for (let index = 0; index < activePoints.length; index += 1) {
    const point = activePoints[index];
    if (!point.title.trim()) return `Add a title for response point ${index + 1}.`;
    if (!point.description.trim()) {
      return `Add a description for response point ${index + 1}.`;
    }
    const pointImage = optionalImageProblem(point.image, `The image for response point ${index + 1}`);
    if (pointImage) return pointImage;
  }

  const languages = state.languages;
  problem = requiredProblem(languages.navLabel, "The Languages chip label");
  if (problem) return problem;
  problem = requiredProblem(languages.heading, "The Languages heading");
  if (problem) return problem;
  problem = imageProblem(languages.image, "The languages image");
  if (problem) return problem;
  problem = requiredProblem(languages.ctaLabel, "The languages CTA label");
  if (problem) return problem;
  problem = linkProblem(languages.ctaHref, "The languages CTA link");
  if (problem) return problem;

  const faq = state.faq;
  problem = requiredProblem(faq.eyebrow, "The FAQ eyebrow");
  if (problem) return problem;
  problem = requiredProblem(faq.heading, "The FAQ heading");
  if (problem) return problem;
  problem = requiredProblem(faq.copy, "The FAQ copy");
  if (problem) return problem;
  const activeFaqs = faq.items.filter((item) => filled(item.question, item.answer));
  for (let index = 0; index < activeFaqs.length; index += 1) {
    if (!activeFaqs[index].question.trim()) return `Add the question for FAQ ${index + 1}.`;
    if (!activeFaqs[index].answer.trim()) return `Add the answer for FAQ ${index + 1}.`;
  }

  const consult = state.consult;
  problem = requiredProblem(consult.heading, "The consult heading");
  if (problem) return problem;
  problem = requiredProblem(consult.copy, "The consult copy");
  if (problem) return problem;
  problem = requiredProblem(consult.service, "The consult default service");
  if (problem) return problem;
  problem = requiredProblem(consult.button, "The consult button label");
  if (problem) return problem;

  return null;
}
