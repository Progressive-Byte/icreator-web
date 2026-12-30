/**
 * Adds the demo articles of the blog to a database on this computer. Articles whose address
 * already exists are left alone, so it can be run again.
 *
 *   npm run db:seed
 */
import mongoose from "mongoose";
import { connectDB, disconnectDB } from "../server/config/db";
import { Post } from "../server/models/Post";
import { logger } from "../server/utils/logger";
import { demoArticles } from "./demo-articles";

const localHosts = ["127.0.0.1", "localhost", "::1"];

async function seed() {
  await connectDB();

  try {
    // Placeholder texts have no place on the live site.
    if (!localHosts.includes(mongoose.connection.host)) {
      throw new Error("The demo articles are only for a local database. Nothing was added.");
    }

    for (const article of demoArticles) {
      const { slug, versions } = article;
      if (await Post.exists({ slug })) {
        logger.info(`Skipped ${slug}: it already exists`);
        continue;
      }
      await Post.create({ ...article, title: versions.en?.title });
      logger.info(`Added ${slug}`);
    }
  } finally {
    await disconnectDB();
  }
}

seed().catch((error) => {
  logger.error("Seed failed", error);
  process.exit(1);
});
