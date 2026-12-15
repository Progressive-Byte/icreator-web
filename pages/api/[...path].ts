import type { NextApiRequest, NextApiResponse } from "next";
import type { Express } from "express";

/**
 * Runs the Express API (server/) inside the Next.js deployment, so one Vercel project serves
 * both the site and `/api/*`. The app and the MongoDB connection are created on the first
 * request and reused while the function instance stays warm.
 */
let appPromise: Promise<Express> | null = null;

function getApp() {
  if (!appPromise) {
    appPromise = (async () => {
      // Loaded lazily so a missing env var fails the request, not the build.
      const [{ createServer }, { connectDB }] = await Promise.all([
        import("../../server/bootstrap"),
        import("../../server/config/db"),
      ]);
      await connectDB();
      return createServer();
    })().catch((error) => {
      appPromise = null;
      throw error;
    });
  }

  return appPromise;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const app = await getApp();
    await new Promise<void>((resolve) => {
      res.on("finish", resolve);
      res.on("close", resolve);
      app(req, res);
    });
  } catch (error) {
    console.error("API failed to start", error);
    if (!res.headersSent) {
      res.status(503).json({
        success: false,
        error: { code: "API_UNAVAILABLE", message: "The API is not available right now." },
      });
    }
  }
}

export const config = {
  api: {
    // Express parses JSON and multipart (multer) bodies itself.
    bodyParser: false,
    externalResolver: true,
  },
  maxDuration: 30,
};
