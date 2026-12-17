/**
 * Copy for the six service detail pages (/services/[slug]), taken from the Figma
 * "Service detail" frames. Figma only shows the first FAQ answer of each page; the
 * other answers are drafts that still need sign-off from the iCreator team.
 */

import type { ImageCrop } from "@/lib/image-crop";

/** `image` is optional: pages whose design shows a photo above the point or card set it. */
export type DetailPoint = { title: string; description: string; image?: string; crop?: ImageCrop };
export type DetailFaq = { question: string; answer: string };

type ColumnCards = {
  kind: "types";
  eyebrow: string;
  title: [string, string];
  stats: { value: string; label: string }[];
  items: DetailPoint[];
};

export type ServiceFeature =
    | {
      kind: "moments";
      eyebrow: string;
      title: [string, string];
      items: (DetailPoint & { image: string; crop?: ImageCrop })[];
    }
  | {
      kind: "channels";
      eyebrow: string;
      title: [string, string];
      groups: { title: string; caption: string; tags: string[]; image?: string }[];
      stats: { value: string; label: string }[];
    }
  | ColumnCards
  | {
      kind: "system";
      eyebrow: string;
      title: [string, string];
    }
  | {
      kind: "situations";
      eyebrow: string;
      title: [string, string];
      copy: string;
      items: { title: string; description: string; includes: string[]; badge?: string; featured?: boolean }[];
    };

/** A case card on a service page: copy and cropped image taken from the design. */
export type ServiceCase = {
  company: string;
  title: string;
  tags: string[];
  result: string;
  image: string;
  crop?: ImageCrop;
  alt: string;
};

const caseImage = (name: string, ext = "jpg") => `/images/services/cases/${name}.${ext}`;

export type ServiceDetail = {
  /** Matches `services[].id` in lib/content/services.ts. */
  id: string;
  /** Category used to pull matching cases from the projects API. */
  workCategory: string;
  pill: string;
  hero: {
    title: [string, string];
    copy: string;
    primary: string;
    secondary: string;
    facts: [{ value: string; label: string }, { value: string; label: string }];
    /** Optional larger art (event art is drawn at 450px in Figma). */
    artSize?: number;
  };
  why: { statement: string; muted: string; points: DetailPoint[]; maxWidth?: number };
  included: { copy: string; items: string[] };
  feature: ServiceFeature;
  process: { title: [string, string]; pill: string; steps: DetailPoint[] };
  selectedWork: {
    title: [string, string];
    linkLabel: string;
    limit?: number;
    /** The case cards shown in the design for this service. */
    cases?: ServiceCase[];
  };
  testimonial: { lead: string; highlight: string; name: string; role: string };
  faqs: DetailFaq[];
  pairs: { note: string; items: { id: string; description: string }[] };
  consult: {
    title: [string, string];
    copy: string;
    service: string;
    button: string;
    /** Desktop width of the intro column and gap before the form (Figma layout). */
    introWidth: number;
    gap: number;
  };
};

