import { Router } from "express";
import { requireAdminOrKey, requireAuth } from "../middleware/auth";
import { adminRouter } from "./admin";
import { getAboutContent } from "./about";
import { getBlogPageContent } from "./blog-page";
import { getCurrentUser, login, loginLimiter } from "./auth";
import { getClientLogos } from "./client-logos";
import { getContactPageContent } from "./contact-page";
import { contactLimiter, submitContact } from "./contact";
import { healthCheck } from "./health";
import { getHomepageContent } from "./homepage";
import { getHowWeWorkContent } from "./how-we-work";
import { listPosts, getPost } from "./posts";
import { getPrefooterContent } from "./prefooter";
import { getProject, listProjects } from "./projects";
import { getService, listServices } from "./services";
import { getServicesPageContent } from "./services-page";
import { getShowcasesContent } from "./showcases";
import { getTranslations } from "./translations";
import { getVideosPageContent } from "./videos-page";
import { deleteUpload, uploadFiles, uploadImages, uploadLimiter } from "./uploads";

export const apiRouter = Router();

apiRouter.get("/health", healthCheck);

apiRouter.post("/auth/login", loginLimiter, login);
apiRouter.get("/auth/me", requireAuth, getCurrentUser);

apiRouter.use("/admin", adminRouter);

apiRouter.get("/homepage", getHomepageContent);
apiRouter.get("/how-we-work", getHowWeWorkContent);
apiRouter.get("/about", getAboutContent);
apiRouter.get("/contact-page", getContactPageContent);
apiRouter.get("/client-logos", getClientLogos);
apiRouter.get("/prefooter", getPrefooterContent);
apiRouter.get("/showcases", getShowcasesContent);
apiRouter.get("/blog-page", getBlogPageContent);
apiRouter.get("/videos-page", getVideosPageContent);
apiRouter.get("/translations", getTranslations);
apiRouter.get("/services-page", getServicesPageContent);
apiRouter.get("/services", listServices);
apiRouter.get("/services/:slug", getService);
apiRouter.get("/projects", listProjects);
apiRouter.get("/projects/:slug", getProject);
apiRouter.get("/posts", listPosts);
apiRouter.get("/posts/:slug", getPost);
apiRouter.post("/contact", contactLimiter, submitContact);
apiRouter.post("/uploads", requireAdminOrKey, uploadLimiter, uploadFiles, uploadImages);
apiRouter.delete("/uploads", requireAdminOrKey, deleteUpload);
