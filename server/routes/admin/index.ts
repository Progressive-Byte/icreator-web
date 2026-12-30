import { Router } from "express";
import { requireAuth } from "../../middleware/auth";
import { getAdminAbout, updateAdminAbout } from "./about";
import { getAdminBlogPage, updateAdminBlogPage } from "./blog-page";
import { getAdminClientLogos, updateAdminClientLogos } from "./client-logos";
import { getAdminContactPage, updateAdminContactPage } from "./contact-page";
import { getAdminHomepage, updateAdminHomepage } from "./homepage";
import { getAdminHowWeWork, updateAdminHowWeWork } from "./how-we-work";
import {
  createPost,
  deletePost,
  getAdminPost,
  listAdminPosts,
  updatePost,
} from "./posts";
import { getAdminPrefooter, updateAdminPrefooter } from "./prefooter";
import { getAdminShowcases, updateAdminShowcases } from "./showcases";
import { getAdminTranslations, updateAdminTranslations } from "./translations";
import { getAdminServicesPage, updateAdminServicesPage } from "./services-page";
import {
  createService,
  deleteService,
  getAdminService,
  listAdminServices,
  loadDefaultServices,
  updateService,
} from "./services";
import {
  deleteMessage,
  getMessage,
  listMessages,
  updateMessage,
} from "./messages";
import {
  createProject,
  deleteProject,
  getAdminProject,
  listAdminProjects,
  updateProject,
} from "./projects";
import { getStats } from "./stats";
import { getAdminVideosPage, updateAdminVideosPage } from "./videos-page";

export const adminRouter = Router();

adminRouter.use(requireAuth);

adminRouter.get("/stats", getStats);

adminRouter.get("/homepage", getAdminHomepage);
adminRouter.patch("/homepage", updateAdminHomepage);

adminRouter.get("/how-we-work", getAdminHowWeWork);
adminRouter.patch("/how-we-work", updateAdminHowWeWork);

adminRouter.get("/about", getAdminAbout);
adminRouter.patch("/about", updateAdminAbout);
adminRouter.get("/contact-page", getAdminContactPage);
adminRouter.patch("/contact-page", updateAdminContactPage);
adminRouter.get("/client-logos", getAdminClientLogos);
adminRouter.patch("/client-logos", updateAdminClientLogos);

adminRouter.get("/prefooter", getAdminPrefooter);
adminRouter.patch("/prefooter", updateAdminPrefooter);

adminRouter.get("/showcases", getAdminShowcases);
adminRouter.patch("/showcases", updateAdminShowcases);
adminRouter.get("/blog-page", getAdminBlogPage);
adminRouter.patch("/blog-page", updateAdminBlogPage);
adminRouter.get("/videos-page", getAdminVideosPage);
adminRouter.patch("/videos-page", updateAdminVideosPage);
adminRouter.get("/translations", getAdminTranslations);
adminRouter.patch("/translations", updateAdminTranslations);

adminRouter.get("/services-page", getAdminServicesPage);
adminRouter.patch("/services-page", updateAdminServicesPage);

adminRouter.get("/services", listAdminServices);
adminRouter.post("/services/defaults", loadDefaultServices);
adminRouter.get("/services/:id", getAdminService);
adminRouter.post("/services", createService);
adminRouter.patch("/services/:id", updateService);
adminRouter.delete("/services/:id", deleteService);

adminRouter.get("/messages", listMessages);
adminRouter.get("/messages/:id", getMessage);
adminRouter.patch("/messages/:id", updateMessage);
adminRouter.delete("/messages/:id", deleteMessage);

adminRouter.get("/posts", listAdminPosts);
adminRouter.get("/posts/:id", getAdminPost);
adminRouter.post("/posts", createPost);
adminRouter.patch("/posts/:id", updatePost);
adminRouter.delete("/posts/:id", deletePost);

adminRouter.get("/projects", listAdminProjects);
adminRouter.get("/projects/:id", getAdminProject);
adminRouter.post("/projects", createProject);
adminRouter.patch("/projects/:id", updateProject);
adminRouter.delete("/projects/:id", deleteProject);
