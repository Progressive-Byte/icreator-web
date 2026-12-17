/**
 * Copy for /how-we-work, from the Figma "How we work" frame. Only the first FAQ
 * answer is in the design; the rest are drafts that still need sign-off.
 */

export const jumpLinks = [
  { id: "plans", label: "Plans" },
  { id: "alliance-team", label: "Alliance Team" },
  { id: "process", label: "Process" },
  { id: "grow-care", label: "GROW-CARE" },
  { id: "response", label: "Response" },
  { id: "languages", label: "Languages" },
];

export type Plan = {
  name: string;
  price: string;
  priceNote: string;
  description: string;
  includes: string[];
  cta: string;
  core?: boolean;
  badge?: string;
};

export const plans: Plan[] = [
  {
    name: "Alliance Lite",
    price: "RMB 30,000",
    priceNote: "per month · reference fee",
    description:
      "About 3 people for one focused work stream, routine materials and visual support.",
    includes: ["Project liaison", "Strategy adviser", "Creative production"],
    cta: "Start with Lite",
  },
  {
    name: "Alliance Standard",
    price: "RMB 50,000",
    priceNote: "per month · reference fee",
    description: "About 5 people for 2–3 work streams: strategy, content and visuals in parallel.",
    includes: ["Project director", "Strategy and content planning", "Visual production"],
    cta: "Choose Standard",
  },
  {
    name: "Alliance Elite",
    price: "RMB 100,000",
    priceNote: "per month · reference fee",
    description: "About 10 people for parallel streams, funding news and major launches.",
    includes: ["Growth partner as lead", "PR, content and visual leads", "Production specialists"],
    cta: "Choose Elite",
  },
  {
    name: "Custom",
    price: "RMB 100,000+",
    priceNote: "custom budget, set by scope",
    description: "Set by your goals and scope, for complex or long-term growth.",
    includes: [
      "Growth lead and project lead",
      "Roles set by your goals",
      "Budget agreed by milestone",
    ],
    cta: "Start with a diagnosis",
    core: true,
    badge: "Core engagement",
  },
];

export const allianceSides = [
  {
    title: "Your project lead",
    caption: "Sets objectives, brings in experts and approves key work",
    image: {
      src: "/images/how-we-work/alliance-your-side.jpg",
      alt: "A client team working together in a high-rise office",
    },
    tags: [
      "Business objectives",
      "Priorities",
      "Expert material",
      "Approvals",
      "Feedback",
      "Final sign-off",
    ],
  },
  {
    title: "Alliance Team",
    caption: "One overall lead, plus specialists who stay with you",
    image: {
      src: "/images/how-we-work/alliance-icreator-side.png",
      alt: "Printed technical reports on a meeting table during a working session",
    },
    tags: [
      "Overall project lead",
      "Strategy adviser",
      "PR and content",
      "Visual and motion",
      "Event execution",
      "Project coordinator",
    ],
  },
];

export const allianceStats = [
  { value: "One contact", label: "your lead receives every request" },
  { value: "Fixed team", label: "stays with you and learns your product" },
  {
    value: "Lead-checked",
    label: "every output reviewed before it reaches you",
  },
];

export const stages = [
  {
    title: "Requirements",
    description: "Your stage, goals, milestones and budget limits. NDA first if needed.",
  },
  {
    title: "Scope & quote",
    description: "Model, modules, team, timing, third-party costs and exclusions.",
  },
  {
    title: "Kick-off",
    description: "Channel, rhythm, objectives, brand baseline and approval chain.",
  },
  {
    title: "Diagnosis",
    description: "Material review, interviews and a clear strategic direction.",
  },
  {
    title: "Create",
    description: "Content, design, scripts or event plans, in agreed review rounds.",
  },
  {
    title: "Execute",
    description: "Approved work goes live, with progress and risks reported.",
  },
  {
    title: "Accept & archive",
    description: "Delivery list, formats, versions and rights checked and handed over.",
  },
  {
    title: "Review & plan",
    description: "Results compared with goals, and next-stage priorities set.",
  },
];

export const growCareStats = [
  { value: "Every stage", label: "the loop repeats, not a one-off" },
  { value: "Recorded", label: "each step leaves a written record" },
  { value: "Baseline", label: "your brand rules stay up to date" },
];

export const growCareSteps = [
  {
    title: "Objective alignment",
    description: "Stage goals, audiences, milestones and limits.",
  },
  {
    title: "Strategy & creative",
    description: "A brief and creative plan for the agreed direction.",
  },
  {
    title: "Delivery & acceptance",
    description: "Work reviewed together, approvals recorded.",
  },
  {
    title: "Issue review",
    description: "Quality, facts, timing and dependencies checked.",
  },
  {
    title: "Brand baseline update",
    description: "Messages, terms and visuals kept current.",
  },
  {
    title: "Next-stage planning",
    description: "Content, resources and priorities adjusted.",
  },
];

export const responseLevels = [
  {
    label: "L1",
    title: "Routine",
    description: "Revisions and questions, logged and scheduled by priority.",
    image: {
      src: "/images/how-we-work/response-routine.jpg",
      alt: "A hand pointing at a printed schedule pinned to a glass wall",
    },
  },
  {
    label: "L2",
    title: "Key milestone",
    description: "Before a launch or roadshow, the lead proposes an expedited plan.",
    image: {
      src: "/images/how-we-work/response-milestone.png",
      alt: "Two speakers on a dark stage under a Beyond Intelligence keynote screen",
    },
  },
  {
    label: "L3",
    title: "Major incident",
    description: "Facts and risk checked first, then key roles mobilised.",
    image: {
      src: "/images/how-we-work/response-incident.jpg",
      alt: "A team leaning over a desk to mark up printed plans together",
      crop: { m00: 1, m11: 0.4167, m02: 0, m12: 0.5 },
    },
  },
];

export const growCareImage = {
  src: "/images/how-we-work/grow-care.png",
  alt: "A brand guideline book and business cards on a desk",
};

export const languagesImage = {
  src: "/images/how-we-work/languages.jpg",
  alt: "A team working on laptops around a shared table",
};

export const languages = [
  "Chinese",
  "English",
  "Japanese",
  "Korean",
  "Cantonese",
  "German",
  "French",
  "Spanish",
  "Arabic",
];

export const howWeWorkFaqs = [
  {
    question: "Is the monthly fee the final price?",
    answer:
      "No. RMB 30,000, 50,000 and 100,000 are reference fees. Currency, taxes, payment terms and scope are confirmed in your formal quotation.",
  },
  {
    question: "Does “about 5 people” mean 5 full-time staff?",
    answer:
      "No. Team size describes the scale of collaboration. Specialists join as the work needs them, coordinated by your project lead, rather than sitting with you full time.",
  },
  {
    question: "Can we start with a small project first?",
    answer:
      "Yes. Many clients start with one project to see how we work. A project never turns into a monthly plan automatically.",
  },
  {
    question: "Can work be expedited before a launch?",
    answer:
      "Yes. For key milestones the lead proposes an expedited plan (L2). Any extra resources or third-party costs are agreed with you first.",
  },
  {
    question: "What if our material or feedback is late?",
    answer:
      "Timelines assume on-time material and approvals. If inputs arrive late, the lead re-plans the schedule with you and flags any impact on milestones.",
  },
  {
    question: "Who owns the deliverables?",
    answer:
      "You do, once accepted and paid for as set out in the contract. Third-party licences such as fonts, music or stock follow their own terms, which we list on hand-over.",
  },
];
