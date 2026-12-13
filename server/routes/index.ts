import { Router } from "express";
import { requireAdminKey } from "../middleware/admin";
import { contactLimiter, submitContact } from "./contact";
import { healthCheck } from "./health";
import { listPosts, getPost } from "./posts";
import { getProject, listProjects } from "./projects";
import { deleteUpload, uploadFiles, uploadImages, uploadLimiter } from "./uploads";

export const apiRouter = Router();

apiRouter.get("/health", healthCheck);
apiRouter.get("/projects", listProjects);
apiRouter.get("/projects/:slug", getProject);
apiRouter.get("/posts", listPosts);
apiRouter.get("/posts/:slug", getPost);
apiRouter.post("/contact", contactLimiter, submitContact);
apiRouter.post("/uploads", requireAdminKey, uploadLimiter, uploadFiles, uploadImages);
apiRouter.delete("/uploads", requireAdminKey, deleteUpload);
