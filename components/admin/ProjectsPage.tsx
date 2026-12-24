"use client";

import { refreshProjects } from "@/app/admin/(panel)/projects/actions";
import { RecordList } from "@/components/admin/RecordList";
import { deleteAdminProject, listAdminProjects, updateAdminProject } from "@/lib/api/admin";
import type { ProjectRecord } from "@/types";

export function ProjectsPage() {
  return (
    <RecordList<ProjectRecord>
      title="Projects"
      description="The projects on the Work page. Click one to edit it."
      noun="project"
      basePath="/admin/projects"
      load={listAdminProjects}
      remove={deleteAdminProject}
      saveOrder={(id, order) => updateAdminProject(id, { order })}
      refresh={refreshProjects}
      thumb={(project) => (
        <span className="h-14 w-20 shrink-0 overflow-hidden rounded-lg bg-white/[0.06]">
          {project.coverImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={project.coverImage} alt="" draggable={false} className="h-full w-full object-cover" />
          ) : null}
        </span>
      )}
      detail={(project) =>
        [project.content?.sector, project.content?.caseType, project.featured ? "Featured" : ""]
          .filter(Boolean)
          .join(" · ")
      }
    />
  );
}
