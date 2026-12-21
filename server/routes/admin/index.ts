import { Router } from "express";
import { requireAuth } from "../../middleware/auth";
import { getAdminHomepage, updateAdminHomepage } from "./homepage";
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

adminRouter.get("/messages", listMessages);
adminRouter.get("/messages/:id", getMessage);
adminRouter.patch("/messages/:id", updateMessage);
adminRouter.delete("/messages/:id", deleteMessage);

adminRouter.get("/projects", listAdminProjects);
adminRouter.get("/projects/:id", getAdminProject);
adminRouter.post("/projects", createProject);
adminRouter.patch("/projects/:id", updateProject);
adminRouter.delete("/projects/:id", deleteProject);
