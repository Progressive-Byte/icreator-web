import { aboutLimits, normalizeAboutContent } from "@/lib/content/about-content";
import { checkLink } from "@/components/admin/editor/field-errors";
import { isSiteImage } from "@/lib/image-crop";
import type {
  AboutBeliefContent,
  AboutContent,
  AboutInput,
  AboutOfficeContent,
  AboutRecord,
  AboutStatContent,
  AboutTeamMemberContent,
  CardPicture,
  ProjectMedia,
} from "@/types";

export function emptyMedia(): ProjectMedia {
  return { src: "", alt: "" };
}

export function emptyStat(): AboutStatContent {
  return { value: "", label: "" };
}

const emptyPicture = (): CardPicture => ({
  cardStyle: "art",
  image: emptyMedia(),
  photo: "",
  focus: { x: 50, y: 50 },
});

export function emptyMember(): AboutTeamMemberContent {
  return { role: "", tag: "", bio: "", ...emptyPicture(), color: "#1872f8" };
}

export function emptyBelief(): AboutBeliefContent {
  return { title: "", description: "", ...emptyPicture() };
}

export function emptyOffice(): AboutOfficeContent {
  return { city: "", address: "", phone: "", image: emptyMedia() };
}

/** Builds fresh form state from a stored record (or the defaults when none exists yet). */
export function fromRecord(record?: AboutRecord | null): AboutContent {
  return normalizeAboutContent(record?.content);
}

const filled = (...values: string[]) => values.some((value) => value.trim() !== "");

function trimMedia(media: ProjectMedia): ProjectMedia {
  return {
    src: media.src.trim(),
    alt: media.alt.trim(),
    ...(media.crop ? { crop: media.crop } : {}),
  };
}

const trimPicture = (value: CardPicture): CardPicture => ({
  cardStyle: value.cardStyle,
  image: trimMedia(value.image),
  photo: value.photo.trim(),
  focus: value.focus,
});

function trimAll<T extends Record<string, string>>(fields: T): T {
  return Object.fromEntries(Object.entries(fields).map(([key, value]) => [key, value.trim()])) as T;
}

/** Items left completely empty are dropped on save. */
const activeMembers = (members: AboutTeamMemberContent[]) =>
  members.filter(({ role, tag, bio, image, photo }) => filled(role, tag, bio, image.src, photo));
const activeBeliefs = (items: AboutBeliefContent[]) =>
  items.filter(({ title, description, image, photo }) =>
    filled(title, description, image.src, photo),
  );
const activeOffices = (items: AboutOfficeContent[]) =>
  items.filter(({ city, address, phone, image }) => filled(city, address, phone, image.src));

/** Form state to API input: trims text, drops blank rows and preserves image crops. */
export function toInput(state: AboutContent): AboutInput {
  return {
    hero: {
      eyebrow: state.hero.eyebrow.trim(),
      heading: state.hero.heading.trim(),
      accent: state.hero.accent.trim(),
      paragraph: state.hero.paragraph.trim(),
      image: trimMedia(state.hero.image),
    },
    whoWeAre: {
      eyebrow: state.whoWeAre.eyebrow.trim(),
      heading: state.whoWeAre.heading.trim(),
      accent: state.whoWeAre.accent.trim(),
      paragraphs: state.whoWeAre.paragraphs.map((paragraph) => paragraph.trim()).filter(Boolean),
      image: trimMedia(state.whoWeAre.image),
      stats: state.whoWeAre.stats
        .filter((stat) => filled(stat.value, stat.label))
        .map((stat) => ({ value: stat.value.trim(), label: stat.label.trim() })),
    },
    beliefs: {
      eyebrow: state.beliefs.eyebrow.trim(),
      heading: state.beliefs.heading.trim(),
      accent: state.beliefs.accent.trim(),
      items: activeBeliefs(state.beliefs.items).map((belief) => ({
        title: belief.title.trim(),
        description: belief.description.trim(),
        ...trimPicture(belief),
      })),
    },
    serviceAreas: trimAll(state.serviceAreas),
    team: {
      eyebrow: state.team.eyebrow.trim(),
      heading: state.team.heading.trim(),
      accent: state.team.accent.trim(),
      copy: state.team.copy.trim(),
      members: activeMembers(state.team.members).map((member) => ({
        role: member.role.trim(),
        tag: member.tag.trim(),
        bio: member.bio.trim(),
        ...trimPicture(member),
        color: member.color.trim(),
      })),
    },
    offices: {
      eyebrow: state.offices.eyebrow.trim(),
      heading: state.offices.heading.trim(),
      accent: state.offices.accent.trim(),
      copy: state.offices.copy.trim(),
      items: activeOffices(state.offices.items).map((office) => ({
        city: office.city.trim(),
        address: office.address.trim(),
        phone: office.phone.trim(),
        image: trimMedia(office.image),
      })),
    },
    partners: trimAll(state.partners),
  };
}

const hexPattern = /^#[0-9a-f]{3,8}$/i;

function requiredProblem(value: string, label: string): string | null {
  return value.trim() ? null : `${label} is required.`;
}

function imageProblem(media: ProjectMedia, label: string): string | null {
  const src = media.src.trim();
  if (!src) return `${label} is required.`;
  if (!isSiteImage(src))
    return `Upload ${label.charAt(0).toLowerCase()}${label.slice(1)} instead of linking to another site.`;
  return null;
}

