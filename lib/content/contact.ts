import { services } from "@/lib/content/services";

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

export const whatsappHref = "https://wa.me/85259991089";

export type ContactLink = { value: string; href: string };

export const directChannels: { label: string; links: ContactLink[] }[] = [
  {
    label: "Email",
    links: [
      { value: "iCreatorBrand@gmail.com", href: "mailto:iCreatorBrand@gmail.com" },
      { value: "Winnie@dhmaster.com", href: "mailto:Winnie@dhmaster.com" },
    ],
  },
  {
    label: "Hong Kong",
    links: [{ value: "+852 5999 1089", href: "tel:+85259991089" }],
  },
  {
    label: "Shenzhen",
    links: [{ value: "+86 15817271964", href: "tel:+8615817271964" }],
  },
];

export const wechatId = "iCreatorCS";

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
    address:
      "Flat B3, 10/F Loyong Court Commercial Building, 212-220 Lockhart Road, Wan Chai, HK",
    phone: "+852 5999 1089",
    phoneHref: "tel:+85259991089",
  },
  {
    id: "shenzhen",
    city: "Shenzhen",
    address:
      "20E, Huaduyuan Building, #3002 Dongmen South Road, Nanhu Street, Luohu District, Shenzhen PRC",
    phone: "+86 15817271964",
    phoneHref: "tel:+8615817271964",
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
