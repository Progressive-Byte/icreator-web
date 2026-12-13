import { services } from "@/lib/content/services";
import { siteConfig } from "@/lib/seo";

export const contactIntents = [
  "New project",
  "Monthly plan",
  "Co-creation",
  "Launch or event",
  "Media & press",
] as const;

export type ContactIntent = (typeof contactIntents)[number];

export const contactServiceOptions = [...services.map((service) => service.title), "Not sure yet"];

export const contactTimeframes = [
  "As soon as possible",
  "Within 1 month",
  "In 1–3 months",
  "In 3+ months",
  "Just exploring",
];

export const whatsappHref = "https://wa.me/85200000000";

export const directChannels = [
  { label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { label: "Hong Kong", value: "+852 0000 0000", href: "tel:+85200000000" },
  { label: "Shenzhen", value: "+86 000 0000 0000", href: "tel:+8600000000000" },
];

export const wechatId = "icreator_hk";

export type Office = {
  id: "hong-kong" | "shenzhen";
  city: string;
  address: string;
  phone: string;
  phoneHref: string;
};

export const offices: Office[] = [
  {
    id: "hong-kong",
    city: "Hong Kong",
    address: "Unit 00, 00/F, Building name, Central, Hong Kong",
    phone: "+852 0000 0000",
    phoneHref: "tel:+85200000000",
  },
  {
    id: "shenzhen",
    city: "Shenzhen",
    address: "Room 000, Building name, Nanshan, Shenzhen",
    phone: "+86 000 0000 0000",
    phoneHref: "tel:+8600000000000",
  },
];

export const contactFaqs = [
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
];
