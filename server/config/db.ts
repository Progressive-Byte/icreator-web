import mongoose from "mongoose";
import { logger } from "../utils/logger";
import { env } from "./env";

let connection: Promise<typeof mongoose> | null = null;

export function connectDB() {
  if (!connection) {
    mongoose.connection.on("connected", () => logger.info("MongoDB connected"));
    mongoose.connection.on("error", (error) => logger.error("MongoDB connection error", error));
    mongoose.connection.on("disconnected", () => logger.warn("MongoDB disconnected"));

    connection = mongoose.connect(env.MONGODB_URI, {
      dbName: env.MONGODB_DB,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 10_000,
    });
  }

  return connection;
}

export async function disconnectDB() {
  if (connection) {
    await mongoose.disconnect();
    connection = null;
  }
}
