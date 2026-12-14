"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ProjectForm } from "@/components/admin/ProjectForm";
import { buttonStyles } from "@/components/ui/Button";
import { getAdminProject } from "@/lib/api/admin";
import type { ProjectRecord } from "@/types";

export function EditProject() {
  const params = useParams<{ id: string }>();
  const id = params?.id;
  const [project, setProject] = useState<ProjectRecord | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      return;
    }

    let active = true;

    getAdminProject(id)
      .then((result) => {
        if (active) {
          setProject(result);
        }
      })
      .catch((loadError: unknown) => {
        if (active) {
          setError(loadError instanceof Error ? loadError.message : "Could not load the project.");
        }
      });

    return () => {
      active = false;
    };
  }, [id]);

  if (error) {
    return (
      <div className="rounded-2xl border border-[#ff8a8a]/30 bg-[#ff8a8a]/10 px-5 py-8 text-center">
        <p className="text-[14px] text-[#ff8a8a]">{error}</p>
        <Link
          href="/admin/projects"
          className={buttonStyles({
            variant: "secondary",
            size: "md",
            className: "mt-4 h-10 px-4 text-[13px]",
          })}
        >
          Back to projects
        </Link>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center text-[14px] text-white/40">
        Loading project…
      </div>
    );
  }

  return <ProjectForm project={project} />;
}
