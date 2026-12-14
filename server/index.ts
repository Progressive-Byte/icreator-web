import { createServer } from "./bootstrap";
import { connectDB, disconnectDB } from "./config/db";
import { env } from "./config/env";
import { logger } from "./utils/logger";

async function main() {
  if (env.JWT_SECRET === "development-only-secret-change-me-before-prod") {
    logger.warn("JWT_SECRET is using the development default. Set a strong secret before deploying.");
  }

  await connectDB();

  const app = createServer();
  const server = app.listen(env.PORT, () => {
    logger.info(`API listening on http://localhost:${env.PORT}`);
  });

  let shuttingDown = false;

  const shutdown = async (signal: string) => {
    if (shuttingDown) {
      return;
    }

    shuttingDown = true;
    logger.info(`${signal} received, shutting down`);

    setTimeout(() => process.exit(1), 10_000).unref();

    await new Promise<void>((resolve) => {
      server.close(() => resolve());
    });

    await disconnectDB();
    process.exit(0);
  };

  process.on("SIGINT", () => void shutdown("SIGINT"));
  process.on("SIGTERM", () => void shutdown("SIGTERM"));
}

main().catch((error) => {
  logger.error("Failed to start server", error);
  process.exit(1);
});
