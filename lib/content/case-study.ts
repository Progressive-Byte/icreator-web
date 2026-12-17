import type { Project } from "@/types";

/**
 * Case-study page content, fixed to the Figma design ("Project detail (Case study)").
 *
 * Every project detail page renders this content as designed. Only the hero cover image is
 * taken from the project's own data (see `app/(site)/work/[slug]/page.tsx`). Image crops are
 * the exact Figma fill transforms.
 */
export const caseStudyDesign: Project = {
  _id: "case-study-design",
  slug: "one-plan-for-brand-launch-and-content",
  order: 0,
  featured: false,
  publishedAt: "2026-03-04T09:00:00.000Z",
  title: "One plan for brand, launch and content",
  heroTitle: "One plan for brand,",
  heroAccent: "launch and content.",
  sector: "Large-model company",
  sectorKey: "Large-model",
  caseType: "Growth co-creation",
  categories: ["Co-creation", "Events", "Content"],
  tags: ["Co-creation", "Multi-module"],
  resultLine: "Read the full case",
  summary:
    "A new model, a funding round and a new market landed in the same year. We built one plan to connect brand, launch and content.",
  cover: {
    src: "/images/hero/marquee-01.png",
    alt: "Metro campaign for a large-model company launch",
    crop: { m00: 1, m11: 0.6707, m02: 0, m12: 0.1591 },
  },
  workLead: {
    src: "/images/projects/one-plan-launch-keynote.png",
    alt: "Launch keynote stage and speaker",
    crop: { m00: 1, m11: 0.7479, m02: 0, m12: 0.1001 },
  },
  heroTags: ["Co-creation", "Events", "Content"],
  facts: [
    { label: "Client", value: "Large-model company (anonymised)" },
    { label: "Industry", value: "AI · large models" },
    { label: "Market", value: "Multi-market" },
    { label: "Services", value: "Strategy · Events · Content · Visual" },
    { label: "Format", value: "Sample case for layout" },
  ],
  highlights: [
    { value: "1 plan", caption: "brand, launch and content together" },
    { value: "4", caption: "modules, coordinated by one project lead" },
    { value: "Staged", caption: "reviewed after every milestone" },
  ],
  challenge: {
    eyebrow: "01 · Challenge",
    title: "The challenge",
    description:
      "Launch, fundraising and product release clustered together, with no communication plan or content reserve. Every team told the technology story differently.",
  },
  idea: {
    eyebrow: "02 · Idea",
    quote: "“One story,\nevery milestone.”",
    description:
      "We started with a business diagnosis, set priorities, then mixed modules from strategy, events, content and visuals into one roadmap, reviewed stage by stage.",
    steps: [
      "Diagnosis and one core narrative",
      "Launch event, live stream and press",
      "Whitepaper and executive content",
    ],
  },
  narrative: {
    eyebrow: "03 · Narrative",
    title: "One narrative system",
    description:
      "Positioning, key messages and a glossary, then a whitepaper and executive content built on the same story.",
    media: [
      {
        src: "/images/projects/one-plan-whitepaper.jpg",
        alt: "Whitepaper and brand book on a studio table",
        crop: { m00: 1, m11: 0.5015, m02: 0, m12: 0.2493 },
      },
      {
        src: "/images/projects/one-plan-founder-interview.jpg",
        alt: "Founder interview viewed through a camera monitor",
        crop: { m00: 0.887, m11: 0.8889, m02: 0.0565, m12: 0.0556 },
      },
    ],
  },
  launch: {
    eyebrow: "04 · Launch",
    title: "One launch, one message",
    description:
      "Warm-up, event day and follow-up planned as one schedule, with a product demo and stage visuals that match the story.",
    media: [
      {
        src: "/images/projects/product-demo.png",
        alt: "Product demo dashboard on a laptop",
        crop: { m00: 0.8442, m11: 0.7721, m02: 0.0779, m12: 0.114 },
      },
      {
        src: "/images/projects/exhibition-stand.png",
        alt: "Exhibition booth at the launch event",
        crop: { m00: 0.5051, m11: 0.52, m02: 0.1374, m12: 0.2 },
      },
    ],
  },
  results: {
    eyebrow: "05 · Results",
    title: "What changed",
    description:
      "The same story now runs through the deck, website, launch and press. Figures are shown only with client approval and stated sources.",
    metrics: [
      { title: "1 narrative", caption: "used by sales, PR and investors" },
      { title: "3 phases", caption: "warm-up, event day and follow-up" },
      { title: "Reusable", caption: "content kept for the next stage" },
      { title: "Reviewed", caption: "after every milestone, with the client" },
    ],
  },
  testimonial: {
    quote:
      "Product, funding and a new market all landed in the same year. One plan and one lead kept everything on track.",
    name: "Grace Lam",
    role: "Founder & CEO · Large-model company",
    rating: 5,
    avatar: ["#5E4B3A", "#C8B49D"],
  },
  nextProjectSlug: "from-specs-to-a-clear-value-story",
};

/** The "Next project" card, as designed. */
export const caseStudyNextProject = {
  slug: "from-specs-to-a-clear-value-story",
  title: "From specs to a clear value story",
  sector: "Hard-tech company",
  caseType: "Brand programme",
  cover: {
    src: "/images/projects/brand-identity.png",
    alt: "Brand identity guidelines and stationery on a desk",
  },
} satisfies Pick<Project, "slug" | "title" | "sector" | "caseType" | "cover">;
