import { defaultServiceRecords } from "../lib/content/services-content";
import { connectDB, disconnectDB } from "../server/config/db";
import { Service } from "../server/models/Service";
import { logger } from "../server/utils/logger";

async function main() {
  await connectDB();

  try {
    for (const record of defaultServiceRecords) {
      const { _id, createdAt, updatedAt, ...data } = record;
      void _id;
      void createdAt;
      void updatedAt;

      await Service.findOneAndUpdate(
        { slug: record.slug },
        { $set: data },
        { upsert: true, returnDocument: "after", setDefaultsOnInsert: true },
      );

      logger.info(`Seeded service: ${record.slug}`);
    }

    logger.info(`Seeded ${defaultServiceRecords.length} services`);
  } finally {
    await disconnectDB();
  }
}

main().catch((error) => {
  logger.error("Service seed failed", error);
  process.exit(1);
});
