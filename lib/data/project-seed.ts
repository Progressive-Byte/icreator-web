import type { Project } from "../../types";

export const projectCategories = [
  "All work",
  "Brand strategy",
  "PR & reputation",
  "Events",
  "Content",
  "Visual & motion",
  "Co-creation",
] as const;

export const projectSectors = [
  "All sectors",
  "Hard-tech",
  "AI",
  "AI Agent",
  "Large-model",
] as const;

export const projectCaseTypes = [
  "All case types",
  "Brand programme",
  "Launch event",
  "PR & whitepaper",
  "Visual & motion",
  "Growth co-creation",
] as const;

export const projects: Project[] = [
  {
    _id: "project-hard-tech-value-story",
    slug: "from-specs-to-a-clear-value-story",
    order: 1,
    featured: false,
    publishedAt: "2026-02-18T09:00:00.000Z",
    title: "From specs to a clear value story",
    heroTitle: "From specs to a",
    heroAccent: "clear value story.",
    sector: "Hard-tech company",
    sectorKey: "Hard-tech",
    caseType: "Brand programme",
    categories: ["Brand strategy"],
    tags: ["Positioning", "Messaging"],
    resultLine: "One narrative at every touchpoint",
    summary:
      "A hardware team had deep specs and no shared story. We turned the product into a positioning, a messaging house and a sales narrative the whole company could use.",
    cover: {
      src: "/images/projects/brand-identity.png",
      alt: "Brand identity guidelines and stationery on a desk",
    },
    heroTags: ["Positioning", "Messaging", "Sales enablement"],
    facts: [
      { label: "Client", value: "Hard-tech company (anonymised)" },
      { label: "Industry", value: "Robotics · hardware" },
      { label: "Market", value: "Hong Kong · Global" },
      { label: "Services", value: "Strategy · Messaging · Content" },
      { label: "Format", value: "Case study · Brand programme" },
    ],
    highlights: [
      { value: "1", caption: "core narrative used across product, sales and investor decks" },
      { value: "3", caption: "message layers: category, product and proof" },
      { value: "4 wks", caption: "from diagnosis to an approved messaging house" },
    ],
    challenge: {
      eyebrow: "01 · Challenge",
      title: "The specs were clear. The story was not.",
      description:
        "The hardware performed, but the story was buried in datasheets and engineering reviews. Buyers could not see the operational gain, and every seller improvised a different pitch.",
    },
    idea: {
      eyebrow: "02 · Idea",
      quote: "“Sell the outcome. Prove it with the spec.”",
      description:
        "We mapped how buyers actually decide, then rebuilt the narrative around the operational outcome the hardware unlocks. Specs moved from the pitch to the proof.",
      steps: [
        "Buyer and decision-map interviews",
        "One category and one value proposition",
        "Messaging house with proof points",
        "Sales, product and investor rollout",
      ],
    },
    narrative: {
      eyebrow: "03 · Narrative",
      title: "One story, three audiences",
      description:
        "The core story flexes for plant managers, procurement and investors, with the same proof points arranged for each conversation.",
      media: [
        {
          src: "/images/projects/whitepaper-print.png",
          alt: "Whitepaper and brand guidelines on a desk",
        },
        {
          src: "/images/projects/saas-dashboard.png",
          alt: "Product dashboard on a laptop",
        },
      ],
    },
    launch: {
      eyebrow: "04 · Launch",
      title: "A launch the team could repeat",
      description:
        "We packaged the narrative into a launch kit: a product page, a sales deck, a technical one-pager and a short product film.",
      media: [
        {
          src: "/images/projects/founder-interview.png",
          alt: "Brand film shoot in a studio",
        },
        {
          src: "/images/projects/exhibition-stand.png",
          alt: "Product demonstration at an exhibition booth",
        },
      ],
    },
    results: {
      eyebrow: "05 · Results",
      title: "What changed",
      description:
        "The narrative is now the default in sales calls, proposals and investor updates. Figures are shared only with client approval.",
      metrics: [
        { title: "1 narrative", caption: "used by sales, product and investors" },
        { title: "3 layers", caption: "category, product and proof" },
        { title: "Reusable", caption: "modular deck and one-pager" },
        { title: "Reviewed", caption: "at every quarterly milestone" },
      ],
    },
    testimonial: {
      quote:
        "Our engineers stopped rewriting the pitch. The story holds whether we are talking to a plant manager or an investor.",
      name: "Daniel Cheung",
      role: "COO · Hard-tech company",
      rating: 5,
      avatar: ["#2E5A52", "#9DC8BC"],
    },
    nextProjectSlug: "a-model-launch-live-on-stage",
  },
  {
    _id: "project-model-launch",
    slug: "a-model-launch-live-on-stage",
    order: 2,
    featured: false,
    publishedAt: "2026-01-22T09:00:00.000Z",
    title: "A model launch, live on stage",
    heroTitle: "A model launch,",
    heroAccent: "live on stage.",
    sector: "AI company",
    sectorKey: "AI",
    caseType: "Launch event",
    categories: ["Events"],
    tags: ["Launch", "Live stream"],
    resultLine: "One message from stage to stream",
    summary:
      "A new model needed a moment. We designed the keynote, stage visuals and live stream as one story so the room and the remote audience heard the same message.",
    cover: {
      src: "/images/projects/model-keynote.png",
      alt: "Speaker on stage presenting the new model",
    },
    heroTags: ["Events", "Live stream", "Stage visuals"],
    facts: [
      { label: "Client", value: "AI company (anonymised)" },
      { label: "Industry", value: "Foundation models" },
      { label: "Market", value: "Hong Kong · Regional stream" },
      { label: "Services", value: "Events · Content · Visual" },
      { label: "Format", value: "Case study · Launch event" },
    ],
    highlights: [
      { value: "1", caption: "story carried from keynote to live stream" },
      { value: "18 min", caption: "keynote written to hold one narrative" },
      { value: "2", caption: "audiences served: in-room and remote" },
    ],
    challenge: {
      eyebrow: "01 · Challenge",
      title: "A launch that had to work twice.",
      description:
        "The model was complex, the audience was mixed, and the stream had to feel live rather than recorded. The team had one rehearsal and no shared visual system.",
    },
    idea: {
      eyebrow: "02 · Idea",
      quote: "“Design the room and the stream as one audience.”",
      description:
        "We wrote the keynote first, then built the stage visuals, demo sequence and stream overlays from the same story beats. Every cue existed for both audiences.",
      steps: [
        "One keynote script with story beats",
        "Stage visuals matched to each beat",
        "Live demo rehearsed under pressure",
        "Stream cut for the remote audience",
      ],
    },
    narrative: {
      eyebrow: "03 · Narrative",
      title: "Slides that behave like a story",
      description:
        "Each section had one job: set the stakes, show the model, prove it in a demo, then name the next step.",
      media: [
        {
          src: "/images/projects/ai-keynote.png",
          alt: "Keynote stage with a neural network backdrop",
        },
        {
          src: "/images/projects/product-demo.png",
          alt: "Team walking through the live product demo",
        },
      ],
    },
    launch: {
      eyebrow: "04 · Launch",
      title: "Run of show, rehearsed once",
      description:
        "Warm-up, stage cues, stream overlays and follow-up assets were planned as one schedule.",
      media: [
        {
          src: "/images/projects/launch-event.png",
          alt: "Audience at the model launch event",
        },
        {
          src: "/images/projects/launch-booth.png",
          alt: "Product stand at the launch event",
        },
      ],
    },
    results: {
      eyebrow: "05 · Results",
      title: "What changed",
      description:
        "The launch produced one message that continued into the site, sales decks and press. Figures are shared only with client approval.",
      metrics: [
        { title: "1 message", caption: "from keynote to stream" },
        { title: "2 audiences", caption: "in-room and remote" },
        { title: "Live", caption: "demo with no cuts" },
        { title: "Reusable", caption: "visual system for the next launch" },
      ],
    },
    testimonial: {
      quote:
        "The stream felt like the room. Same words, same pacing, same story. That has never happened at one of our launches.",
      name: "Kevin Wong",
      role: "Head of Marketing · AI company",
      rating: 5,
      avatar: ["#5E4B3A", "#C8B49D"],
    },
    nextProjectSlug: "a-whitepaper-buyers-actually-read",
  },
  {
    _id: "project-whitepaper",
    slug: "a-whitepaper-buyers-actually-read",
    order: 3,
    featured: false,
    publishedAt: "2025-12-05T09:00:00.000Z",
    title: "A whitepaper buyers actually read",
    heroTitle: "A whitepaper buyers",
    heroAccent: "actually read.",
    sector: "Hard-tech company",
    sectorKey: "Hard-tech",
    caseType: "PR & whitepaper",
    categories: ["PR & reputation", "Content"],
    tags: ["Whitepaper", "Media relations"],
    resultLine: "Now part of every sales conversation",
    summary:
      "The research deserved to be read. We rebuilt the whitepaper around buyer questions, then supported it with media relations and executive content.",
    cover: {
      src: "/images/projects/whitepaper-print.png",
      alt: "Printed whitepaper and brand guidelines on a desk",
    },
    heroTags: ["Whitepaper", "Media relations", "Executive content"],
    facts: [
      { label: "Client", value: "Hard-tech company (anonymised)" },
      { label: "Industry", value: "Advanced materials" },
      { label: "Market", value: "Asia · Europe" },
      { label: "Services", value: "PR · Content · Design" },
      { label: "Format", value: "Case study · PR & whitepaper" },
    ],
    highlights: [
      { value: "6", caption: "buyer questions used as the paper's structure" },
      { value: "1", caption: "argument carried through every section" },
      { value: "11 min", caption: "median read time after the redesign" },
    ],
    challenge: {
      eyebrow: "01 · Challenge",
      title: "Thorough research, no readers.",
      description:
        "The original whitepaper was technically complete and practically unreadable. It opened with methodology, buried the argument and gave sales nothing they could forward.",
    },
    idea: {
      eyebrow: "02 · Idea",
      quote: "“Write for the buyer who has ten minutes.”",
      description:
        "We interviewed sales and customers, extracted the six questions every buyer asks, and structured the paper as answers with sourced evidence.",
      steps: [
        "Sales and customer interviews",
        "Six buyer questions, one argument",
        "Design system for data and proof",
        "Media and executive launch plan",
      ],
    },
    narrative: {
      eyebrow: "03 · Narrative",
      title: "Evidence a buyer can scan",
      description:
        "Charts, callouts and source notes were designed so a reader could understand the argument in one pass and forward it with confidence.",
      media: [
        {
          src: "/images/projects/whitepaper-print.png",
          alt: "Whitepaper spread with charts and diagrams",
        },
        {
          src: "/images/projects/founder-interview.png",
          alt: "Executive interview being filmed in a studio",
        },
      ],
    },
    launch: {
      eyebrow: "04 · Launch",
      title: "PR that pointed back to the paper",
      description:
        "Media briefings, executive viewpoints and social excerpts all linked to the same argument, so every mention added a layer instead of starting again.",
      media: [
        {
          src: "/images/projects/ai-keynote.png",
          alt: "Executive presenting research on stage",
        },
        {
          src: "/images/projects/social-content.png",
          alt: "Whitepaper highlights shared on social",
        },
      ],
    },
    results: {
      eyebrow: "05 · Results",
      title: "What changed",
      description:
        "The paper became the shared reference for sales, PR and leadership. Figures are shared only with client approval and stated sources.",
      metrics: [
        { title: "1 argument", caption: "used across PR and sales" },
        { title: "6 questions", caption: "matched to buyer intent" },
        { title: "Cited", caption: "in briefings and industry press" },
        { title: "Reviewed", caption: "with legal before every release" },
      ],
    },
    testimonial: {
      quote:
        "Sales finally send the whitepaper without an apology. Buyers arrive at calls already understanding the argument.",
      name: "Vivian Ho",
      role: "VP Marketing · Hard-tech company",
      rating: 5,
      avatar: ["#6E3A55", "#C89DB4"],
    },
    nextProjectSlug: "a-brand-film-for-a-new-category",
  },
  {
    _id: "project-brand-film",
    slug: "a-brand-film-for-a-new-category",
    order: 4,
    featured: false,
    publishedAt: "2025-10-16T09:00:00.000Z",
    title: "A brand film for a new category",
    heroTitle: "A brand film for",
    heroAccent: "a new category.",
    sector: "AI Agent platform",
    sectorKey: "AI Agent",
    caseType: "Visual & motion",
    categories: ["Visual & motion"],
    tags: ["Brand film", "Animation"],
    resultLine: "One film for launch, site and sales",
    summary:
      "A new category needs a film that explains it before the product does. We wrote, directed and animated a brand film that works on the site, at events and in sales.",
    cover: {
      src: "/images/projects/founder-interview.png",
      alt: "Camera crew filming a founder in a studio",
    },
    heroTags: ["Brand film", "Animation", "Sound"],
    facts: [
      { label: "Client", value: "AI Agent platform (anonymised)" },
      { label: "Industry", value: "AI agents · software" },
      { label: "Market", value: "Global" },
      { label: "Services", value: "Visual · Motion · Sound" },
      { label: "Format", value: "Case study · Brand film" },
    ],
    highlights: [
      { value: "1", caption: "hero film built for site, events and sales" },
      { value: "3", caption: "cuts: 90s, 30s and a silent loop" },
      { value: "1 day", caption: "studio shoot with the founding team" },
    ],
    challenge: {
      eyebrow: "01 · Challenge",
      title: "A new category with no footage.",
      description:
        "The product was new, the category was crowded and the team had no footage. Every explainer looked like every other AI demo, and none of them explained the work.",
    },
    idea: {
      eyebrow: "02 · Idea",
      quote: "“Show the work, not the interface.”",
      description:
        "We built the film around the people and decisions the agent supports, then used motion and sound to explain the system without a screen recording.",
      steps: [
        "Story and shot list in one workshop",
        "One-day studio shoot",
        "Motion system for the product layer",
        "Three cuts for site, event and sales",
      ],
    },
    narrative: {
      eyebrow: "03 · Narrative",
      title: "One film, three lengths",
      description:
        "A 90-second hero cut, a 30-second launch cut and a silent loop for events, all from the same shoot and the same argument.",
      media: [
        {
          src: "/images/projects/founder-interview.png",
          alt: "Founder interview during the brand film shoot",
        },
        {
          src: "/images/projects/ai-keynote.png",
          alt: "Film projected on a launch stage",
        },
      ],
    },
    launch: {
      eyebrow: "04 · Launch",
      title: "A launch kit, not a single asset",
      description:
        "The film shipped with titles, stills and a motion toolkit the team could reuse for product updates and hiring.",
      media: [
        {
          src: "/images/projects/team-studio.png",
          alt: "Team reviewing the film in a studio",
        },
        {
          src: "/images/projects/metro-campaign.png",
          alt: "Film stills adapted for a metro campaign",
        },
      ],
    },
    results: {
      eyebrow: "05 · Results",
      title: "What changed",
      description:
        "The film now opens the site, the sales deck and every event. Figures are shared only with client approval.",
      metrics: [
        { title: "1 film", caption: "with three usable cuts" },
        { title: "3 cuts", caption: "site, launch and event loop" },
        { title: "Silent-ready", caption: "captions and titles included" },
        { title: "Reusable", caption: "stills and motion toolkit" },
      ],
    },
    testimonial: {
      quote:
        "The film explains the category before we say a word. It is the first thing every new client sees.",
      name: "Li Na",
      role: "Brand Manager · AI Agent platform",
      rating: 5,
      avatar: ["#3A3E7E", "#A59DC8"],
    },
    nextProjectSlug: "one-plan-for-brand-launch-and-content",
  },
  {
    _id: "project-growth-co-creation",
    slug: "one-plan-for-brand-launch-and-content",
    order: 5,
    featured: true,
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
  },
];

export function getAllProjects() {
  return [...projects].sort((a, b) => a.order - b.order);
}

export function getFeaturedProjects(limit = 6) {
  return getAllProjects()
    .filter((project) => project.featured)
    .slice(0, limit);
}

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(project: Project) {
  return projects.find((item) => item.slug === project.nextProjectSlug);
}
