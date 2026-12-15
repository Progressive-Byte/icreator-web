import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { getProject, getProjects } from "@/lib/api";
import type { Project } from "@/types";
import { projects as seedProjects } from "./project-seed";

function sortProjects(projects: Project[]) {
  return [...projects].sort((a, b) => a.order - b.order);
}

/**
 * Project data is cached ("use cache") so pages can be prerendered with Cache Components and
 * refresh about once a minute. If the API is unreachable (e.g. during the first deploy) the
 * bundled seed projects are used and retried on the next revalidation.
 */
export async function getAllProjects(): Promise<Project[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("projects");

  try {
    const projects = await getProjects({ limit: 50 });

    if (projects.length > 0) {
      return sortProjects(projects);
    }
  } catch (error) {
    console.error("Failed to load projects from the API; using seed data.", error);
  }

  return sortProjects(seedProjects);
}

export async function getFeaturedProjects(limit = 6): Promise<Project[]> {
  const projects = await getAllProjects();
  return projects.filter((project) => project.featured).slice(0, limit);
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  "use cache";
  cacheLife("minutes");
  cacheTag("projects", `project:${slug}`);

  try {
    return await getProject(slug);
  } catch (error) {
    console.error(`Failed to load project "${slug}" from the API; using seed data.`, error);
    return seedProjects.find((project) => project.slug === slug);
  }
}

export async function getNextProject(project: Project): Promise<Project | undefined> {
  const projects = await getAllProjects();

  return (
    projects.find((item) => item.slug === project.nextProjectSlug) ??
    projects.find((item) => item.slug !== project.slug)
  );
}