/** The chosen design needs its picture; the other one is kept, so it must be usable too. */
function pictureProblem({ cardStyle, image, photo }: CardPicture, name: string): string | null {
  if (cardStyle === "cover" ? !photo.trim() : !image.src.trim())
    return `Add a picture for ${name}.`;
  if ([image.src, photo].some((src) => src.trim() && !isSiteImage(src))) {
    return `Upload the picture for ${name} instead of linking to another site.`;
  }
  return null;
}

function statProblem(stats: AboutStatContent[], label: string): string | null {
  const active = stats.filter((stat) => filled(stat.value, stat.label));
  if (active.length > aboutLimits.stats) return `Keep ${label} to ${aboutLimits.stats} or fewer.`;
  for (let index = 0; index < active.length; index += 1) {
    if (!active[index].value.trim()) return `Add a value for ${label} ${index + 1}.`;
    if (!active[index].label.trim()) return `Add a label for ${label} ${index + 1}.`;
  }
  return null;
}

/** Checks the API would reject anyway, caught before the round trip with friendlier wording. */
export function validate(state: AboutContent): string | null {
  const hero = state.hero;
  let problem = requiredProblem(hero.eyebrow, "The hero small label");
  if (problem) return problem;
  problem = requiredProblem(hero.heading, "The hero heading");
  if (problem) return problem;
  problem = requiredProblem(hero.paragraph, "The hero paragraph");
  if (problem) return problem;
  problem = imageProblem(hero.image, "The hero image");
  if (problem) return problem;

  const whoWeAre = state.whoWeAre;
  problem = requiredProblem(whoWeAre.eyebrow, "The Who we are small label");
  if (problem) return problem;
  problem = requiredProblem(whoWeAre.heading, "The Who we are heading");
  if (problem) return problem;

  const paragraphs = whoWeAre.paragraphs.map((paragraph) => paragraph.trim()).filter(Boolean);
  if (paragraphs.length === 0) {
    return "Add at least one paragraph to the Who we are section.";
  }
  if (paragraphs.length > aboutLimits.paragraphs) {
    return `Keep Who we are paragraphs to ${aboutLimits.paragraphs} or fewer.`;
  }
  problem = imageProblem(whoWeAre.image, "The Who we are image");
  if (problem) return problem;
  problem = statProblem(whoWeAre.stats, "Who we are stat");
  if (problem) return problem;

  const { beliefs, serviceAreas, offices, partners } = state;
  problem =
    requiredProblem(beliefs.eyebrow, "The beliefs small label") ??
    requiredProblem(beliefs.heading, "The beliefs heading");
  if (problem) return problem;
  for (const [index, belief] of activeBeliefs(beliefs.items).entries()) {
    const name = `belief ${index + 1}`;
    if (!belief.title.trim()) return `Add a title for ${name}.`;
    if (!belief.description.trim()) return `Add a text for ${name}.`;
    problem = pictureProblem(belief, name);
    if (problem) return problem;
  }

  problem =
    requiredProblem(serviceAreas.eyebrow, "The services small label") ??
    requiredProblem(serviceAreas.heading, "The services heading");
  if (problem) return problem;

  const team = state.team;
  problem = requiredProblem(team.eyebrow, "The team small label");
  if (problem) return problem;
  problem = requiredProblem(team.heading, "The team heading");
  if (problem) return problem;
  problem = requiredProblem(team.copy, "The team copy");
  if (problem) return problem;

  const members = activeMembers(team.members);
  if (members.length > aboutLimits.teamMembers) {
    return `Keep team members to ${aboutLimits.teamMembers} or fewer.`;
  }

  for (let index = 0; index < members.length; index += 1) {
    const member = members[index];
    if (!member.role.trim()) return `Add a role for team member ${index + 1}.`;
    if (!member.tag.trim()) return `Add a tag for team member ${index + 1}.`;
    if (!member.bio.trim()) return `Add a bio for team member ${index + 1}.`;
    const memberImage = pictureProblem(member, `team member ${index + 1}`);
    if (memberImage) return memberImage;
    if (!member.color.trim()) return `Add a color for team member ${index + 1}.`;
    if (!hexPattern.test(member.color.trim())) {
      return `The color for team member ${index + 1} must be a hex value like #1872f8.`;
    }
  }

  problem =
    requiredProblem(offices.eyebrow, "The offices small label") ??
    requiredProblem(offices.heading, "The offices heading");
  if (problem) return problem;
  for (const [index, office] of activeOffices(offices.items).entries()) {
    const name = `office ${index + 1}`;
    if (!office.city.trim()) return `Add a city for ${name}.`;
    if (!office.address.trim()) return `Add an address for ${name}.`;
    problem = imageProblem(office.image, `The photo for ${name}`);
    if (problem) return problem;
  }

  problem =
    requiredProblem(partners.heading, "The partners heading") ??
    requiredProblem(partners.buttonLabel, "The partners button text") ??
    requiredProblem(partners.buttonHref, "The partners button link");
  if (problem) return problem;
  if (checkLink(partners.buttonHref)) {
    return "The partners button needs a page like /contact or a full web address.";
  }

  return null;
}
