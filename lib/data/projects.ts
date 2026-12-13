import { getProject, getProjects } from "@/lib/api";

export async function getFeaturedProjects(limit = 6) {
  try {
    return await getProjects({ featured: true, limit });
  } catch (error) {
    console.error("Failed to load featured projects", error);
    return [];
  }
}

export async function getProjectBySlug(slug: string) {
  return getProject(slug);
}
