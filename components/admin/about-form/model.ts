import { aboutLimits, normalizeAboutContent } from "@/lib/content/about-content";
import type {
  AboutContent,
  AboutInput,
  AboutRecord,
  AboutStatContent,
  AboutTeamMemberContent,
  ProjectMedia,
} from "@/types";

export function emptyMedia(): ProjectMedia {
  return { src: "", alt: "" };
}

export function emptyStat(): AboutStatContent {
  return { value: "", label: "" };
}

export function emptyMember(): AboutTeamMemberContent {
  return { role: "", tag: "", bio: "", image: emptyMedia(), color: "#1872f8" };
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
    team: {
      eyebrow: state.team.eyebrow.trim(),
      heading: state.team.heading.trim(),
      accent: state.team.accent.trim(),
      copy: state.team.copy.trim(),
      members: state.team.members
        .filter((member) => filled(member.role, member.tag, member.bio, member.image.src))
        .map((member) => ({
          role: member.role.trim(),
          tag: member.tag.trim(),
          bio: member.bio.trim(),
          image: trimMedia(member.image),
          color: member.color.trim(),
        })),
    },
  };
}

const imagePattern = /^(https?:\/\/|\/)/i;
const hexPattern = /^#[0-9a-f]{3,8}$/i;

function requiredProblem(value: string, label: string): string | null {
  return value.trim() ? null : `${label} is required.`;
}

function imageProblem(media: ProjectMedia, label: string): string | null {
  const src = media.src.trim();
  if (!src) return `${label} is required.`;
  if (!imagePattern.test(src)) return `${label} must start with https:// or /.`;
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

  const team = state.team;
  problem = requiredProblem(team.eyebrow, "The team small label");
  if (problem) return problem;
  problem = requiredProblem(team.heading, "The team heading");
  if (problem) return problem;
  problem = requiredProblem(team.copy, "The team copy");
  if (problem) return problem;

  const activeMembers = team.members.filter((member) =>
    filled(member.role, member.tag, member.bio, member.image.src),
  );
  if (activeMembers.length > aboutLimits.teamMembers) {
    return `Keep team members to ${aboutLimits.teamMembers} or fewer.`;
  }

  for (let index = 0; index < activeMembers.length; index += 1) {
    const member = activeMembers[index];
    if (!member.role.trim()) return `Add a role for team member ${index + 1}.`;
    if (!member.tag.trim()) return `Add a tag for team member ${index + 1}.`;
    if (!member.bio.trim()) return `Add a bio for team member ${index + 1}.`;
    const memberImage = imageProblem(member.image, `The image for team member ${index + 1}`);
    if (memberImage) return memberImage;
    if (!member.color.trim()) return `Add a color for team member ${index + 1}.`;
    if (!hexPattern.test(member.color.trim())) {
      return `The color for team member ${index + 1} must be a hex value like #1872f8.`;
    }
  }

  return null;
}
