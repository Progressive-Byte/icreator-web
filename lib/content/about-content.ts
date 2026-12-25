import type {
  AboutBeliefContent,
  AboutContent,
  AboutOfficeContent,
  AboutStatContent,
  AboutTeamMemberContent,
  CardPicture,
  ProjectMedia,
} from "../../types";
import type { ImageCrop } from "../image-crop";
import { beliefs as defaultBeliefs, team as defaultTeam, whoWeAreStats } from "./about";

/** Limits shared by the admin form validation and the API schema. */
export const aboutLimits = {
  heroEyebrow: 80,
  heading: 160,
  accent: 160,
  heroParagraph: 800,
  eyebrow: 80,
  sectionHeading: 160,
  sectionAccent: 160,
  whoWeAreParagraph: 800,
  paragraphs: 6,
  stats: 6,
  statValue: 80,
  statLabel: 160,
  teamCopy: 800,
  teamMembers: 12,
  memberRole: 80,
  memberTag: 120,
  memberBio: 400,
  memberColor: 32,
  beliefs: 6,
  beliefTitle: 60,
  beliefText: 240,
  offices: 4,
  officeCity: 40,
  officeAddress: 200,
  officePhone: 40,
  buttonLabel: 60,
  buttonHref: 300,
  alt: 300,
  mediaUrl: 500,
} as const;

const emptyMedia: ProjectMedia = { src: "", alt: "" };

function cloneMedia(media: ProjectMedia): ProjectMedia {
  return {
    src: media.src,
    alt: media.alt,
    ...(media.crop ? { crop: { ...media.crop } } : {}),
  };
}

function cloneStat(stat: AboutStatContent): AboutStatContent {
  return { value: stat.value, label: stat.label };
}

/** The "art" design with a picture, before a photo was ever chosen. */
const artPicture = (image: ProjectMedia): CardPicture => ({
  cardStyle: "art",
  image,
  photo: "",
  focus: { x: 50, y: 50 },
});

function buildDefaultAboutContent(): AboutContent {
  return {
    hero: {
      eyebrow: "About iCreator",
      heading: "Strategic growth partner",
      accent: "for sci-tech brands.",
      paragraph:
        "We help technology and innovation companies turn complex technology, products and commercial value into a brand people understand, trust and choose.",
      image: {
        src: "/images/about/hero-team.jpg",
        alt: "The iCreator team in a working session",
      },
    },
    whoWeAre: {
      eyebrow: "Who we are",
      heading: "We set the direction with you,",
      accent: "then build it together.",
      paragraphs: [
        "We define the brand direction together with our clients, turn strategy into content and communication action, and keep building brand equity through staged reviews.",
        "One project lead coordinates strategy, PR, content and visual work. We do not stop at delivering a plan, and we do not treat growth as exposure alone.",
      ],
      image: {
        src: "/images/about/founders.jpg",
        alt: "The iCreator founders",
      },
      stats: whoWeAreStats.map(cloneStat),
    },
    beliefs: {
      eyebrow: "What we believe",
      heading: "Three things",
      accent: "we hold on to.",
      items: defaultBeliefs.map(({ title, description, icon }) => ({
        title,
        description,
        ...artPicture({ src: icon, alt: "" }),
      })),
    },
    serviceAreas: {
      eyebrow: "What we do",
      heading: "One team,",
      accent: "six service areas.",
      copy: "Five specialist areas plus custom growth co-creation, all coordinated by one project lead.",
    },
    team: {
      eyebrow: "Alliance Team",
      heading: "The roles",
      accent: "you will work with.",
      copy: "One overall lead and a fixed cross-functional team stay with you, so you never re-brief from scratch.",
      members: defaultTeam.map((member) => ({
        role: member.role,
        tag: member.tag,
        bio: member.bio,
        ...artPicture({
          src: member.image,
          alt: member.role,
          ...(member.crop ? { crop: { ...member.crop } } : {}),
        }),
        color: member.color,
      })),
    },
    offices: {
      eyebrow: "Where we work",
      heading: "Two offices,",
      accent: "no single market.",
      copy: "We work with teams wherever they are. Visits by appointment, meetings online by default.",
      items: [
        {
          city: "Hong Kong",
          address:
            "Flat B3, 10/F Loyong Court Commercial Building, 212-220 Lockhart Road, Wan Chai, HK",
          phone: "+852 5999 1089",
          image: { src: "/images/offices/hong-kong.jpg", alt: "Hong Kong skyline" },
        },
        {
          city: "Shenzhen",
          address:
            "20E, Huaduyuan Building, #3002 Dongmen South Road, Nanhu Street, Luohu District, Shenzhen PRC",
          phone: "+86 15817271964",
          image: { src: "/images/offices/shenzhen.jpg", alt: "Shenzhen skyline" },
        },
      ],
    },
    partners: {
      heading: "From one-person AI companies",
      accent: "to hard-tech teams.",
      buttonLabel: "Start a conversation",
      buttonHref: "/contact",
    },
  };
}

export const defaultAboutContent = buildDefaultAboutContent();

