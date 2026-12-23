import { connectDB, disconnectDB } from "../server/config/db";
import { Post } from "../server/models/Post";
import { logger } from "../server/utils/logger";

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
