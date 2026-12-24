import type { ContactPageContent, ProjectMedia } from "../../types";
import { phoneLink } from "./prefooter-content";

/** Limits shared by the admin form validation and the API schema. */
export const contactPageLimits = {
  eyebrow: 60,
  heading: 120,
  paragraph: 500,
  buttonLabel: 40,
  topics: 10,
  timeframes: 8,
  /** Enquiries store the chosen topic and timeframe with this limit. */
  choice: 40,
  name: 80,
  role: 120,
  contact: 120,
  phones: 4,
  phoneLabel: 40,
  hours: 160,
  mediaUrl: 800,
  faqs: 20,
  question: 300,
  answer: 2000,
} as const;

export const defaultContactPageContent: ContactPageContent = {
  hero: {
    eyebrow: "Contact",
    heading: "Let’s talk about",
    accent: "your next milestone.",
    paragraph:
      "Tell us your goals, timing and budget range. A project lead replies within one working day.",
  },
  form: {
    heading: "Tell us about your project",
    topics: ["Brand", "Marketing", "Video", "Design", "Exhibition"],
    timeframes: [
      "As soon as possible",
      "Within 1 month",
      "In 1–3 months",
      "In 3+ months",
      "Just exploring",
    ],
    buttonLabel: "Send enquiry",
  },
  direct: {
    name: "Winnie Yi",
    role: "Project Lead - iCreator",
    photo: { src: "/images/project-lead.jpeg", alt: "" },
    note: "You talk to one lead from the first call, and every enquiry gets a reply within one working day.",
    email: "iCreatorBrand@gmail.com",
    phones: [
      { label: "Hong Kong", number: "+852 5999 1089" },
      { label: "Shenzhen", number: "+86 15817271964" },
    ],
    whatsapp: "+852 5999 1089",
    whatsappQr: { src: "/images/contact/whatsapp-qr.png", alt: "" },
    wechatId: "iCreatorCS",
    wechatQr: { src: "/images/contact/wechat-qr.png", alt: "" },
    hours: "Business days, 09:00–19:00 · time zone confirmed per project",
  },
  faq: {
    eyebrow: "FAQ",
    heading: "Before",
    accent: "you send.",
    paragraph: "Still unsure? Ask us on WhatsApp or WeChat. We reply within one working day.",
    items: [
      {
        question: "What happens after I send this?",
        answer:
          "A project lead replies within one working day to book a call. You then get a short requirement summary, followed by a proposal with scope, team, timing and a formal quotation.",
      },
      {
        question: "How do you price projects?",
        answer:
          "Projects are quoted per project against a clear scope and delivery list. Monthly plans are quoted by plan, and co-creation is priced around the goals and milestones we agree with you.",
      },
      {
        question: "Which languages do you work in?",
        answer:
          "English, Traditional Chinese and Simplified Chinese, with Cantonese and Mandarin for media, events and on-camera work.",
      },
      {
        question: "Can we sign an NDA first?",
        answer:
          "Yes. We can sign your NDA, or share ours, before you send any briefs, decks or product details.",
      },
    ],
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

const textList = (value: unknown, fallback: string[]) =>
  Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string" && item.trim() !== "")
    : [...fallback];

/** Fills missing fields from the defaults, keeping text and lists cleared on purpose. */
export function normalizeContactPageContent(value: unknown): ContactPageContent {
  const defaults = defaultContactPageContent;
  const root = asRecord(value);
  const form = asRecord(root.form);
  const direct = asRecord(root.direct);
  const faq = asRecord(root.faq);

  return {
    hero: texts(asRecord(root.hero), defaults.hero),
    form: {
      ...texts(form, defaults.form),
      topics: textList(form.topics, defaults.form.topics),
      timeframes: textList(form.timeframes, defaults.form.timeframes),
    },
    direct: {
      ...texts(direct, defaults.direct),
      photo: media(direct.photo, defaults.direct.photo),
      whatsappQr: media(direct.whatsappQr, defaults.direct.whatsappQr),
      wechatQr: media(direct.wechatQr, defaults.direct.wechatQr),
      phones: list(direct.phones, defaults.direct.phones, (item) => ({
        label: text(item.label),
        number: text(item.number),
      })),
    },
    faq: {
      ...texts(faq, defaults.faq),
      items: list(faq.items, defaults.faq.items, (item) => ({
        question: text(item.question),
        answer: text(item.answer),
      })),
    },
  };
}

/** The email and phone rows of the direct contact card, without the empty ones. */
export function contactRows({ email, phones }: ContactPageContent["direct"]) {
  return [
    ...(email ? [{ label: "Email", value: email, href: `mailto:${email}` }] : []),
    ...phones.map(({ label, number }) => ({ label, value: number, href: phoneLink(number) })),
  ];
}