type UnknownRecord = Record<string, unknown>;

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asText(value: unknown, fallback: string) {
  return typeof value === "string" ? value : fallback;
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

function asStat(value: unknown): AboutStatContent | null {
  if (!isRecord(value)) return null;
  return { value: asText(value.value, ""), label: asText(value.label, "") };
}

const asPercent = (value: unknown) =>
  typeof value === "number" && value >= 0 && value <= 100 ? value : 50;

/** Pictures saved before there was a choice of design are transparent ones. */
function asPicture(value: UnknownRecord): CardPicture {
  const focus = isRecord(value.focus) ? value.focus : {};
  return {
    cardStyle: value.cardStyle === "cover" ? "cover" : "art",
    image: mediaOr(value.image, emptyMedia),
    photo: asText(value.photo, "").trim(),
    focus: { x: asPercent(focus.x), y: asPercent(focus.y) },
  };
}

function asBelief(value: unknown): AboutBeliefContent | null {
  if (!isRecord(value)) return null;
  return {
    title: asText(value.title, ""),
    description: asText(value.description, ""),
    ...asPicture(value),
  };
}

function asOffice(value: unknown): AboutOfficeContent | null {
  if (!isRecord(value)) return null;
  return {
    city: asText(value.city, ""),
    address: asText(value.address, ""),
    phone: asText(value.phone, ""),
    image: mediaOr(value.image, emptyMedia),
  };
}

function asMember(value: unknown): AboutTeamMemberContent | null {
  if (!isRecord(value)) return null;

  const color = asText(value.color, "#1872f8");
  return {
    role: asText(value.role, ""),
    tag: asText(value.tag, ""),
    bio: asText(value.bio, ""),
    ...asPicture(value),
    color: color || "#1872f8",
  };
}

function listOrDefault<T>(
  value: unknown,
  fallback: T[],
  mapper: (item: unknown) => T | null,
): T[] {
  if (!Array.isArray(value)) return fallback.map((item) => JSON.parse(JSON.stringify(item)) as T);
  return value.map(mapper).filter((item): item is T => item !== null);
}

/** Fills missing About fields from the defaults while preserving explicit empty values. */
export function normalizeAboutContent(value: unknown): AboutContent {
  const defaults = buildDefaultAboutContent();
  const root = isRecord(value) ? value : {};
  const hero = isRecord(root.hero) ? root.hero : {};
  const whoWeAre = isRecord(root.whoWeAre) ? root.whoWeAre : {};
  const beliefs = isRecord(root.beliefs) ? root.beliefs : {};
  const serviceAreas = isRecord(root.serviceAreas) ? root.serviceAreas : {};
  const teamSection = isRecord(root.team) ? root.team : {};
  const offices = isRecord(root.offices) ? root.offices : {};
  const partners = isRecord(root.partners) ? root.partners : {};

  return {
    hero: {
      eyebrow: asText(hero.eyebrow, defaults.hero.eyebrow),
      heading: asText(hero.heading, defaults.hero.heading),
      accent: asText(hero.accent, defaults.hero.accent),
      paragraph: asText(hero.paragraph, defaults.hero.paragraph),
      image: mediaOr(hero.image, defaults.hero.image),
    },
    whoWeAre: {
      eyebrow: asText(whoWeAre.eyebrow, defaults.whoWeAre.eyebrow),
      heading: asText(whoWeAre.heading, defaults.whoWeAre.heading),
      accent: asText(whoWeAre.accent, defaults.whoWeAre.accent),
      paragraphs: asStringList(whoWeAre.paragraphs, defaults.whoWeAre.paragraphs),
      image: mediaOr(whoWeAre.image, defaults.whoWeAre.image),
      stats: listOrDefault(whoWeAre.stats, defaults.whoWeAre.stats, asStat),
    },
    beliefs: {
      eyebrow: asText(beliefs.eyebrow, defaults.beliefs.eyebrow),
      heading: asText(beliefs.heading, defaults.beliefs.heading),
      accent: asText(beliefs.accent, defaults.beliefs.accent),
      items: listOrDefault(beliefs.items, defaults.beliefs.items, asBelief),
    },
    serviceAreas: {
      eyebrow: asText(serviceAreas.eyebrow, defaults.serviceAreas.eyebrow),
      heading: asText(serviceAreas.heading, defaults.serviceAreas.heading),
      accent: asText(serviceAreas.accent, defaults.serviceAreas.accent),
      copy: asText(serviceAreas.copy, defaults.serviceAreas.copy),
    },
    team: {
      eyebrow: asText(teamSection.eyebrow, defaults.team.eyebrow),
      heading: asText(teamSection.heading, defaults.team.heading),
      accent: asText(teamSection.accent, defaults.team.accent),
      copy: asText(teamSection.copy, defaults.team.copy),
      members: listOrDefault(teamSection.members, defaults.team.members, asMember),
    },
    offices: {
      eyebrow: asText(offices.eyebrow, defaults.offices.eyebrow),
      heading: asText(offices.heading, defaults.offices.heading),
      accent: asText(offices.accent, defaults.offices.accent),
      copy: asText(offices.copy, defaults.offices.copy),
      items: listOrDefault(offices.items, defaults.offices.items, asOffice),
    },
    partners: {
      heading: asText(partners.heading, defaults.partners.heading),
      accent: asText(partners.accent, defaults.partners.accent),
      buttonLabel: asText(partners.buttonLabel, defaults.partners.buttonLabel),
      buttonHref: asText(partners.buttonHref, defaults.partners.buttonHref),
    },
  };
}
