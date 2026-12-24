import { Router } from "express";
import { requireAuth } from "../../middleware/auth";
import { getAdminAbout, updateAdminAbout } from "./about";
import { getAdminHomepage, updateAdminHomepage } from "./homepage";
import { getAdminHowWeWork, updateAdminHowWeWork } from "./how-we-work";
import { getAdminPrefooter, updateAdminPrefooter } from "./prefooter";
import { getAdminShowcases, updateAdminShowcases } from "./showcases";
import {
  createService,
  deleteService,
  getAdminService,
  listAdminServices,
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

export const adminRouter = Router();

adminRouter.use(requireAuth);

adminRouter.get("/stats", getStats);

adminRouter.get("/homepage", getAdminHomepage);
adminRouter.patch("/homepage", updateAdminHomepage);

adminRouter.get("/how-we-work", getAdminHowWeWork);
adminRouter.patch("/how-we-work", updateAdminHowWeWork);

adminRouter.get("/about", getAdminAbout);
adminRouter.patch("/about", updateAdminAbout);

adminRouter.get("/prefooter", getAdminPrefooter);
adminRouter.patch("/prefooter", updateAdminPrefooter);

adminRouter.get("/showcases", getAdminShowcases);
adminRouter.patch("/showcases", updateAdminShowcases);

adminRouter.get("/services", listAdminServices);
adminRouter.get("/services/:id", getAdminService);
adminRouter.post("/services", createService);
adminRouter.patch("/services/:id", updateService);
adminRouter.delete("/services/:id", deleteService);

adminRouter.get("/messages", listMessages);
adminRouter.get("/messages/:id", getMessage);
adminRouter.patch("/messages/:id", updateMessage);
adminRouter.delete("/messages/:id", deleteMessage);

adminRouter.get("/projects", listAdminProjects);
adminRouter.get("/projects/:id", getAdminProject);
adminRouter.post("/projects", createProject);
adminRouter.patch("/projects/:id", updateProject);
adminRouter.delete("/projects/:id", deleteProject);
