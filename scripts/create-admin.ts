import bcrypt from "bcryptjs";
import { connectDB, disconnectDB } from "../server/config/db";
import { env } from "../server/config/env";
import { User } from "../server/models/User";
import { logger } from "../server/utils/logger";

async function main() {
  const email = env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = env.ADMIN_PASSWORD;

  if (!email || !password) {
    logger.error("Set ADMIN_EMAIL and ADMIN_PASSWORD in the environment before creating an admin");
    process.exitCode = 1;
    return;
  }

  await connectDB();

  try {
    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.findOneAndUpdate(
      { email },
      { $set: { name: env.ADMIN_NAME, passwordHash, role: "admin" }, $setOnInsert: { email } },
      { upsert: true, returnDocument: "after", setDefaultsOnInsert: true },
    );

    logger.info("Admin account ready", { email: user?.email });
  } finally {
    await disconnectDB();
  }
}

main().catch((error) => {
  logger.error("Failed to create admin", error);
  process.exit(1);
});
