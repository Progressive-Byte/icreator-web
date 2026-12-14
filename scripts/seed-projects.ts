import fs from "node:fs";
import path from "node:path";
import { projects as seedProjects } from "../lib/data/project-seed";
import { cloudinary, cloudinaryConfigured } from "../server/config/cloudinary";
import { connectDB, disconnectDB } from "../server/config/db";
import { env } from "../server/config/env";
import { Project } from "../server/models/Project";
import { logger } from "../server/utils/logger";
import type { Project as ProjectContent } from "../types";

const stats = { uploaded: 0, fallback: 0, failed: 0 };
const imageCache = new Map<string, string>();
let cloudinaryBlocked = false;

function localPathFor(src: string) {
  return path.join(process.cwd(), "public", src.replace(/^\/+/, ""));
}

async function resolveImage(src: string): Promise<string> {
  const cached = imageCache.get(src);

  if (cached) {
    return cached;
  }

  if (!cloudinaryConfigured || cloudinaryBlocked) {
    stats.fallback += 1;
    imageCache.set(src, src);
    return src;
  }

  const filePath = localPathFor(src);

  if (!fs.existsSync(filePath)) {
    stats.fallback += 1;
    imageCache.set(src, src);
    logger.warn(`Local image missing, keeping path: ${src}`);
    return src;
  }

  const publicId = path.parse(filePath).name;

  try {
    const result = await cloudinary.uploader.upload(filePath, {
      folder: `${env.CLOUDINARY_FOLDER}/projects`,
      public_id: publicId,
      overwrite: true,
      invalidate: true,
      resource_type: "image",
    });

    stats.uploaded += 1;
    imageCache.set(src, result.secure_url);
    return result.secure_url;
  } catch (error) {
    stats.failed += 1;
    stats.fallback += 1;
    imageCache.set(src, src);

    const message =
      error && typeof error === "object" && "message" in error
        ? String((error as { message?: unknown }).message)
        : String(error);
    const httpCode =
      error && typeof error === "object" && "http_code" in error
        ? Number((error as { http_code?: unknown }).http_code)
        : undefined;

    if (httpCode === 403 || message.includes("403") || message.toLowerCase().includes("permission")) {
      cloudinaryBlocked = true;
      logger.warn(
        "Cloudinary uploads are blocked (missing create permission on the API key). Falling back to local image paths.",
      );
    } else {
      logger.warn(`Cloudinary upload failed for ${src}; keeping local path`, error);
    }

    return src;
  }
}

async function enrichProject(project: ProjectContent): Promise<ProjectContent> {
  const coverSrc = await resolveImage(project.cover.src);
  const narrativeMedia = [];

  for (const item of project.narrative.media) {
    narrativeMedia.push({ ...item, src: await resolveImage(item.src) });
  }

  const launchMedia = [];

  for (const item of project.launch.media) {
    launchMedia.push({ ...item, src: await resolveImage(item.src) });
  }

  return {
    ...project,
    cover: { ...project.cover, src: coverSrc },
    narrative: { ...project.narrative, media: narrativeMedia },
    launch: { ...project.launch, media: launchMedia },
  };
}

async function upsertProject(project: ProjectContent) {
  const enriched = await enrichProject(project);
  const { _id, ...content } = enriched;
  const images = [...enriched.narrative.media, ...enriched.launch.media].map((item) => item.src);

  await Project.findOneAndUpdate(
    { slug: project.slug },
    {
      $set: {
        title: project.title,
        slug: project.slug,
        summary: project.summary,
        description: project.challenge.description,
        tech: project.tags,
        coverImage: enriched.cover.src,
        images,
        featured: project.featured,
        order: project.order,
        publishedAt: new Date(project.publishedAt),
        content: { ...content, sourceId: _id },
      },
    },
    { upsert: true, returnDocument: "after", setDefaultsOnInsert: true },
  );

  logger.info(`Seeded project: ${project.slug}`);
}

async function main() {
  if (!cloudinaryConfigured) {
    logger.warn("Cloudinary is not configured. Projects will be seeded with local image paths.");
  }

  await connectDB();

  try {
    for (const project of seedProjects) {
      await upsertProject(project);
    }

    logger.info(`Seeded ${seedProjects.length} projects`, stats);

    if (stats.failed > 0) {
      logger.warn(
        "Some images kept local. To upload them, enable the 'create' permission on your Cloudinary API key (or use a full-access key) and rerun `npm run db:seed:projects`.",
      );
    }
  } finally {
    await disconnectDB();
  }
}

main().catch((error) => {
  logger.error("Project seed failed", error);
  process.exit(1);
});
