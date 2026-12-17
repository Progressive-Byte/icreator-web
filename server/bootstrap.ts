import compression from "compression";
import cors from "cors";
import express, { type Express } from "express";
import helmet from "helmet";
import { env } from "./config/env";
import { errorHandler } from "./middleware/error";
import { notFound } from "./middleware/notFound";
import { apiRouter } from "./routes";

export function createServer(): Express {
  const app = express();

  app.disable("x-powered-by");
  // Behind Vercel (or any single proxy): use X-Forwarded-For for the client IP (rate limits).
  if (process.env.VERCEL || process.env.TRUST_PROXY) {
    const hops = Number(process.env.TRUST_PROXY);
    app.set("trust proxy", Number.isInteger(hops) && hops > 0 ? hops : 1);
  }
  app.use(helmet());
  app.use(
    cors({
      origin: env.CORS_ORIGIN.split(",").map((origin) => origin.trim()).filter(Boolean),
      credentials: true,
    }),
  );
  app.use(compression());
  app.use(express.json({ limit: "1mb" }));
  app.use(express.urlencoded({ extended: true }));

  app.use("/api", apiRouter);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
