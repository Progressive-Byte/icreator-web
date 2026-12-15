/** Copy for /about, from the Figma "About" frame. */

export const whoWeAreStats = [
  { value: "5+1", label: "service areas, one partner team" },
  { value: "1", label: "project lead for every client" },
  { value: "8", label: "clear delivery stages" },
  { value: "9", label: "working languages" },
];

export const beliefs = [
  {
    title: "Understand the tech",
    description: "We learn your product logic before we write a word about it.",
    icon: "/images/about/belief-tech.png",
  },
  {
    title: "No unverified claims",
    description: "Facts, data and results are confirmed by you before anything goes out.",
    icon: "/images/about/belief-claims.png",
  },
  {
    title: "Build lasting equity",
    description: "Every stage leaves reusable messages, content and assets.",
    icon: "/images/about/belief-equity.png",
  },
];

/** One-line summaries of each service area for the About page cards. */
export const serviceAreaNotes: Record<string, string> = {
  "brand-strategy-narrative": "Position, story and messaging.",
  "pr-reputation": "Credibility and expert voice.",
  "event-marketing": "Launches, summits, roadshows.",
  "content-system": "Whitepapers, articles, posts.",
  "visual-motion": "Identity, decks, demos, film.",
  "growth-co-creation": "One plan for many goals.",
};

export const team = [
  {
    role: "Overall project lead",
    tag: "Your single point of contact",
    bio: "Scope, schedule, team, quality, risk and review.",
    image: "/images/about/team/project-lead.png",
  },
  {
    role: "Strategy lead",
    tag: "Brand and narrative",
    bio: "Brand diagnosis, positioning and core narrative.",
    image: "/images/about/team/strategy-lead.png",
  },
  {
    role: "PR & content lead",
    tag: "Voice and media",
    bio: "Content strategy, media materials and executive voice.",
    image: "/images/about/team/pr-content-lead.png",
  },
  {
    role: "Visual & film lead",
    tag: "Look and motion",
    bio: "Brand visuals, presentation content and film production.",
    image: "/images/about/team/visual-film-lead.png",
  },
];
