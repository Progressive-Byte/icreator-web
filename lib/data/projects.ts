import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { ApiError, getProject, getProjects, isApiUnavailable } from "@/lib/api";
import type { Project, ProjectMedia } from "@/types";
import { fallbackProjects } from "./project-fallback";

/**
 * Project data comes from the API and is cached ("use cache") so pages can be prerendered and
 * refresh about once a minute. When the API cannot be used (unreachable, timed out, erroring or
 * returning broken records) the bundled snapshot in ./project-fallback.ts is served instead, and
 * the API is tried again on the next revalidation. Refresh the snapshot with
 * `npm run snapshot:projects`.
 */

type ProjectSource = "api" | "fallback";

function sortProjects(projects: Project[]) {
  return [...projects].sort((a, b) => a.order - b.order);
}

function isMedia(value: unknown): value is ProjectMedia {
  return !!value && typeof (value as ProjectMedia).src === "string";
}

function isStory(value: unknown) {
  return !!value && typeof value === "object" && typeof (value as { title?: unknown }).title === "string";
}

/** A record is usable if every field the work pages render without a guard is present. */
function isUsableProject(value: unknown): value is Project {
  if (!value || typeof value !== "object") return false;
  const project = value as Partial<Project>;

  return (
    typeof project.slug === "string" &&
    project.slug.length > 0 &&
    typeof project.title === "string" &&
    typeof project.order === "number" &&
    isMedia(project.cover) &&
    Array.isArray(project.categories) &&
    Array.isArray(project.tags) &&
    Array.isArray(project.heroTags) &&
    Array.isArray(project.facts) &&
    Array.isArray(project.highlights) &&
    isStory(project.challenge) &&
    !!project.idea &&
    Array.isArray(project.idea.steps) &&
    isStory(project.narrative) &&
    Array.isArray(project.narrative?.media) &&
    isStory(project.launch) &&
    Array.isArray(project.launch?.media) &&
    isStory(project.results) &&
    Array.isArray(project.results?.metrics) &&
    !!project.testimonial
  );
}

function findFallback(slug: string) {
  return fallbackProjects.find((project) => project.slug === slug);
}

/** The project list plus where it came from, so detail lookups can follow the same source. */
async function loadProjects(): Promise<{ projects: Project[]; source: ProjectSource }> {
  "use cache";
  cacheLife("minutes");
  cacheTag("projects");

  try {
    const response: unknown = await getProjects({ limit: 50 });

    if (Array.isArray(response)) {
      const usable = response.filter(isUsableProject);
      const broken = response.length - usable.length;

      if (broken > 0) {
        console.error(`${broken} project(s) from the API are incomplete and were skipped.`);
      }

      if (usable.length > 0) {
        // A broken record whose slug the snapshot knows is served from the snapshot instead.
        const repaired = response
          .filter((item) => !isUsableProject(item))
          .map((item) => findFallback((item as { slug?: string })?.slug ?? ""))
          .filter((item): item is Project => !!item);

        return { projects: sortProjects([...usable, ...repaired]), source: "api" };
      }
    }

    console.error("The API returned no usable projects; using the bundled fallback.");
  } catch (error) {
    if (isApiUnavailable(error)) {
      console.warn("The API is unavailable; using the bundled project fallback.");
    } else {
      console.error("Failed to load projects from the API; using the bundled fallback.", error);
    }
  }

  return { projects: sortProjects(fallbackProjects), source: "fallback" };
}

export async function getAllProjects(): Promise<Project[]> {
  return (await loadProjects()).projects;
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
    const project: unknown = await getProject(slug);
    if (isUsableProject(project)) return project;

    console.error(`Project "${slug}" from the API is incomplete; using the bundled fallback.`);
  } catch (error) {
    // A real "not found" from a healthy API means the project was removed: let the page 404
    // rather than resurrect it. If the list is also failing, the API itself is down, so the
    // snapshot keeps the work pages that the (fallback) list links to working.
    if (error instanceof ApiError && error.status === 404) {
      const { source } = await loadProjects();
      if (source === "api") return undefined;
    }

    if (isApiUnavailable(error)) {
      console.warn(`The API is unavailable; using the bundled fallback for project "${slug}".`);
    } else {
      console.error(`Failed to load project "${slug}" from the API; using the bundled fallback.`, error);
    }
  }

  return findFallback(slug);
}

export async function getNextProject(project: Project): Promise<Project | undefined> {
  const projects = await getAllProjects();

  return (
    projects.find((item) => item.slug === project.nextProjectSlug) ??
    projects.find((item) => item.slug !== project.slug)
  );
}
