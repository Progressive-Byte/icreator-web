import type { RequestHandler } from "express";
import { Message } from "../../models/Message";
import { Project } from "../../models/Project";
import { sendSuccess } from "../../utils/http";

type StatusCount = { _id: string; count: number };

export const getStats: RequestHandler = async (_req, res) => {
  const [statusCounts, recentMessages, totalProjects, featuredProjects, recentProjects] =
    await Promise.all([
      Message.aggregate<StatusCount>([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
      Message.find().sort({ createdAt: -1 }).limit(5).lean(),
      Project.countDocuments(),
      Project.countDocuments({ featured: true }),
      Project.find().sort({ updatedAt: -1 }).limit(5).lean(),
    ]);

  const messages = { total: 0, new: 0, read: 0, archived: 0 };

  for (const entry of statusCounts) {
    if (entry._id === "new" || entry._id === "read" || entry._id === "archived") {
      messages[entry._id] = entry.count;
    }
    messages.total += entry.count;
  }

  sendSuccess(res, {
    messages,
    projects: { total: totalProjects, featured: featuredProjects },
    recentMessages,
    recentProjects,
  });
};
