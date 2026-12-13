import { connectDB, disconnectDB } from "../server/config/db";
import { Post } from "../server/models/Post";
import { Project } from "../server/models/Project";
import { logger } from "../server/utils/logger";

const projects = [
  {
    title: "Aurora Commerce",
    slug: "aurora-commerce",
    summary: "A headless storefront with motion-led product storytelling and a typed checkout flow.",
    description:
      "Aurora Commerce pairs a Next.js storefront with an Express content API and MongoDB catalog. Product transitions, cart micro-interactions, and page-level streaming were tuned against a strict performance budget.",
    tech: ["Next.js", "TypeScript", "Stripe", "MongoDB"],
    featured: true,
    order: 1,
    publishedAt: new Date("2025-09-12T09:00:00.000Z"),
  },
  {
    title: "Pulse Analytics",
    slug: "pulse-analytics",
    summary: "A realtime dashboard that turns dense product telemetry into calm, readable signals.",
    description:
      "Pulse Analytics streams event data into a MongoDB aggregation layer and renders it through a composable chart system. Server components handle the heavy lifting while client islands keep interactions instant.",
    tech: ["Next.js", "Node.js", "MongoDB", "Visx"],
    featured: true,
    order: 2,
    publishedAt: new Date("2025-06-03T09:00:00.000Z"),
  },
  {
    title: "Atlas Studio",
    slug: "atlas-studio",
    summary: "A portfolio platform for an independent design studio, built for editors as much as visitors.",
    description:
      "Atlas Studio gives a small design team a MongoDB-backed publishing workflow with draft previews, structured case studies, and image optimization handled at the edge.",
    tech: ["Next.js", "Express", "MongoDB"],
    featured: true,
    order: 3,
    publishedAt: new Date("2025-02-18T09:00:00.000Z"),
  },
];

const posts = [
  {
    title: "Designing motion that respects attention",
    slug: "designing-motion-that-respects-attention",
    excerpt:
      "A practical approach to scroll choreography and staged reveals that feels considered instead of decorative.",
    content:
      "Motion is a hierarchy tool. Before animating anything, decide what the eye should read first, second, and never. In practice that means a small set of shared easing curves, staggered reveals capped under half a second, and a hard stop for users who prefer reduced motion.",
    tags: ["Motion", "Design systems"],
    status: "published",
    publishedAt: new Date("2025-11-02T09:00:00.000Z"),
  },
];

async function seed() {
  await connectDB();

  try {
    if ((await Project.countDocuments()) === 0) {
      await Project.insertMany(projects);
      logger.info(`Seeded ${projects.length} projects`);
    } else {
      logger.info("Projects already seeded, skipping");
    }

    if ((await Post.countDocuments()) === 0) {
      await Post.insertMany(posts);
      logger.info(`Seeded ${posts.length} posts`);
    } else {
      logger.info("Posts already seeded, skipping");
    }
  } finally {
    await disconnectDB();
  }
}

seed().catch((error) => {
  logger.error("Seed failed", error);
  process.exit(1);
});
