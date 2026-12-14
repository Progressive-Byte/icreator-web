import { config } from "dotenv";
import { z } from "zod";

config({ quiet: true });

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().positive().default(4000),
  MONGODB_URI: z.string().min(1),
  MONGODB_DB: z.string().min(1).optional(),
  CORS_ORIGIN: z.string().default("http://localhost:3000"),
  CLOUDINARY_CLOUD_NAME: z.string().optional(),
  CLOUDINARY_API_KEY: z.string().optional(),
  CLOUDINARY_API_SECRET: z.string().optional(),
  CLOUDINARY_FOLDER: z.string().default("icreator"),
  ADMIN_API_KEY: z.string().optional(),
  JWT_SECRET: z.string().min(16).default("development-only-secret-change-me-before-prod"),
  JWT_EXPIRES_IN: z.string().default("7d"),
  ADMIN_NAME: z.string().default("iCreator Admin"),
  ADMIN_EMAIL: z.union([z.string().email(), z.literal("")]).optional(),
  ADMIN_PASSWORD: z.union([z.string().min(8), z.literal("")]).optional(),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  const issues = parsed.error.issues
    .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
    .join(", ");
  throw new Error(`Invalid environment configuration: ${issues}`);
}

export const env = parsed.data;