export const serviceDetails: ServiceDetail[] = [
  {
    id: "brand-strategy-narrative",
    workCategory: "Brand strategy",
    pill: "01 · Brand strategy & narrative",
    hero: {
      title: ["One clear story", "for complex technology."],
      copy: "We help founders, sales teams, partners and investors understand your brand and its technology in one consistent, verifiable way.",
      primary: "Book a strategy call",
      secondary: "See strategy work",
      facts: [
        { value: "Messaging house", label: "Core deliverable" },
        { value: "One core message", label: "Multi-faceted reach" },
      ],
    },
    why: {
      statement: "A clear brand saves explaining.",
      muted: "Your team stops re-telling the technology in a different way for every audience.",
      points: [
        { title: "A clear position", description: "Know who you serve, and why they choose you." },
        {
          title: "Value you can prove",
          description: "Technical features linked to use cases and real evidence.",
        },
        {
          title: "One story everywhere",
          description: "The same message on your website, deck, launch and interviews.",
        },
      ],
    },
    included: {
      copy: "Clear documents your team can use, not a deck that sits in a drawer.",
      items: [
        "Current-state review",
        "Stakeholder interviews",
        "Audience & value map",
        "Brand positioning",
        "Value proposition",
        "Messaging house",
        "Brand story",
        "Key messages",
        "Glossary & no-go words",
      ],
    },
    feature: {
      kind: "moments",
      eyebrow: "When to call us",
      title: ["Four moments", "a clear story pays off."],
      items: [
        {
          title: "New product",
          description: "Launching something new? Set the name, story and position first.",
          image: "/images/services/brand-strategy/new-product.jpg",
          crop: { m00: 1, m11: 0.85, m02: 0, m12: 0.08 },
        },
        {
          title: "Fundraising",
          description: "Investors need one clear story about your technology and its value.",
          image: "/images/services/brand-strategy/fundraising.jpg",
          crop: { m00: 1, m11: 0.85, m02: 0, m12: 0.07 },
        },
        {
          title: "New audiences",
          description: "New buyers or markets? Adapt the story, keep the facts.",
          image: "/images/services/brand-strategy/new-audiences.jpg",
          crop: { m00: 1, m11: 0.85, m02: 0, m12: 0.08 },
        },
        {
          title: "After a change",
          description: "Product or strategy shifted? Move the story with it.",
          image: "/images/services/brand-strategy/after-a-change.jpg",
          crop: { m00: 1, m11: 0.85, m02: 0, m12: 0.04 },
        },
      ],
    },
    process: {
      title: ["How a strategy", "project runs."],
      pill: "4 stages, client-approved facts",
      steps: [
        {
          title: "Review",
          description: "We collect your material, interview key people and map open problems.",
        },
        {
          title: "Audiences & value",
          description: "We link technical features to product value, use cases and evidence.",
        },
        {
          title: "Position & story",
          description:
            "Positioning, story, messaging house and expression rules, agreed together.",
        },
        {
          title: "Apply & calibrate",
          description: "We rewrite your website, deck, launch and Q&A messages to match.",
        },
      ],
    },
    selectedWork: {
      title: ["Strategy", "in practice."],
      linkLabel: "See all strategy work",
      cases: [
      {
        company: "AI infrastructure startup",
        title: "One story for a complex model",
        tags: ["Positioning","Messaging"],
        result: "Same message across deck, site and press",
        image: caseImage("brand-strategy-1"),
        crop: { m00: 0.89, m11: 0.89, m02: 0.06, m12: 0.08 },
        alt: "Visitors crossing a lobby in front of a dark wall reading Compute, made simple",
      },
      {
        company: "Hard-tech company",
        title: "From specs to a clear value story",
        tags: ["Value proposition","Brand story"],
        result: "Sales use one deck for every buyer",
        image: caseImage("brand-strategy-2", "png"),
        alt: "An open brand book showing a teal cover, colour palette and logo grid",
      },
      ],
    },
    testimonial: {
      lead: "Before, every team told our story differently.",
      highlight: "Now we have one clear position, and every brief starts from it.",
      name: "Raymond Lee",
      role: "CEO · AI infrastructure startup",
    },
    faqs: [
      {
        question: "Do we need strategy before design or PR?",
        answer:
          "Usually yes. A clear position makes every design, press release and event faster to brief and easier to approve.",
      },
      {
        question: "How long does a strategy project take?",
        answer:
          "Most projects run six to ten weeks, depending on how many stakeholders we interview and how much material already exists.",
      },
      {
        question: "Who on our side needs to be involved?",
        answer:
          "A founder or business lead to make decisions, plus short interviews with product, sales and anyone who speaks for the brand.",
      },
      {
        question: "Do you sell strategy on its own?",
        answer:
          "Yes. Strategy can be a stand-alone project, and many clients later use it as the base for PR, content or visual work.",
      },
      {
        question: "Can you name our brand in Chinese?",
        answer:
          "Yes. We develop and check Chinese and English names together so the meaning, tone and pronunciation work in both languages.",
      },
      {
        question: "What do we get at the end?",
        answer:
          "A positioning statement, value proposition, messaging house, brand story, key messages and a glossary your team can use straight away.",
      },
    ],
    pairs: {
      note: "Most strategy clients add one of these next.",
      items: [
        { id: "pr-reputation", description: "Turn the new story into steady, credible press." },
        {
          id: "content-system",
          description: "Publish the story as articles, whitepapers and posts.",
        },
        { id: "visual-motion", description: "Give the story a look people remember." },
        { id: "growth-co-creation", description: "Combine strategy and execution into one plan." },
      ],
    },
    consult: {
      title: ["Ready to find", "your position?"],
      copy: "Tell us about your product and market. A strategist replies within one working day.",
      service: "Brand strategy & narrative",
      button: "Book a strategy call",
      introWidth: 440,
      gap: 96,
    },
  },
  {
    id: "pr-reputation",
    workCategory: "PR & reputation",
    pill: "02 · PR & reputation",
    hero: {
      title: ["Build credibility,", "not just coverage."],
      copy: "Expert-led expression around your brand and business milestones, rather than chasing volume of coverage or short-term exposure.",
      primary: "Plan my PR",
      secondary: "See PR work",
      facts: [
        { value: "Milestone-led", label: "Not volume-led" },
        { value: "Q&A + risk", label: "Prepared before you speak" },
      ],
    },
    why: {
      statement: "Trust takes a steady voice.",
      muted: "One release is news for a day. A clear, expert voice builds credibility for years.",
      maxWidth: 940,
      points: [
        {
          title: "Stories with news value",
          description: "Angles chosen for your industry, backed by verified facts.",
          image: "/images/services/pr-reputation/why-news-value.jpg",
        },
        {
          title: "Ready spokespeople",
          description: "Interview outlines, Q&A and expert material before every moment.",
          image: "/images/services/pr-reputation/why-spokespeople.jpg",
        },
        {
          title: "Prepared for risk",
          description: "Sensitive topics, escalation path and response process mapped early.",
          image: "/images/services/pr-reputation/why-risk.jpg",
        },
      ],
    },
    included: {
      copy: "Plans, materials and reviews for every communication moment.",
      items: [
        "Communication brief",
        "Stakeholder list",
        "Story angles",
        "Fact & evidence check",
        "Press releases",
        "Interview outlines",
        "Spokesperson materials",
        "Risk topic list & Q&A",
        "Stage review",
      ],
    },
    feature: {
      kind: "channels",
      eyebrow: "Where your story lands",
      title: ["Media and channels", "chosen for your audience."],
      groups: [
        {
          title: "Media & press",
          caption: "Chosen by industry, subject and audience",
          image: "/images/services/pr-reputation/channel-media-press.jpg",
          tags: [
            "Tech media",
            "AI & industry titles",
            "Business & finance",
            "Trade press",
            "Podcasts",
            "Developer communities",
          ],
        },
        {
          title: "Owned & expert channels",
          caption: "Where your experts speak directly",
          image: "/images/services/pr-reputation/channel-owned-expert.jpg",
          tags: [
            "Website newsroom",
            "LinkedIn",
            "WeChat",
            "Newsletters",
            "Executive bylines",
            "Industry forums",
          ],
        },
      ],
      stats: [
        { value: "Expert-led", label: "a professional voice, not volume" },
        { value: "Fact-checked", label: "every claim verified before outreach" },
        { value: "Risk-ready", label: "Q&A and escalation prepared early" },
      ],
    },
    process: {
      title: ["How a PR", "programme runs."],
      pill: "Publication decided by editors",
      steps: [
        {
          title: "Objectives",
          description: "Theme, audiences, business moments, priorities and risk limits.",
        },
        {
          title: "Story & evidence",
          description: "Angles with news value, verified data and supporting proof.",
        },
        {
          title: "Prepare",
          description: "Media touchpoints, releases, interview outlines and expert content.",
        },
        {
          title: "Outreach",
          description: "After your approval, we pitch, coordinate interviews and report back.",
        },
        {
          title: "Review",
          description: "Accuracy, audience fit, feedback and the next topic to pursue.",
        },
      ],
    },
    selectedWork: {
      title: ["PR", "in practice."],
      linkLabel: "See all PR work",
      cases: [
      {
        company: "SaaS platform",
        title: "A launch developers noticed",
        tags: ["Media relations","Launch press"],
        result: "Coverage in the right trade titles",
        image: caseImage("pr-reputation-1", "png"),
        alt: "A launch press kit: branded box, T-shirt, tote bag and illustrated cards",
      },
      {
        company: "AI Agent platform",
        title: "A founder voice for a new category",
        tags: ["Executive content","Interviews"],
        result: "A steady, trusted expert presence",
        image: caseImage("pr-reputation-2", "png"),
        alt: "A phone showing a social post that reads Agents should earn trust, one task at a time",
      },
      ],
    },
    testimonial: {
      lead: "They stopped us chasing headlines.",
      highlight: "Our story is clearer, our spokespeople are ready, and the right editors call us now.",
      name: "Iris Zhou",
      role: "Head of Communications · SaaS platform",
    },
    faqs: [
      {
        question: "Will the media definitely cover us?",
        answer:
          "No. Editors decide on their own. We improve the story angle and materials, pitch reasonably and review the outcome with you.",
      },
      {
        question: "How do you choose media and platforms?",
        answer:
          "By your audience, industry and the business moment. We propose a short list of titles and channels and agree it with you before any outreach.",
      },
      {
        question: "Can you prepare our spokespeople?",
        answer:
          "Yes. We write interview outlines, key messages and Q&A, and run practice sessions before important interviews or events.",
      },
      {
        question: "What happens if a sensitive issue comes up?",
        answer:
          "We follow the escalation path agreed at the start: check the facts first, align with your lead, then prepare a response for your approval.",
      },
      {
        question: "Do you buy media or advertising?",
        answer:
          "Our PR work is earned media. If you also want paid placements, we quote them separately and label them clearly.",
      },
      {
        question: "How do you report results?",
        answer:
          "Each stage ends with a review of coverage, audience fit, message accuracy and feedback, plus the topics we suggest next.",
      },
    ],
    pairs: {
      note: "Most PR clients add one of these.",
      items: [
        { id: "brand-strategy-narrative", description: "Get the story right before you pitch it." },
        { id: "event-marketing", description: "Give the press a moment worth covering." },
        { id: "content-system", description: "Turn coverage into lasting expert content." },
        { id: "growth-co-creation", description: "Run PR as part of one growth plan." },
      ],
    },
    consult: {
      title: ["Ready to build", "a credible voice?"],
      copy: "Share your next milestone. A PR lead replies within one working day.",
      service: "PR & reputation",
      button: "Plan my PR",
      introWidth: 496,
      gap: 72,
    },
  },
  {
    id: "event-marketing",
    workCategory: "Events",
    pill: "03 · Event marketing",
    hero: {
      title: ["Turn key moments", "into events with reach."],
      copy: "Launches, summits, roadshows and online events, with warm-up, event day and follow-up planned as one communication plan.",
      primary: "Plan my event",
      secondary: "See event work",
      facts: [
        { value: "3 phases", label: "Warm-up, event day, follow-up" },
        { value: "One plan", label: "Content, visuals and press" },
      ],
      artSize: 450,
    },
    why: {
      statement: "An event is your brand, live.",
      muted: "Every detail should explain your product, from the invite to the recap.",
      points: [
        {
          title: "A clear goal",
          description: "Each event starts with the problem it must solve and who must act.",
          image: "/images/services/event-marketing/why-clear-goal.jpg",
        },
        {
          title: "Runs to plan",
          description: "Production milestones, vendor interfaces and a contingency plan.",
          image: "/images/services/event-marketing/why-runs-to-plan.jpg",
        },
        {
          title: "Lives on after",
          description: "Footage, content and coverage that keep working for weeks.",
          image: "/images/services/event-marketing/why-lives-on.jpg",
        },
      ],
    },
    included: {
      copy: "Everything for the moment, handled by one team.",
      items: [
        "Event concept",
        "Theme & agenda",
        "Speech & demo content",
        "Communication schedule",
        "Invitations & visuals",
        "Materials list",
        "Vendor coordination",
        "On-site flow",
        "Post-event assets",
      ],
    },
    feature: {
      kind: "types",
      eyebrow: "What we run",
      title: ["Six kinds of event,", "one team behind them."],
      stats: [
        { value: "3 phases", label: "warm-up, event day and follow-up" },
        { value: "1 plan", label: "content, visuals and press together" },
        { value: "On site", label: "run-sheet, vendors and a contingency plan" },
      ],
      items: [
        {
          title: "Product launches",
          description: "Reveal moments, press and live streams.",
          image: "/images/services/event-marketing/type-product-launches.jpg",
        },
        {
          title: "Industry summits",
          description: "Keynotes, panels and forum agendas.",
          image: "/images/services/event-marketing/type-industry-summits.jpg",
        },
        {
          title: "Exhibitions",
          description: "Booths and screens that explain your product.",
          image: "/images/services/event-marketing/type-exhibitions.png",
        },
        {
          title: "Roadshows",
          description: "One story, told city by city.",
          image: "/images/services/event-marketing/type-roadshows.png",
          crop: { m00: 1, m11: 0.4071, m02: 0, m12: 0.5317 },
        },
        {
          title: "Online events",
          description: "Webinars, live streams and virtual launches.",
          image: "/images/services/event-marketing/type-online-events.jpg",
        },
        {
          title: "Developer days",
          description: "Demos, workshops and community meetups.",
          image: "/images/services/event-marketing/type-developer-days.jpg",
        },
      ],
    },
    process: {
      title: ["How an event", "comes together."],
      pill: "Third-party costs quoted separately",
      steps: [
        {
          title: "Objectives",
          description:
            "The problem the event must solve, target guests and how success is judged.",
        },
        {
          title: "Theme",
          description: "Theme, creative thread, agenda, speeches and experience design.",
        },
        {
          title: "Schedule",
          description: "Warm-up, event day and follow-up content, visuals and invitations.",
        },
        {
          title: "Produce",
          description: "Materials, milestones, vendors, on-site flow and contingency plan.",
        },
        {
          title: "After",
          description: "Footage, coverage records, feedback and follow-on opportunities.",
        },
      ],
    },
    selectedWork: {
      title: ["Events", "we have run."],
      linkLabel: "See all event work",
      limit: 4,
      cases: [
      {
        company: "AI company",
        title: "A model launch, live on stage",
        tags: ["Launch","Live stream"],
        result: "One message from stage to stream",
        image: caseImage("event-marketing-1"),
        crop: { m00: 0.75, m11: 1, m02: 0.12, m12: 0 },
        alt: "A presenter on stage under a Meet Model 4 screen, filmed for the live stream",
      },
      {
        company: "Robotics company",
        title: "A multi-city roadshow",
        tags: ["Roadshow","Stage visuals"],
        result: "Same story in every city",
        image: caseImage("event-marketing-2"),
        crop: { m00: 0.89, m11: 0.5, m02: 0.06, m12: 0.4 },
        alt: "A crowd around a robotics demo stage in a shopping mall",
      },
      {
        company: "Large-model company",
        title: "An industry summit keynote",
        tags: ["Summit","Speech content"],
        result: "Keynote reused as a content series",
        image: caseImage("event-marketing-3", "png"),
        alt: "A speaker on stage in front of a Built to reason screen",
      },
      {
        company: "Hard-tech company",
        title: "A trade show for a new brand",
        tags: ["Exhibition","Booth design"],
        result: "New brand launched on the show floor",
        image: caseImage("event-marketing-4", "png"),
        alt: "Visitors at a teal trade show booth reading Precision at the edge",
      },
      ],
    },
    testimonial: {
      lead: "Launch, stage, live stream and press ran as one plan.",
      highlight: "Our team only had to show up and present.",
      name: "Jason Liu",
      role: "Marketing Director · AI company",
    },
    faqs: [
      {
        question: "How far ahead should we plan?",
        answer:
          "For launches and summits, 8–12 weeks is ideal. Smaller online events can run in 4–6 weeks.",
      },
      {
        question: "Do you handle venues and vendors?",
        answer:
          "Yes. We source and coordinate venues, AV, staging and production vendors, and manage them against one run-sheet.",
      },
      {
        question: "Are venue and production costs included?",
        answer:
          "No. Third-party costs such as venue, AV and printing are quoted separately and approved by you before booking.",
      },
      {
        question: "Can you run online and hybrid events?",
        answer:
          "Yes. We plan live streams, webinars and virtual launches, including the platform, run of show and on-camera preparation.",
      },
      {
        question: "Can you write speeches and demo scripts?",
        answer:
          "Yes. Keynotes, demo scripts and panel briefs are written from your messaging and checked by your experts.",
      },
      {
        question: "What happens after the event?",
        answer:
          "We deliver footage, photos and coverage records, turn highlights into follow-up content and review results with you.",
      },
    ],
    pairs: {
      note: "Most event clients add one of these.",
      items: [
        {
          id: "brand-strategy-narrative",
          description: "Shape the message before the big moment.",
        },
        { id: "pr-reputation", description: "Bring the right press to the room." },
        { id: "visual-motion", description: "Stage, screen and signage that match your brand." },
        { id: "content-system", description: "Turn the event into weeks of content." },
      ],
    },
    consult: {
      title: ["Planning a launch?", "Let’s talk dates."],
      copy: "Share the date, size and goal. An event lead replies within one working day.",
      service: "Event marketing",
      button: "Plan my event",
      introWidth: 550,
      gap: 72,
    },
  },
  {
    id: "content-system",
    workCategory: "Content",
    pill: "04 · Content system",
    hero: {
      title: ["Expert content", "people come back to."],
      copy: "Keep publishing expert, credible and reusable content: from content pillars to whitepapers, executive viewpoints and channel posts.",
      primary: "Plan my content",
      secondary: "See content work",
      facts: [
        { value: "6 content types", label: "From whitepaper to social" },
        { value: "Fact-checked", label: "Approved before publishing" },
      ],
    },
    why: {
      statement: "Good content compounds.",
      muted: "Each article, whitepaper and post makes the next conversation with a buyer easier.",
      points: [
        {
          title: "Expert, not generic",
          description: "We interview your engineers and keep the facts right.",
          image: "/images/services/content-system/why-expert.jpg",
        },
        {
          title: "Planned, not random",
          description: "Content pillars, a topic bank and a steady rhythm.",
          image: "/images/services/content-system/why-planned.jpg",
        },
        {
          title: "Built to reuse",
          description: "One interview becomes an article, a talk and a series of posts.",
          image: "/images/services/content-system/why-reuse.jpg",
        },
      ],
    },
    included: {
      copy: "A steady flow of expert content, planned every month.",
      items: [
        "Content strategy",
        "Content calendar",
        "Topic bank",
        "Technical articles",
        "Whitepapers",
        "Case stories",
        "Executive viewpoints",
        "Channel posts",
        "Glossary & review checklist",
      ],
    },
    feature: {
      kind: "types",
      eyebrow: "What we create",
      title: ["Six content types,", "one editorial team."],
      stats: [
        { value: "Fact-checked", label: "you approve every technical claim" },
        { value: "Reusable", label: "one interview becomes many formats" },
        { value: "On rhythm", label: "planned monthly, reviewed by stage" },
      ],
      items: [
        {
          title: "Content planning",
          description: "Pillars, calendar and a topic bank.",
          image: "/images/services/content-system/type-content-planning.jpg",
        },
        {
          title: "Technical articles",
          description: "Specialist knowledge, written clearly.",
          image: "/images/services/content-system/type-technical-articles.jpg",
          crop: { m00: 1, m11: 0.3618, m02: 0, m12: 0.4602 },
        },
        {
          title: "Whitepapers",
          description: "Deep research buyers keep and share.",
          image: "/images/services/content-system/type-whitepapers.jpg",
        },
        {
          title: "Executive viewpoints",
          description: "Speeches, bylines and interview Q&A.",
          image: "/images/services/content-system/type-executive-viewpoints.jpg",
        },
        {
          title: "Case stories",
          description: "Customer proof, approved for use.",
          image: "/images/services/content-system/type-case-stories.jpg",
        },
        {
          title: "Channel posts",
          description: "Website, LinkedIn, newsletters and more.",
          image: "/images/services/content-system/type-channel-posts.jpg",
        },
      ],
    },
    process: {
      title: ["How a content", "system runs."],
      pill: "Facts approved by you",
      steps: [
        { title: "Plan", description: "Themes, audience questions, pillars, formats and rhythm." },
        {
          title: "Interview",
          description:
            "We talk to your experts and turn specialist knowledge into clear writing.",
        },
        {
          title: "Create",
          description: "Articles, whitepapers, viewpoints, scripts and channel posts.",
        },
        {
          title: "Govern",
          description: "Terminology, fact-checks, permissions, approvals and versions.",
        },
        {
          title: "Review",
          description: "Completeness, feedback, reuse and the next round of topics.",
        },
      ],
    },
    selectedWork: {
      title: ["Content", "in practice."],
      linkLabel: "See all content work",
      cases: [
      {
        company: "Hard-tech company",
        title: "A whitepaper buyers actually read",
        tags: ["Whitepaper","Case stories"],
        result: "Now part of every sales conversation",
        image: caseImage("content-system-1"),
        crop: { m00: 0.89, m11: 0.89, m02: 0.06, m12: 0.06 },
        alt: "Printed whitepapers on silicon photonics and edge inference on a meeting table",
      },
      {
        company: "AI Agent platform",
        title: "A founder viewpoint series",
        tags: ["Executive content","Social"],
        result: "A steady, recognisable expert voice",
        image: caseImage("content-system-2"),
        crop: { m00: 0.89, m11: 0.89, m02: 0.06, m12: 0.11 },
        alt: "A phone showing a social post that reads Agents should earn trust, one task at a time",
      },
      ],
    },
    testimonial: {
      lead: "Our engineers finally have a voice outside the lab.",
      highlight: "The content reads clearly and nothing goes out unchecked.",
      name: "Vivian Ho",
      role: "VP Marketing · Hard-tech company",
    },
    faqs: [
      {
        question: "Who writes the technical content?",
        answer:
          "Our editors write it, working from interviews with your experts. You approve every technical fact before anything is published.",
      },
      {
        question: "How do you keep technical facts right?",
        answer:
          "Every piece is checked against your source material and a shared glossary, and your expert signs off the technical claims.",
      },
      {
        question: "Which channels do you cover?",
        answer:
          "Your website and blog, LinkedIn, WeChat, newsletters, industry media and sales materials, planned from one calendar.",
      },
      {
        question: "Can you translate and localise content?",
        answer:
          "Yes. We write and adapt in English and Chinese, and can cover other working languages with native editors.",
      },
      {
        question: "How much content do we get each month?",
        answer:
          "It depends on your plan. Output is agreed up front as a monthly mix of formats and reviewed at each stage.",
      },
      {
        question: "Who owns the content?",
        answer:
          "You do. Final content and agreed source files are handed over to you as set out in the contract.",
      },
    ],
    pairs: {
      note: "Most content clients add one of these.",
      items: [
        { id: "brand-strategy-narrative", description: "Set the story before you publish it." },
        { id: "pr-reputation", description: "Get your best content in front of editors." },
        { id: "visual-motion", description: "Visuals and video that carry the content." },
        { id: "growth-co-creation", description: "Make content part of one growth plan." },
      ],
    },
    consult: {
      title: ["Ready to publish", "with confidence?"],
      copy: "Tell us your audiences and channels. An editor replies within one working day.",
      service: "Content system",
      button: "Plan my content",
      introWidth: 550,
      gap: 72,
    },
  },
  {
    id: "visual-motion",
    workCategory: "Visual & motion",
    pill: "05 · Visual & motion",
    hero: {
      title: ["Complex technology,", "made easy to see."],
      copy: "Brand identity, pitch decks, product demos, technology animation, brand films and event visuals, made from one clear brief.",
      primary: "Start a visual project",
      secondary: "See visual work",
      facts: [
        { value: "One brief", label: "From script to asset pack" },
        { value: "Source files", label: "Yours, as contracted" },
      ],
    },
    why: {
      statement: "People believe what they can see.",
      muted: "A clear visual makes a complex product feel simple, and memorable.",
      points: [
        {
          title: "One visual system",
          description: "Identity, templates and guidelines that work everywhere.",
        },
        {
          title: "Technology made visible",
          description: "Demos, animation and diagrams for complex ideas.",
        },
        {
          title: "Ready to use",
          description: "Agreed file formats, versions and licences on hand-over.",
        },
      ],
    },
    included: {
      copy: "Files, films and guidelines ready to use, on screen and on stage.",
      items: [
        "Visual direction",
        "VI extension",
        "Brand templates",
        "Pitch & investor decks",
        "Product demo videos",
        "Technology animation",
        "Brand films",
        "Key visuals & stage screens",
        "Asset pack & source files",
      ],
    },
    feature: {
      kind: "system",
      eyebrow: "What it looks like",
      title: ["A system,", "not just a logo."],
    },
    process: {
      title: ["How a visual", "project runs."],
      pill: "Revision rounds agreed at kick-off",
      steps: [
        { title: "Brief", description: "Goals, audience, content structure or script." },
        { title: "Direction", description: "Visual direction agreed before production starts." },
        {
          title: "Draft",
          description: "First design or rough cut, with one round of consolidated feedback.",
        },
        {
          title: "Deliver",
          description: "Production, proofing, final acceptance and an organised asset pack.",
        },
      ],
    },
    selectedWork: {
      title: ["Visual work", "in practice."],
      linkLabel: "See all visual work",
      cases: [
      {
        company: "AI Agent platform",
        title: "A brand film for a new category",
        tags: ["Brand film","Animation"],
        result: "One film used at launch, on site and in sales",
        image: caseImage("visual-motion-1", "png"),
        crop: { m00: 0.48, m11: 1, m02: 0.51, m12: 0 },
        alt: "A smiling woman in a softly lit room, a still from a brand film",
      },
      {
        company: "SaaS platform",
        title: "A product demo that sells itself",
        tags: ["Product demo","UI motion"],
        result: "Clearer demos for every sales call",
        image: caseImage("visual-motion-2", "png"),
        crop: { m00: 0.48, m11: 1, m02: 0.28, m12: 0 },
        alt: "A designer walking through a product dashboard on a laptop and phone",
      },
      ],
    },
    testimonial: {
      lead: "Our product finally looks as clear as it works.",
      highlight: "The demo video does half of our sales pitch now.",
      name: "Daniel Cheung",
      role: "COO · AI Agent platform",
    },
    faqs: [
      {
        question: "What visual work do you cover?",
        answer:
          "Identity and VI, decks, product demos, technology animation, brand films, event and stage visuals, and all kinds of brand collateral.",
      },
      {
        question: "How many revision rounds do we get?",
        answer:
          "The number of rounds is agreed at kick-off for each deliverable, with consolidated feedback from your side in each round.",
      },
      {
        question: "Do we get the source files?",
        answer:
          "Yes, the source files listed in the contract are handed over with the final asset pack.",
      },
      {
        question: "Who confirms technical and financial data?",
        answer:
          "You do. Any figures, specs or claims shown in visuals are confirmed by your team before final delivery.",
      },
      {
        question: "Can you match our existing brand?",
        answer:
          "Yes. We work within your current guidelines, or extend them where new formats need it.",
      },
      {
        question: "How do you handle fonts, music and stock?",
        answer:
          "We use licensed fonts, music and stock, list them on hand-over and flag any licences you need to renew.",
      },
    ],
    pairs: {
      note: "Most visual clients add one of these.",
      items: [
        {
          id: "brand-strategy-narrative",
          description: "Start with a clear story before the design.",
        },
        { id: "event-marketing", description: "Stage and screen visuals for your next launch." },
        { id: "content-system", description: "Content that your visuals bring to life." },
        { id: "growth-co-creation", description: "Design as part of one growth plan." },
      ],
    },
    consult: {
      title: ["Ready to make it", "easy to see?"],
      copy: "Tell us what you need made. A visual lead replies within one working day.",
      service: "Visual & motion",
      button: "Start a visual project",
      introWidth: 560,
      gap: 72,
    },
  },
  {
    id: "growth-co-creation",
    workCategory: "Co-creation",
    pill: "06 · Customised growth co-creation",
    hero: {
      title: ["One plan, many goals,", "reviewed together."],
      copy: "Co-create by objective, configure by scope, review by stage. Not a fixed price package, but an engagement designed together.",
      primary: "Start with a diagnosis",
      secondary: "See co-creation work",
      facts: [
        { value: "Diagnosis first", label: "Then the plan" },
        { value: "Stage reviews", label: "Adjust as you go" },
      ],
    },
    why: {
      statement: "Growth rarely has one cause.",
      muted: "When product, brand and market change together, you need one plan, not five vendors.",
      points: [
        {
          title: "Designed around goals",
          description: "Modules chosen from your priorities, not a fixed package.",
        },
        { title: "Piloted, then scaled", description: "Start small, prove what works, then commit." },
        {
          title: "Reviewed by stage",
          description: "Each stage ends with a decision: continue, adjust or stop.",
        },
      ],
    },
    included: {
      copy: "A clear roadmap, the right modules and honest stage reviews.",
      items: [
        "Business diagnosis",
        "Objective priorities",
        "Custom roadmap",
        "Module mix",
        "Team & resource plan",
        "Milestones & payment points",
        "Pilot execution",
        "Stage reviews",
        "Next-stage plan",
      ],
    },
    feature: {
      kind: "situations",
      eyebrow: "When it fits",
      title: ["Three situations", "made for co-creation."],
      copy: "Every programme has one lead, clear milestones and a stage review.",
      items: [
        {
          title: "Story reset",
          description: "Positioning or product changed, so every touchpoint needs a new story.",
          includes: ["New positioning", "Narrative rewrite", "Touchpoints updated"],
        },
        {
          title: "Many moments",
          description:
            "Launch, industry event, fundraising and market entry need one coordinated plan.",
          includes: ["Launch and event plan", "PR and content", "Fundraising story"],
          featured: true,
        },
        {
          title: "Build your team",
          description: "You want to raise strategy, content and your own team’s skills together.",
          includes: ["Strategy and content", "Team workshops", "Shared playbook"],
        },
      ],
    },
    process: {
      title: ["How a custom", "programme is built."],
      pill: "From RMB 100,000 · scope-based",
      steps: [
        {
          title: "Diagnose",
          description: "Your stage, product, market goals, resources and bottlenecks.",
        },
        { title: "Prioritise", description: "Near-term milestones vs long-term capability." },
        { title: "Mix", description: "Modules from strategy, PR, content, events and visuals." },
        { title: "Resource", description: "Leads, specialist roles and outside vendors." },
        { title: "Quote", description: "Scope, milestones, payment points and acceptance." },
        { title: "Review", description: "Continue, adjust or split into a new project." },
      ],
    },
    selectedWork: {
      title: ["Co-creation", "in practice."],
      linkLabel: "See all co-creation work",
      cases: [
      {
        company: "Large-model company",
        title: "A multi-stage growth programme",
        tags: ["Co-creation","Multi-module"],
        result: "Brand, launch and content in one plan",
        image: caseImage("growth-co-creation-1", "png"),
        crop: { m00: 0.89, m11: 0.89, m02: 0.06, m12: 0.05 },
        alt: "Commuters passing a long brand wall in a metro station",
      },
      {
        company: "Robotics company",
        title: "A brand rebuilt after a pivot",
        tags: ["Repositioning","Launch"],
        result: "New story live across every touchpoint",
        image: caseImage("growth-co-creation-2"),
        crop: { m00: 0.89, m11: 0.89, m02: 0.06, m12: 0.02 },
        alt: "A team installing new orange signage outside a robotics facility",
      },
      ],
    },
    testimonial: {
      lead: "Product, funding and a new market all landed in the same year.",
      highlight: "One plan and one lead kept everything on track.",
      name: "Grace Lam",
      role: "Founder & CEO · Large-model company",
    },
    faqs: [
      {
        question: "How is co-creation different from a retainer?",
        answer:
          "A retainer covers a fixed monthly service list. Co-creation is designed around your goals, mixes modules and is reviewed and re-planned by stage.",
      },
      {
        question: "How is the budget set?",
        answer:
          "From the diagnosis. We agree goals, modules and milestones, then quote by scope with payment points tied to each stage. Programmes start from RMB 100,000.",
      },
      {
        question: "Is co-creation unlimited scope?",
        answer:
          "No. Scope is written down for each stage. Anything new is discussed and agreed before work starts.",
      },
      {
        question: "Do we have to sign a long contract?",
        answer:
          "No. Programmes are agreed stage by stage, and each stage review is a point to continue, adjust or stop.",
      },
      {
        question: "What if our priorities change?",
        answer:
          "That is what stage reviews are for. We re-plan modules and resources with you and update the roadmap.",
      },
      {
        question: "Can we start small?",
        answer:
          "Yes. Many programmes start with a diagnosis and a pilot, then scale once the first results are in.",
      },
    ],
    pairs: {
      note: "Co-creation usually combines these.",
      items: [
        { id: "brand-strategy-narrative", description: "A clear story as the base of the plan." },
        { id: "pr-reputation", description: "Credibility built around your milestones." },
        { id: "event-marketing", description: "Launches and summits that move the plan forward." },
        { id: "content-system", description: "Content that keeps the plan visible." },
      ],
    },
    consult: {
      title: ["Ready to plan", "growth together?"],
      copy: "Tell us your goals and timeline. A growth lead replies within one working day.",
      service: "Growth co-creation",
      button: "Start with a diagnosis",
      introWidth: 588,
      gap: 72,
    },
  },
];

export function getServiceDetail(id: string) {
  return serviceDetails.find((detail) => detail.id === id);
}
