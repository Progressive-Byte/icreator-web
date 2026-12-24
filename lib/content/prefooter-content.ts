import type { FooterContent, FooterLink, FooterOffice, PrefooterContent, ProjectMedia } from "../../types";
import type { ImageCrop } from "../image-crop";

/** Limits shared by the admin form validation and the API schema. */
export const prefooterLimits = {
  alt: 300,
  mediaUrl: 500,
  heading: 60,
  paragraph: 200,
  buttonLabel: 40,
  href: 300,
  contact: 80,
  phones: 4,
  offices: 4,
  city: 40,
  address: 200,
  links: 8,
  linkLabel: 40,
  copyright: 120,
} as const;

const defaultLogo: ProjectMedia = { src: "/images/mask.png", alt: "" };

/** The same logo as in the navbar. */
export const defaultWordmark: ProjectMedia = { src: "/logo.svg", alt: "" };

const defaultFooter: FooterContent = {
  heading: "Have a brand",
  accent: "to build?",
  paragraph: "Tell us what you need. We reply within one working day.",
  buttonLabel: "Start a project",
  buttonHref: "/contact",
  email: "iCreatorBrand@gmail.com",
  phones: ["+852 5999 1089", "+86 15817271964"],
  whatsapp: "+852 5999 1089",
  wechatId: "iCreatorCS",
  offices: [
    {
      city: "Hong Kong",
      address:
        "Flat B3, 10/F Loyong Court\nCommercial Building, 212-220 Lockhart Road,\nWan Chai, HK",
    },
    {
      city: "Shenzhen",
      address:
        "20E, Huaduyuan Building, #3002\nDongmen South Road, Nanhu Street,\nLuohu District, Shenzhen PRC",
    },
  ],
  companyLinks: [
    { label: "Work", href: "/work" },
    { label: "How we work", href: "/how-we-work" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  socialLinks: [
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "WeChat", href: "https://www.wechat.com/" },
  ],
  copyright: "iCreator. All rights reserved.",
};

export const defaultPrefooterContent: PrefooterContent = {
  logo: defaultLogo,
  opacity: 0.72,
  wordmark: defaultWordmark,
  footer: defaultFooter,
};

/** "+852 5999 1089" → a link that starts a call. */
export const phoneLink = (number: string) => `tel:${number.replace(/[^\d+]/g, "")}`;

/** "+852 5999 1089" → a link that opens a WhatsApp chat. */
export const whatsappLink = (number: string) => `https://wa.me/${number.replace(/\D/g, "")}`;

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

function asMedia(value: unknown, fallback: ProjectMedia): ProjectMedia {
  if (!isRecord(value)) {
    return { src: fallback.src, alt: fallback.alt, ...(fallback.crop ? { crop: { ...fallback.crop } } : {}) };
  }

  const src = typeof value.src === "string" ? value.src.trim() : "";
  if (!src) {
    return { src: fallback.src, alt: fallback.alt, ...(fallback.crop ? { crop: { ...fallback.crop } } : {}) };
  }

  const alt = asText(value.alt, "");
  const crop = asCrop(value.crop);
  return { src, alt, ...(crop ? { crop } : {}) };
}

function asOpacity(value: unknown): number {
  if (typeof value !== "number" || !Number.isFinite(value)) return defaultPrefooterContent.opacity;
  return Math.min(1, Math.max(0, value));
}

function asLinks(value: unknown, fallback: FooterLink[]): FooterLink[] {
  if (!Array.isArray(value)) return fallback.map((link) => ({ ...link }));
  return value
    .filter(isRecord)
    .map((item) => ({ label: asText(item.label, ""), href: asText(item.href, "") }))
    .filter((link) => link.label.trim() && link.href.trim());
}

function asOffices(value: unknown, fallback: FooterOffice[]): FooterOffice[] {
  if (!Array.isArray(value)) return fallback.map((office) => ({ ...office }));
  return value
    .filter(isRecord)
    .map((item) => ({ city: asText(item.city, ""), address: asText(item.address, "") }));
}

function asFooter(value: unknown): FooterContent {
  const root = isRecord(value) ? value : {};
  return {
    heading: asText(root.heading, defaultFooter.heading),
    accent: asText(root.accent, defaultFooter.accent),
    paragraph: asText(root.paragraph, defaultFooter.paragraph),
    buttonLabel: asText(root.buttonLabel, defaultFooter.buttonLabel),
    buttonHref: asText(root.buttonHref, defaultFooter.buttonHref),
    email: asText(root.email, defaultFooter.email),
    phones: Array.isArray(root.phones)
      ? root.phones.filter((item): item is string => typeof item === "string" && item.trim() !== "")
      : [...defaultFooter.phones],
    whatsapp: asText(root.whatsapp, defaultFooter.whatsapp),
    wechatId: asText(root.wechatId, defaultFooter.wechatId),
    offices: asOffices(root.offices, defaultFooter.offices),
    companyLinks: asLinks(root.companyLinks, defaultFooter.companyLinks),
    socialLinks: asLinks(root.socialLinks, defaultFooter.socialLinks),
    copyright: asText(root.copyright, defaultFooter.copyright),
  };
}

/** Fills missing Prefooter fields from the defaults while preserving explicit empty values. */
export function normalizePrefooterContent(value: unknown): PrefooterContent {
  const root = isRecord(value) ? value : {};

  return {
    logo: asMedia(root.logo, defaultLogo),
    opacity: asOpacity(root.opacity),
    wordmark: asMedia(root.wordmark, defaultWordmark),
    footer: asFooter(root.footer),
  };
}
